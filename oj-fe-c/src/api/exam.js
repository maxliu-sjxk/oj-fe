import service from "@/utils/request";


export const getExamListService = params => 
    service({
        url: '/exam/semiLogin/redis/list',
        method: 'get',
        params
    })


export const enterExamService = examId =>
    service({
        url: '/user/exam/enter',
        method: 'post',
        data: { examId }
    })


export const getMyExamListService = params => 
    service({
        url: '/user/exam/list',
        method: 'get',
        params
    })