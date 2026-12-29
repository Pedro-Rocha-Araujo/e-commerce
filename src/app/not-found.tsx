import Link from 'next/link'
import "./not-found.css"

export default function NotFound() {
  return (
    <div className="not-found">
      <h1><i className="fa-solid fa-triangle-exclamation"></i> Erro</h1>
      <p>
        Não foi possível encontrar a página solicitada.
      </p>
      <Link href="/">
        Voltar para o início
      </Link>
    </div>
  )
}