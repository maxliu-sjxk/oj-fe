import service from "@/utils/request";


export const getExamListService = params => 
    service({
        url: '/exam/semiLogin/redis/list',
        method: 'get',
        params
    })