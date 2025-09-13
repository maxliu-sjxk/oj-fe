import axios from "axios"
import { ElMessage } from "element-plus"

const service = axios.create({
    baseURL: '/dev-api',
    timeout: 5000
})

service.interceptors.response.use(
    res => {
        const code = res.data.code
        const msg = res.data.msg
        if (code != 1000) {
            ElMessage.error(msg)
            return Promise.reject(new Error(msg))
        } else {
            return Promise.resolve(res.data)
        }
    },
    error => {
        const status = error.response.status
        if (status === 500) {
            ElMessage.error('服务器繁忙')
        }
        return Promise.reject(error)
    }
)

export default service