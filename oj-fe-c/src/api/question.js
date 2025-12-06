import service from "@/utils/request";

export const getQuestionListService = params => 
    service({
        url: '/question/semiLogin/list',
        method: 'get',
        params
    })


export const getQuestionDetailService = questionId => 
    service({
        url: '/question/detail',
        method: 'get',
        params: { questionId } 
    })


export const preQuestionService = questionId => 
    service({
        url: '/question/preQuestion',
        method: 'get',
        params: { questionId }
    })


export const nextQuestionService = questionId => 
    service({
        url: '/question/nextQuestion',
        method: 'get',
        params: { questionId }
    })


export const getQuestionResultService =  (examId, questionId, currentTime) =>
    service({
        url: '/user/question/exe/result',
        method: 'get',
        params: { examId, questionId, currentTime }
    })

export const getHotQuestionListService = () => 
    service({
        url: '/question/semiLogin/hotList',
        method: 'get'
    })

