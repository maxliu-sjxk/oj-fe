import service from "@/utils/request";

export const getUserListService = params => 
    service({
        url: '/user/list',
        method: 'get',
        params
    })

export const updateStatusService = params => 
    service({
        url: '/user/updateStatus',
        method: 'put',
        data: params
    })