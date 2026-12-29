'use client'

import { useParams } from "next/navigation"
import { useState, useEffect, useContext } from "react"
import api from "@/config/api"
import "./detalhes.css"
import { ProdutoInterface } from "@/interfaces"
import { CarrinhoContext } from "@/contexts/CarrinhoContext"
import { toast } from "react-toastify"
import { converterMoeda } from "@/config/currency"
import { Loading } from "@/components/loading/Loading"
import { getProduct } from "@/actions/productActions"

export default function Detalhes() {
  const [produto, setProduto] = useState<ProdutoInterface | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const { adicionarProduto } = useContext(CarrinhoContext)

  const { id } = useParams()

  function adicionarItem() {
    try {
      if(!produto) {
        toast.error("Erro")
        return
      }
      adicionarProduto(produto)
    } catch(erro) {
      console.log(erro)
      toast.error("Erro!")
    }
  }

  useEffect(()=> {
    async function handleGetProduct() {
      setLoading(true)
      const response = await getProduct(Number(id))
      if(!response.success) {
        toast.error(response.message)
        return
      }
      setProduto(response.data)
      setLoading(false)
    }
    handleGetProduct()
  }, [id])

  if(loading) {
    return (
      <section className="detalhes">
        <Loading />
      </section>
    )
  }
  
  return (
    <section className="container detalhes">
      <img 
        src={produto?.cover}
        />
      <h2>{produto?.title}</h2>
      <div className="detalhes">
        <h3><strong>Valor:</strong> {converterMoeda(produto?.price!)}</h3>
        <i onClick={()=>adicionarItem()} className="fa-solid fa-cart-plus fa-lg"></i>
      </div>
      <div className="descricao">
        <p>{produto?.description}</p>
      </div>
    </section>
  )
}