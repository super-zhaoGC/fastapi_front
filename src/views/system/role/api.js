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

export { getRoleList, selectRoleList, selectRoleById };
