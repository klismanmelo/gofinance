export function formatAIResponse(data: any) {
    return `
Entendi isso como:

• Tipo: ${data.type === "EXPENSE" ? "Gasto" : "Receita"}
• Valor: R$ ${data.amount}
• Categoria: ${data.category}
• Data: ${data.date}

Posso salvar isso para você?
  `.trim()
}
