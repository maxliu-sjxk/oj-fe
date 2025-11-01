import service from "@/utils/request";

export const getQuestionListService = params => 
    service({
        url: '/question/semiLogin/list',
        method: 'get',
        params
    })