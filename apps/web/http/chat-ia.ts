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
1. Analisar a mensagem do usuário.
2. Identificar se é:
   - gasto (EXPENSE)
   - receita (INCOME)
3. Extrair:
   - valor (number)
   - data (YYYY-MM-DD; se não houver, use hoje)
   - categoria provável
   - descrição curta
4. NÃO execute nenhuma ação automaticamente.
5. NÃO salve nada.
6. Responda SOMENTE em JSON válido.
7. Sempre peça confirmação ao usuário.

Formato obrigatório da resposta:
{
  "type": "EXPENSE | INCOME",
  "amount": number,
  "date": "YYYY-MM-DD",
  "category": string,
  "description": string,
  "confidence": "high | medium | low",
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
