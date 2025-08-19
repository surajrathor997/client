import axios from 'axios';

const API = axios.create({
    baseURL:'https://serverapi-1-khfj.onrender.com/api',
    withCredentials:true,
})

export default API;