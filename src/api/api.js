import axios from "axios";

export const api = axios.create({
    baseURL: 'https://dummyjson.com',
    timeout: 110000
});


api.interceptors.request.use(req => {
    // console.log(req.url)
    req.headers['Content-Type'] = 'application/json'
    return req
})

api.interceptors.response.use(res => {
    // console.log(res)
    return res
})