# Cola no Treino — Frontend

App de treino com um personal trainer de IA: monta o plano semanal, acompanha os treinos do dia, a consistência e as estatísticas.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + shadcn/ui
- Better-Auth (login com Google)
- Orval (cliente da API gerado a partir do Swagger)
- Vercel AI SDK (chat com o coach)

## Como rodar

```bash
pnpm install
pnpm dev        # http://localhost:3001
```

Variáveis em `.env`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_BASE_URL=http://localhost:3001
```

Para regerar o cliente da API (com o backend rodando):

```bash
npx orval
```
