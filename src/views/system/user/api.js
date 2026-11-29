import request from '@/utils/request'

const selectUserList = (params) => {
  return request({
    url: '/system/user/selectUserList',
    method: 'get',
    params: params
  })
}

export { selectUserList }
