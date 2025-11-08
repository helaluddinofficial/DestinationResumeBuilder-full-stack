import axios from 'axios'
import { BASE_URL } from './apiPaths'
const axiosInstance=axios.create({
    baseURL:BASE_URL,
    timeout:8000,
    headers:{
        "Content-Type":"application/json",
        Accept:"application/json"
    }
})
// request interceptor
axiosInstance.interceptors.request.use( (config)=>{
    const accessToken=localStorage.getItem("token")
    if(accessToken){
        config.headers.Authorization=`Bearer ${accessToken}`
        
    }
    return config;

    },
(error)=>{
    return Promise.reject(error)
}
)
// response interceptor
axiosInstance.interceptors.response.use((response)=>{
    return response
},(error)=>{
    if(error.response){
        if(error.response.status===401){
            window.location.href="/"
        }
        else if(error.response.status===500){
            console.log("Server Error: Please Try Again,Later! ");
            
        }
        else if(error.response.status==="ECONNNABORTED"){
            console.error("Request TimeOut.Please Try Again")
        }
        return Promise.reject(error)
    }
})

export default axiosInstance

