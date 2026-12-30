import { converterMoeda } from "@/config/currency"
import { Product } from "@/interfaces"
import "./finish-card-item.css"


interface FinishCardItemProps {
  item: Product
}

export function FinishCardItem({ item }: FinishCardItemProps) {
  return (
    <div className="item-card">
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
}