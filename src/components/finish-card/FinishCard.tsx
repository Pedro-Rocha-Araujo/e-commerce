import { useCarrinhoContext } from "@/contexts/CarrinhoContext" 
import { converterMoeda } from "@/config/currency"
import { FinishCardItem } from "./finish-card-item/FinishCardItem"
import { toast } from "react-toastify" 
import "./finish-card.css"

interface FinishCardProps {
  closeCard: ()=> void
}

export default function FinishCard({ closeCard }: FinishCardProps) {
  const { itensCarrinho, finalizarPedido, total } = useCarrinhoContext()

  function handleFinalizarPedido() {
    finalizarPedido()
    closeCard()
    toast.success("Compra finalizada")
  }

  return (
    <div className="background">

      <div className="card-finish">

        <i onClick={()=>closeCard()} className="fa-solid fa-xmark"></i>

        <h1>Finalizar sua compra</h1>

        <div className="items-card">

          { itensCarrinho.map((item)=> {
            return (
              <FinishCardItem 
                key={item.id}
                item={item}
              />
            )
          }) }

        </div>


        <span>
          <strong>Total:</strong> {converterMoeda(total)}
        </span>
        <button onClick={()=>handleFinalizarPedido()}>Finalizar</button>
      </div>

    </div>
  )
}