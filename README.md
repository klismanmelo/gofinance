# GoFinance

GoFinance é um **micro SaaS de finanças pessoais com IA** focado em registrar, classificar, analisar e gerar recomendações inteligentes a partir do histórico de transações do usuário. O projeto une **backend robusto**, **frontend moderno** e **agentes de IA** para transformar dados financeiros brutos em decisões acionáveis.

---

## 🚀 Visão Geral

O GoFinance permite que usuários:

* Registrem gastos e receitas via texto natural (chat com IA)
* Classifiquem automaticamente transações (categoria, tipo, data)
* Visualizem dashboards financeiros e analytics
* Recebam recomendações inteligentes de economia e realocação de gastos
* Consultem histórico financeiro por período (7d, 30d, 90d, etc.)

A IA atua como um **assistente financeiro pessoal**, respeitando regras temporais, contexto histórico e limites financeiros realistas.

---

## 🧠 Inteligência Artificial

A IA do GoFinance não é apenas conversacional. Ela segue um **fluxo estruturado**:

1. **Interpretação de linguagem natural**
   Ex: "Gastei 120 no mercado ontem"

2. **Parsing estruturado da transação**

   * Tipo: EXPENSE | INCOME
   * Valor
   * Categoria
   * Data (com regras temporais)

3. **Persistência no backend**

   * Transações salvas no banco

4. **Análise histórica**

   * Consulta de transações por período
   * Geração de métricas e estatísticas

5. **Recomendações inteligentes**

   * Onde gastar menos
   * Onde é possível gastar mais
   * Alertas de padrões negativos

---

## 📊 Funcionalidades Principais

### ✔️ Registro de Transações via Chat

* Linguagem natural
* Regras automáticas de data (ontem, semana passada, etc.)
* Classificação automática de categoria

### ✔️ Analytics Financeiro

* Total gasto por período
* Total por categoria
* Comparação entre períodos
* Tendências de consumo

### ✔️ Recomendações da IA

* Sugestões de redução de gastos
* Otimização de orçamento
* Insights personalizados baseados no histórico

### ✔️ Dashboard

* Cards de métricas (gastos, receitas, saldo)
* Gráficos de evolução
* Tabela de transações

---

## 🏗️ Arquitetura

### Backend

* **Django / Django REST Framework**
* API para:

  * Transações
  * Analytics
  * Interação com IA
* Persistência de histórico financeiro

### Frontend

* **Next.js (App Router)**
* **TypeScript**
* **shadcn/ui**
* Dashboard modular:

  * TopStatsCards
  * Traffic / Finance Charts
  * Transactions Table
  * Insights Section

### IA

* Fluxo controlado por regras
* Uso de schemas (Zod) para validação
* Tools internas para:

  * Consulta de transações
  * Análise financeira
  * Geração de recomendações

---

## 🔧 Fluxo da IA (Simplificado)

```text
Usuário → Chat → IA
             ↓
   Parse da Transação
             ↓
     Salvar no Backend
             ↓
   Consultar Histórico
             ↓
     Gerar Insights
```

---

## 📦 Tecnologias Utilizadas

* **Next.js**
* **TypeScript**
* **React**
* **shadcn/ui**
* **Django / DRF**
* **PostgreSQL**
* **Zod**
* **IA baseada em LLM com tools**

---

## 🔐 Segurança & Boas Práticas

* Autenticação de usuários
* Isolamento de dados por usuário
* Validação de payloads
* Regras rígidas de parsing financeiro

---

## 🌱 Roadmap

* [ ] Orçamento mensal automático
* [ ] Metas financeiras
* [ ] Alertas em tempo real
* [ ] Exportação de dados (CSV / PDF)
* [ ] Multi-agentes financeiros
* [ ] Integração com bancos (Open Finance)

---

## 📌 Objetivo do Projeto

O GoFinance nasce como:

* Um **produto real de micro SaaS**
* Um **laboratório de IA aplicada a finanças**
* Uma possível base para **TCC ou pesquisa em IA financeira**

---

## ✨ Autor

Desenvolvido por **Klisman Ferreira**
Estudante de Ciência da Computação, entusiasta de IA, segurança da informação e produtos digitais.

---

> GoFinance não é apenas sobre gastar menos.
> É sobre **entender o próprio comportamento financeiro**.
