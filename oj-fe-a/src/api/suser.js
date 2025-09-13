import service from "@/utils/request"

export const loginService = (userAccount, password) => 
    service({
        url: '/sysUser/login',
        method: 'post',
        data: { userAccount, password }
    })
