// 引入路由实例
import router from '@/router'
// 引入用户状态仓库，用于获取/刷新用户信息
import useUserStore from '@/stores/modules/userStore'
// 引入读取本地 token 的工具函数
import { getToken } from '@/utils/auth'
// 引入请求模块中导出的重新登录开关标记，用于避免重复弹出
import { isReLogin } from '@/utils/request'
// 引入 Element Plus 的消息提示组件（本文件里用到 ElMessage，必须显式引入）
import { ElMessage } from 'element-plus'

// 白名单：无需登录即可访问的路由路径
const whiteList = ["/login", "/register"]
// 判断指定路径是否在白名单中
const isWhiteList = (path) => {
  return whiteList.includes(path)
}

// 全局前置守卫：在每次路由跳转前执行
//
// vue-router 5 推荐使用「返回值」控制导航，第三个参数 next() 已废弃
// （控制台会报 VUE_ROUTER_R0025）。新写法对应关系：
//   next()          -> return true      （或什么都不返回）
//   next(false)     -> return false     （取消导航）
//   next('/login')  -> return '/login'  （或 return { path: '/login' }）
router.beforeEach(async (to) => {
  // 用户仓库实例必须在守卫回调内部获取，不能放在模块顶层：
  // 本文件被 main.js 通过 import 引入，ESM 的 import 会先于 main.js 的函数体执行，
  // 此时 app.use(pinia) 还没执行，Pinia 尚未激活，顶层调用会抛出
  // "getActivePinia() was called but there was no active Pinia"。
  // 放在这里则可在每次导航时拿到已激活的 store（Pinia 内部会缓存，重复调用无开销）。
  const userStore = useUserStore()

  // ================= 已登录（本地存在 token） =================
  if (getToken()) {
    // 已登录时禁止再访问登录/注册页，直接回首页
    if (to.path === '/login' || to.path === '/register') {
      return { path: '/' }
    }

    // 目标路径在白名单内，放行
    if (isWhiteList(to.path)) {
      return true
    }

    // 进入其它页面时，若仓库中还没有用户信息，则需要先拉取
    if (userStore.name === '') {
      // 置位标记，防止多个请求同时触发重新登录弹窗
      isReLogin.show = true
      try {
        // 拉取用户信息（失败会抛出，例如 token 失效）
        await userStore.getInfo()
        isReLogin.show = false
        // 返回 true 表示继续本次导航；旧写法这里要再 next({ path: to.path }) 跳一次
        return true
      } catch (err) {
        // 获取失败（token 过期/被篡改/网络异常）：清理登录态并回登录页
        isReLogin.show = false
        await userStore.logout()
        ElMessage.error(typeof err === 'string' ? err : (err?.message || '获取用户信息失败'))
        return { path: '/login' }
      }
    }

    // 用户信息已存在，直接放行
    return true
  }

  // ================= 未登录 =================
  // 白名单放行，其它一律去登录页
  if (isWhiteList(to.path)) {
    return true
  }
  return { path: '/login' }
})
