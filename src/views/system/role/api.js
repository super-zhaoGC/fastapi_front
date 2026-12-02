import request from "@/utils/request";

const getRoleList = () => {
  return request({
    url: "/system/role/list",
    method: "get",
  });
};

const selectRoleList = (query) => {
  return request({
    url: "/system/role/page",
    method: "get",
    params: query,
  });
}

const selectRoleById = (id) => {
  return request({
    url: "/system/role/detail/" + id,
    method: "get",
  });
};

const insertRole = (data) => {
  return request({
    url: "/system/role/insert",
    method: "post",
    data: data,
  })
}

export { getRoleList, selectRoleList, selectRoleById, insertRole };
