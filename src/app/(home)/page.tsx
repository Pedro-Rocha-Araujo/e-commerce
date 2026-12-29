'use client'

import "./home.css"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ProdutoInterface } from "@/interfaces"
import { toast } from "react-toastify" 
import { converterMoeda } from "@/config/currency"
import { Loading } from "@/components/loading/Loading"
import { getProducts } from "@/actions/productActions"

export default function Home() {
  const [produtos, setProdutos] = useState<ProdutoInterface[]>()
  const [loading, setLoading] = useState<boolean>(true)

  const router = useRouter()

  useEffect(()=> {
    async function handleGetProdutos() {
      setLoading(true)
      const response = await getProducts()
      if(!response.success) {
        toast.error(response.message)
        return
      }
      setProdutos(response.data)
      setLoading(false)
    }
    handleGetProdutos()
  }, [])

  function mostrarDetalhes(id: number) {
    try {
      router.push(`/detalhes/${id}`)
    } catch(erro) {
      console.log(erro)
      toast.error("Erro ao encontrar o produto")
    }
  }

  if(loading) {
    return (
      <section className="home">
        <Loading/>
      </section>
    )
  }

  return (
    <section className="home container">
      { !produtos && !loading && (
        <p className="erro">Erro ao carregar os produtos!</p>
      ) }
      <div className="produtos">
        { produtos?.map((produto)=> {
          return (
            <div onClick={()=>mostrarDetalhes(produto.id)} key={produto.id} className="produto">
              <img 
                src={produto.cover} 
              />
              <h3>{produto.title}</h3>
              <span className="preco"> {converterMoeda(produto.price)}</span>
            </div>
          )
        }) }

      </div>

    </section>
  );
}
