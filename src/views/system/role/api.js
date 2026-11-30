import request from "@/utils/request";

const getRoleList = () => {
  return request({
    url: "/system/role/list",
    method: "get",
  });
};
export { getRoleList };
