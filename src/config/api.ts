import "dotenv/config"
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:4000"
})

export const apiPayment = axios.create({
  baseURL: "https://www.juntosefaz.com.br/gateway/api/v1"
})

apiPayment.interceptors.request.use(
  function (request) {
    const token = process.env.JUNTOS_SE_FAZ_TOKEN
    if(!token) {
      throw new Error("Token não informado")
    }
    request.headers.Authorization = `Bearer ${token}`
    request.headers["Content-Type"] = "application/json"
    return request
  }, (error) => {
    return Promise.reject(error)
  }
)