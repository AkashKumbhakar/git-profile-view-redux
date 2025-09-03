import axios from "axios";
import api from "../api";


let axiosInstance = axios.create(
    {
        baseURL : api,
        headers: {
        "Content-Type": "application/json",
      },
    }
)

export default axiosInstance