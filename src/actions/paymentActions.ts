import { apiPayment } from "@/config/api";
import { AxiosError } from "axios";

export async function makePament(valor: number) {
  try {
    const response = await apiPayment.post("/payments", {
      amount: valor,
      currency: "BRL",
      reference: "teste",
      method: "pix"
    })
    return {
      succes: true,
      data: response.data
    }
  } catch(error) {
    if(error instanceof AxiosError) {
      if(error.response?.status === 401) {
        return {
          success: false,
          message: "Token não enviado"
        }
      }
      if(error.response?.status === 422) {
        return {
          success: false,
          message: "Valor inválido"
        }
      }
    }
    return {
      success: false,
      message: "Erro ao finalizar o pedido"
    }
  }
}