import service from "@/utils/request";

export const sendCodeService = params => 
    service({
        url: '/user/sendCode',
        method: 'post',
        data: params
    })


export const codeLoginService = params => 
    service({
        url: '/user/code/login',
        method: 'post',
        data: params
    })


export const logoutService = () => 
    service({
        url: '/user/logout',
        method: 'delete'
    })


export const getUserInfoService = () =>
    service({
        url: '/user/info',
        method: 'get'
    })


