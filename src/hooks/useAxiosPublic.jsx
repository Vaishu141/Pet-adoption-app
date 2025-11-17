import axios from 'axios';

const axiosPublic = axios.create({
    baseURL:'/api',
    withCredentials: false
})
const useAxiosPublic = () => {
    return axiosPublic;
};

export default useAxiosPublic;