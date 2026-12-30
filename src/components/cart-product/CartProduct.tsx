'use client'

import { useRouter } from "next/navigation"
import { converterMoeda } from "@/config/currency"
import { Product } from "@/interfaces"
import { useContext } from "react"
import { CarrinhoContext } from "@/contexts/CarrinhoContext" 
import "./cart-product.css"

interface CardProductProps {
  product: Product
}

export function CardProduct({ product }: CardProductProps) {
  const { removerProduto, adicionarProduto } = useContext(CarrinhoContext)

  const router = useRouter()

  return (
    <div key={product.id} className="" >

      <div className="item-carrinho">

        <div className="infos-produto">
          <img 
            src={product.cover} 
            onClick={()=> router.push(`/detalhes/${product.id}`)}
          />
          <h3 onClick={()=> router.push(`/detalhes/${product.id}`)}>
            {product.title}
          </h3>
        </div>

        <div className="infos-quantidade">

          <span>
            <strong>Valor: </strong> {converterMoeda(product.price)}
          </span>

          <div className="botoes">
            <button onClick={()=>removerProduto(product)}>-</button>
            <span>{product.amount}</span>
            <button onClick={()=>adicionarProduto(product)}>+</button>
          </div>       

        </div>

      </div>

      <p className="subtotal">
        <strong>Subtotal: </strong>{converterMoeda(product.total)}
      </p>
      
    </div>
  )
}