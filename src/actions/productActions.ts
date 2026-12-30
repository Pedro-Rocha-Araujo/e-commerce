import { api } from "@/config/api"

export async function getProducts() {
  try {
    const response = await api.get("/products")
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    console.log(error)
    return {
      success: false,
      message: "Erro na requisição"
    }
  }
}

export async function getProduct(id: number) {
  try {
    const response = await api.get(`/products/${id}`)
    return {
      success: true,
      data: response.data
    }
  } catch(error) {
    console.log(error)
    return {
      success: false,
      message: "Erro na requisição"
    }
  }
}