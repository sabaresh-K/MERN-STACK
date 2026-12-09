import axios from "axios"

 const API= axios.create({
    baseURL:"https://mern-stack-one-blond.vercel.app"
 })
 export default API;