import service from "@/utils/request"

export const getQuestionListService = params => 
    service({
        url: '/question/list',
        method: 'get',
        params
    })