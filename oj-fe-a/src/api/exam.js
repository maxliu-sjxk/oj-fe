import service from "@/utils/request";

export const getExamListService = params =>
    service({
        url: '/exam/list',
        method: 'get',
        params
    })