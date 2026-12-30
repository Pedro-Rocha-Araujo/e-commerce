'use client'

import "./carrinho.css"
import { useCarrinhoContext } from "@/contexts/CarrinhoContext"
import { converterMoeda } from "@/config/currency" 
import { CardProduct } from "@/components/cart-product/CartProduct"
import FinishCard from "@/components/finish-card/FinishCard"
import { useState } from "react"
import { Product } from "@/interfaces"

export default function Carrinho() {
  const { itensCarrinho, total } = useCarrinhoContext()
  const [openCard, setOpenCard] = useState<Product[] | null>(null)

  function closeCard() {
    setOpenCard(null)
  }

  return (
    <section className="container carrinho">

      { openCard && (
        <FinishCard 
          closeCard={closeCard}
        />
      ) }

      <h2> <i className="fa-solid fa-cart-shopping"></i> Carrinho</h2>

      { itensCarrinho.length === 0 ? (
        <p className="erro">Nenhum item no carrinho!</p>
      ): (
        <div className="itens-carrinho">
          
          { itensCarrinho.map((product)=> {
            return (
              <CardProduct 
                key={product.id}
                product={product}
              />
            )
          }) }

          <div className="itens-carrinho-footer">
            <span className="total">
              <strong>Total:</strong> {converterMoeda(total)}
            </span>
            
            <button onClick={()=>setOpenCard(itensCarrinho)}>
              Finalizar
            </button>
          </div>

        </div> 
      ) }
    </section>
    
  )
}