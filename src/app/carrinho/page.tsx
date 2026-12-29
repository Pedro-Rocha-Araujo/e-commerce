'use client'

import "./carrinho.css"
import { useContext } from "react"
import { useRouter } from "next/navigation"
import { CarrinhoContext } from "@/contexts/CarrinhoContext"
import { converterMoeda } from "@/config/currency" 

export default function Carrinho() {
  const { itensCarrinho, removerProduto, adicionarProduto, total } = useContext(CarrinhoContext)

  const router = useRouter()

  return (
    <section className="container carrinho">
      <h2> <i className="fa-solid fa-cart-shopping"></i> Carrinho</h2>
      { itensCarrinho.length === 0 ? (
        <p className="erro">Nenhum item no carrinho!</p>
      ): (
        <div className="itens-carrinho">
          
          { itensCarrinho.map((item)=> {
            return (
              <div key={item.id} className="" >

                <div className="item-carrinho">

                  <div className="infos-produto">
                    <img 
                      src={item.cover} 
                      onClick={()=> router.push(`/detalhes/${item.id}`)}
                    />
                    <h3 onClick={()=> router.push(`/detalhes/${item.id}`)}>
                      {item.title}
                    </h3>
                  </div>

                  <div className="infos-quantidade">

                    <span>
                      <strong>Valor: </strong> {converterMoeda(item.price)}
                    </span>

                    <div className="botoes">
                      <button onClick={()=>removerProduto(item)}>-</button>
                      <span>{item.amount}</span>
                      <button onClick={()=>adicionarProduto(item)}>+</button>
                    </div>       

                  </div>

                </div>

                <p className="subtotal">
                  <strong>Subtotal: </strong>{converterMoeda(item.total)}
                </p>
               
              </div> 

            )
          }) }

          <div className="itens-carrinho-footer">
            <span className="total"><strong>Total:</strong> {converterMoeda(total)}</span>
          </div>

        </div> 
      ) }
    </section>
    
  )
}