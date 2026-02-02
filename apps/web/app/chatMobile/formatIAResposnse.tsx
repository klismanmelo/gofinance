export function formatAIResponse(data: any) {
  const typeLabel =
    data.type === "EXPENSE" ? "Gasto" : "Receita"

  const categoryLine = data.category_exists
    ? `• Categoria: ${data.category}`
    : `• Categoria sugerida: ${data.category} (nova)`

  const categoryHint = data.category_exists
    ? ""
    : "\nEssa categoria ainda não existe. Deseja criá-la?"

  return `
Entendi isso como:

• Tipo: ${typeLabel}
• Valor: R$ ${data.amount}
${categoryLine}
• Data: ${data.date}
${categoryHint}

Posso salvar isso para você?
  `.trim()
}
