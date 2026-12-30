'use client'

import "./carrinho.css"
import { useContext } from "react"
import { CarrinhoContext } from "@/contexts/CarrinhoContext"
import { converterMoeda } from "@/config/currency" 
import { CardProduct } from "@/components/cart-product/CartProduct"

export default function Carrinho() {
  const { itensCarrinho, total } = useContext(CarrinhoContext)

  return (
    <section className="container carrinho">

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
            
            <button>
              Finalizar
            </button>
          </div>

        </div> 
      ) }
    </section>
    
  )
}