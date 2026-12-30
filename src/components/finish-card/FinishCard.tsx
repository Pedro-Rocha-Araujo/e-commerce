import { useCarrinhoContext } from "@/contexts/CarrinhoContext" 
import { converterMoeda } from "@/config/currency"
import "./finish-card.css"

interface FinishCardProps {
  closeCard: ()=> void
}

export default function FinishCard({ closeCard }: FinishCardProps) {
  const { itensCarrinho, total } = useCarrinhoContext()

  return (
    <div className="background">

      <div className="card-finish">

        <i onClick={()=>closeCard()} className="fa-solid fa-xmark"></i>
        
        <h1>Finalizar sua compra</h1>

        <div className="items-card">

          { itensCarrinho.map((item)=> {
            return (
              <div key={item.id} className="item-card">
                <img 
                  src={item.cover}
                />

                <div className="item-column center">
                  <label>Qtd</label>
                  <span>{item.amount}</span>
                </div>

                <div className="item-column right">
                  <label>Preço</label>
                  <span>{converterMoeda(item.price)}</span>
                </div>

              </div>
            )
          }) }

        </div>


        <span>
          <strong>Total:</strong> {converterMoeda(total)}
        </span>
        <button>Finalizar</button>
      </div>

    </div>
  )
}