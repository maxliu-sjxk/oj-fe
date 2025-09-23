import service from "@/utils/request";

export const getExamListService = params =>
    service({
        url: '/exam/list',
        method: 'get',
        params
    })

export const addExamService = params => 
    service({
        url: '/exam/add',
        method: 'post',
        data: params
    })


export const addExamQuestionService = params => 
    service({
        url: '/exam/question/add',
        method: 'post',
        data: params
    })

export const getExamDetailService = examId => 
    service({
        url: '/exam/detail',
        method: 'get',
        params: { examId }
    })