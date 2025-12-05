import service from "@/utils/request"

export const getMessageListService = params =>
    service({
        url: '/user/message/list',
        method: 'get',
        params
    })