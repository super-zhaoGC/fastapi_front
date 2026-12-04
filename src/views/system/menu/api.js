import request from '@/utils/request'

const selectMenuList=(query)=>{
    return request({
        url:'/system/menu/list',
        method:'get',
        params:query
    })
}

const createMenu=(data)=>{
    return request({
        url:'/system/menu/insert',
        method:'post',
        data:data
    })
}

const selectMenuByMenuId=(menuId)=>{
    return request({
        url:'/system/menu/byMenuId/'+menuId,
        method:'get',
    })
}

const updateMenu=(data)=>{
    return request({
        url:'/system/menu/update',
        method:'put',
        data:data
    })
}

export  {
    selectMenuList,
    createMenu,
    selectMenuByMenuId,
    updateMenu
}
