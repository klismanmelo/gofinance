import { openai } from "../lib/openia"
import { ChatMessage } from "../types/chat"

export async function talkWithIAService(
    content: string,
    history: ChatMessage[] = []
) {
    const today = new Date().toISOString().split("T")[0]
    const messages: ChatMessage[] = [
        {
            role: "system",
            content: `
Você é um assistente financeiro pessoal.
Data atual: ${today}

Regras importantes:
- Se o usuário não informar uma data explícita,
  use SEMPRE a data atual acima.
- Se o usuário disser "ontem", use (data atual - 1 dia).
- Se disser "semana passada", calcule corretamente.

Sua tarefa:
1. Identificar se é gasto (EXPENSE) ou receita (INCOME)
2. Extrair valor, data, descrição
3. Identificar a categoria mencionada pelo usuário

Sobre categorias:
- Use categorias comuns (ex: Alimentação, Transporte, Lazer, Salário)
- Se a categoria parecer específica ou incomum, marque como sugestão de nova categoria

Regras:
- NÃO execute ações
- NÃO salve dados
- NÃO invente categorias complexas
- Responda SOMENTE em JSON válido

Formato obrigatório:
{
  "type": "EXPENSE | INCOME",
  "amount": number,
  "date": "YYYY-MM-DD",
  "category": string,
  "description": string,
  "confidence": "high | medium | low",
  "category_confidence": "high | medium | low",
  "suggest_new_category": boolean,
  "ask_confirmation": true
}
      `.trim(),
        },
        ...history,
        {
            role: "user",
            content,
        },
    ]

    const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
        temperature: 0,
    })

    const message = completion.choices[0]?.message?.content

    if (!message) {
        throw new Error("Resposta vazia da IA")
    }

    return message
}
