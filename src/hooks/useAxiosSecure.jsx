import axios from 'axios';

const axiosSecure = axios.create({
    baseURL:'/api',
    withCredentials: false
}) 

// Add request interceptor to include JWT token
axiosSecure.interceptors.request.use(function (config) {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, function (error) {
    return Promise.reject(error);
});

const useAxiosSecure=()=>{
    return axiosSecure;
}

export default useAxiosSecure;