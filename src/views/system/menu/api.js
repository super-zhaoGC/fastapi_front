import request from '@/utils/request'

const selectMenuList=(query)=>{
    return request({
        url:'/system/menu/list',
        method:'get',
        params:query
    })
}

export  {
    selectMenuList
}
