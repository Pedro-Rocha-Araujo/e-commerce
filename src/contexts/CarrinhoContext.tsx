'use client'

import { createContext, useContext } from "react";
import { useState } from "react";
import { ReactNode } from "react";
import { toast } from "react-toastify";
import { Product } from "@/interfaces";

interface CarrinhoInterface {
  itensCarrinho: Product[],
  qtdCarrinho: number,
  adicionarProduto: (product: Product)=>void,
  removerProduto: (product: Product)=>void,
  total: number,
  finalizarPedido: ()=> void
}

interface CarrinhoProviderProps {
  children: ReactNode
}

export const CarrinhoContext = createContext({} as CarrinhoInterface) 

export function CarrinhoProvider({ children }: CarrinhoProviderProps ) {
  const [itensCarrinho, setItensCarrinho] = useState<Product[]>([])
  const [total, setTotal] = useState<number>(0)

  function adicionarProduto(produto: Product) {
    try {
      const indexProduto = itensCarrinho.findIndex((i)=> {
        return i.id === produto.id
      }) // Devolve -1 caso o produto não esteja adicionado.
      let array = itensCarrinho
      if(indexProduto === -1) {
        let novoProduto = {
          ...produto,
          amount: 1,
          total: produto.price
        }
        array.push(novoProduto)
        setItensCarrinho(array)
        calcularTotal(array)
        return toast.success("Item adicionado")
      }

      array = array.map((item, index)=> {
        if(indexProduto === index) {
          return {
            ...item,
            amount: item.amount + 1,
            total: (item.amount + 1) * item.price
          }
        }
        return item
      })
      setItensCarrinho(array)
      calcularTotal(array)

      
      return toast.success("Mais um item adicionado")
    } catch(erro) {
      console.log(erro)
    }
  }

  function removerProduto(produto: Product) {
    try {
      const indexProduto = itensCarrinho.findIndex((i)=> {
        return i.id === produto.id
      })
      let array = itensCarrinho

      if(array[indexProduto].amount === 1) {
        array = array.filter((i)=> {
          return i.id !== produto.id
        })
        setItensCarrinho(array)
        calcularTotal(array)
        return toast.success("Item removido")
      }

      array = itensCarrinho.map((item, index)=> {
        if(index === indexProduto) {
          return {
            ...item,
            amount: item.amount - 1,
            total: (item.amount - 1)*item.price
          }
        }
        return item
      })
      setItensCarrinho(array)
      calcularTotal(array)
      return toast.success("Quantidade reduzida")
    } catch(erro) {
      console.log(erro)
    }
  }

  function calcularTotal(itens: Product[]) {
    const array = itens
    const total = array.reduce((acumulador, valorAtual)=> {
      return acumulador + valorAtual.total
    }, 0)
    setTotal(total)
  }

  function finalizarPedido() {
    setItensCarrinho([])
    setTotal(0)
  }

  return (
    <CarrinhoContext.Provider value={{ 
      itensCarrinho, 
      qtdCarrinho: itensCarrinho.length,
      adicionarProduto,
      removerProduto,
      total,
      finalizarPedido
    }}>
      {children}
    </CarrinhoContext.Provider>
  )
}

export function useCarrinhoContext() {
  const context = useContext(CarrinhoContext)
  return context
}