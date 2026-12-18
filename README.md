# Folio · Curso de Inglês

Plataforma interativa de estudo de inglês com **60 aulas (CEFR A1 a C1)** organizadas em 10 módulos.

## Recursos

- **Trilha guiada (Módulos 1–10):** progresso salvo automaticamente no navegador (`localStorage`), retomada do último passo, filtros por nível CEFR (`A1`–`C1`) e busca instantânea.
- **Player de aula passo a passo (9 passos):** abertura com áudio, conceito direto, quadro estruturado, vocabulário, exemplos do dia a dia, conversação real (diálogo A/B com **Shadowing 0.75x** e ocultação de tradução), pílula cultural, 4 práticas variadas (Múltipla Escolha, Escuta Ativa e Montar Frase com feedback causal) e resumo.
- **Pronúncia & Phrasal Verbs:** guia dos sons críticos do inglês para brasileiros com treino de pares mínimos, 40 phrasal verbs filtráveis por contexto e 50 verbos irregulares com áudio.
- **Flashcards com repetição espaçada (SM-2):** alimentados automaticamente pelo vocabulário das aulas concluídas.
- **Tema Editorial Oxford:** modo claro e escuro, além de toggle global para ocultar/mostrar transcrição fonética (IPA).
- **Backup:** exportação e importação do progresso em JSON.

## Desenvolvimento local

```bash
npm install
npm run compile:lessons
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```
