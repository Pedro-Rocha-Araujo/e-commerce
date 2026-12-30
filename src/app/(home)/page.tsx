'use client'

import "./home.css"
import { useEffect, useState } from "react"
import { Product } from "@/interfaces"
import { Loading } from "@/components/loading/Loading"
import { getProducts } from "@/actions/productActions"
import { ListProduct } from "@/components/list-product/ListProduct"

export default function Home() {
  const [produtos, setProdutos] = useState<Product[]>()
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(()=> {
    async function handleGetProdutos() {
      setLoading(true)
      const response = await getProducts()
      if(!response.success) {
        setLoading(false)
        return
      }
      setProdutos(response.data)
      setLoading(false)
    }
    handleGetProdutos()
  }, [])

  if(loading) {
    return (
      <section className="loading">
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
        { produtos?.map((product)=> {
          return (
            <ListProduct 
              key={product.id}
              product={product}
            />
          )
        }) }

      </div>

    </section>
  );
}
