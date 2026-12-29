
export function converterMoeda(valor: string|number) {

  const formatacao = Number(valor).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  return formatacao
}