'use client'

import { useRouter } from "next/navigation"
import { converterMoeda } from "@/config/currency"
import { Product } from "@/interfaces"
import "./list-product.css"

interface ListProductProps {
  product: Product
}

export function ListProduct({ product }: ListProductProps) {
  const router = useRouter()

  function mostrarDetalhes(id: number) {
    router.push(`/detalhes/${id}`)
  }

  return (
    <div onClick={()=>mostrarDetalhes(product.id)} key={product.id} className="produto">
      <img 
        src={product.cover} 
      />
      <h3>{product.title}</h3>
      <span className="preco"> {converterMoeda(product.price)}</span>
    </div>
  )
}