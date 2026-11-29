import request from '@/utils/request'

const selectUserList = (params) => {
  return request({
    url: '/system/user/selectUserList',
    method: 'get',
    params: params
  })
}

const insertUser = (data) => {
  return request({
    url: '/system/user/insert',
    method: 'post',
    data: data
  })
}

export { selectUserList, insertUser }
