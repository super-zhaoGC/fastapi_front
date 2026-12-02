<template>
  <div class="app-container">
    <!-- 顶部查询 -->
    <el-form :model="query" ref="queryRef" label-width="70px" inline>
      <el-form-item label="角色名称" prop="roleName">
        <el-input v-model="query.roleName" placeholder="请输入角色名称" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 顶部按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="Plus" @click="handleInsert">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button :disabled="single" type="success" plain icon="Edit" @click="">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button :disabled="multple" type="danger" plain icon="Delete" @click="">删除</el-button>
      </el-col>
    </el-row>

    <!-- 列表 -->
    <el-table :data="roleList" style="width: 100%" border @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column prop="roleId" label="角色编号" width="180" align="center" />
      <el-table-column prop="roleName" label="角色名称" align="center" />
      <el-table-column prop="roleSort" label="角色顺序" align="center" />
      <el-table-column label="操作" align="center" width="200">
        <el-button link type="primary" icon="Edit" @click="">修改</el-button>
        <el-button link type="danger" icon="Delete" @click="">删除</el-button>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <pagination :total="total" v-model:page="query.pageNum" v-model:limit="query.pageSize" @pagination="getList" />

    <!-- 添加或修改角色对话框 -->
    <vxe-modal :title="title" v-model="open" width="500px" showFooter show-maximize resize>
      <el-form ref="roleRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="form.roleName" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色顺序" prop="roleSort">
          <el-input v-model="form.roleSort" placeholder="请输入角色顺序" />
        </el-form-item>
        <!-- 菜单权限树: 菜单章节实现, 先占位 -->
      </el-form>
      <template #footer>
        <div>
          <el-button type="primary" @click="submitForm">保存</el-button>
          <el-button @click="open = false">取消</el-button>
        </div>
      </template>
    </vxe-modal>

  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { insertRole, selectRoleList } from "./api.js";
import { ElMessage } from "element-plus";

//表单实例
const roleRef = ref()

//对话框title
const title = ref('')

//对话框是否打开
const open = ref(false)

//表单参数
const form = ref({
  roleId: null,
  roleName: null,
  roleSort: null,
  menuIds: []
})

//表单校验
const rules = ref({
  roleName: [
    { required: true, message: '请输入角色名称', trigger: 'blur' }
  ],
  roleSort: [
    { required: true, message: '请输入角色顺序', trigger: 'blur' }
  ],
})

//新增按钮
const handleInsert = () => {
  form.value = { roleId: null, roleName: null, roleSort: null, menuIds: [] }
  open.value = true
  title.value = '新增角色'
}

//保存按钮
const submitForm = () => {
  roleRef.value.validate(valid => {
    if (valid) {
      if (form.value.roleId != null) {
        //修改(后面章节)
      } else {
        insertRole(form.value).then(res => {
          ElMessage.success('新增成功')
          open.value = false
          getList()
        })
      }
    }
  })
}

//顶部查询表单实例
const queryRef = ref()

//查询参数
const query = ref({
  pageNum: 1,
  pageSize: 10,
  roleName: null,
})

//角色列表数据
const roleList = ref([])

//数据总数
const total = ref(0)

//当前是否未选中单行
const single = ref(true)

//当前是否未选中多行
const multple = ref(true)

//已勾选的id数组
const ids = ref([])

//多选时的触发方法
const handleSelectionChange = (selection) => {
  ids.value = selection.map(item => item.roleId)
  single.value = selection.length != 1
  multple.value = !selection.length
}

//查询数据
const getList = () => {
  selectRoleList(query.value).then(res => {
    roleList.value = res.rows
    total.value = res.total
  })
}

//搜索按钮
const handleQuery = () => {
  query.value.pageNum = 1
  getList()
}

//重置按钮
const resetQuery = () => {
  queryRef.value.resetFields()
  handleQuery()
}

onMounted(() => {
  getList()
})
</script>

<style scoped></style>
