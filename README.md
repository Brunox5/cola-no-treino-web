<h1 align="center">Cola no Treino</h1>

<p align="center">
  Aplicativo web mobile-first que monta o plano de treino do mês, guia cada sessão e mostra a evolução de quem treina.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="shadcn/ui" src="https://img.shields.io/badge/shadcn%2Fui-Radix-000000" />
</p>

<p align="center">
  <img src="docs/screenshots/hero.jpg" alt="Telas do Cola no Treino: login, home, plano de treino, treino em andamento e tela de conclusão" />
</p>

> Este repositório é o **frontend**. A API que alimenta o app está em
> [cola-no-treino-api](https://github.com/Brunox5/cola-no-treino-api).

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Projeto de estudo](#projeto-de-estudo)
- [Como funciona](#como-funciona)
- [Telas](#telas)
- [Funcionalidades](#funcionalidades)
- [Arquitetura do frontend](#arquitetura-do-frontend)
- [Stack](#stack)
- [Como rodar localmente](#como-rodar-localmente)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Próximos passos](#próximos-passos)
- [Autor](#autor)

## Sobre o projeto

Quem está começando a treinar costuma travar em três pontos: não sabe **o que** fazer, não sabe **como**
executar cada exercício e não enxerga se está evoluindo.

O Cola no Treino resolve isso em um fluxo curto:

1. a pessoa responde algumas perguntas (experiência, objetivo, rotina, local de treino, lesões e medidas);
2. o app gera um **plano de 4 semanas** adequado ao perfil, com progressão semana a semana;
3. no dia do treino, o app mostra os exercícios, o vídeo de "como fazer" e registra o que foi feito;
4. ao concluir, a pessoa informa como se sentiu e acompanha sequência, consistência e estatísticas.

O foco do projeto é uma experiência de uso simples no celular, com regras de negócio claras
(por exemplo: um treino só pode ser iniciado no dia da semana correspondente) e um código
organizado para evoluir.

## Projeto de estudo

O Cola no Treino foi feito **com fins de estudo**. A base veio do bootcamp Full Stack Club, e o objetivo
foi conhecer e se atualizar em ferramentas e versões recentes do ecossistema web, aplicando todas elas em
um produto completo, com frontend, API e banco de dados.

Ferramentas e tecnologias exploradas:

- **Next.js 16 (App Router)** e **React 19**: Server Components por padrão, com Client Components só onde há interação.
- **Tailwind CSS 4**: tokens de design e temas feitos com variáveis CSS.
- **shadcn/ui** (Radix): componentes acessíveis e personalizáveis.
- **Better Auth** com Google OAuth: autenticação sem middleware, com a sessão conferida em cada página protegida.
- **Orval**: cliente da API gerado automaticamente a partir do OpenAPI.
- **React Hook Form** e **Zod 4**: formulários com validação tipada.
- **TypeScript** estrito, **pnpm**, **dayjs** e **nuqs**.
- No backend ([cola-no-treino-api](https://github.com/Brunox5/cola-no-treino-api)): **Fastify 5**, **Prisma 7** com PostgreSQL, validação com Zod e documentação interativa com **Scalar**.

## Como funciona

```text
Login com Google
      │
      ▼
Onboarding (7 perguntas rápidas)
      │
      ▼
Plano de 4 semanas gerado pela API ──► Home: treino de hoje, sequência e consistência
                                              │
                                              ▼
                              Iniciar treino ► marcar exercícios (feito / não consegui)
                                              │
                                              ▼
                              Concluir e avaliar (pesado / na medida / leve)
                                              │
                                              ▼
                     Tela de conclusão ► Home com o treino do dia finalizado
```

## Telas

### Login

Entrada com a conta Google. A página usa a identidade visual do app como fundo e, se já houver
sessão ativa, redireciona direto para a home.

<p align="center">
  <img src="docs/screenshots/login.jpg" alt="Tela de login com o letreiro neon Cola no Treino e o botão Entrar com Google" width="320" />
</p>

### Onboarding

Perguntas curtas, uma por vez, com barra de progresso. Ao final a API monta o plano do mês.

<p align="center">
  <img src="docs/screenshots/onboarding.jpg" alt="Fluxo de onboarding: experiência, objetivo, local de treino, medidas e geração do plano" />
</p>

### Treino do dia

Lista de exercícios com séries, repetições e descanso. Cada exercício é marcado como feito ou
não concluído, e o treino termina com um resumo (duração, exercícios feitos e sensação).
A tela de conclusão é um vídeo curto que muda conforme o tema.

<p align="center">
  <img src="docs/screenshots/treino.jpg" alt="Treino do dia, exercícios marcados, resumo final, tela de conclusão e home com o treino finalizado" />
</p>

### Evolução e plano

Sequência de dias, mapa de consistência dos últimos meses, taxa de conclusão e o plano da semana.

<p align="center">
  <img src="docs/screenshots/progresso.jpg" alt="Estatísticas, perfil e plano de treino" />
</p>

### Temas

O visual usa variáveis CSS e troca de tema pelo atributo `data-theme`. Há duas paletas
(ciano e rosa neon sobre fundo de concreto), incluindo o vídeo de conclusão de cada uma.

<p align="center">
  <img src="docs/screenshots/temas.jpg" alt="Home e tela de conclusão nos temas ciano e rosa" />
</p>

> As telas acima foram capturadas com dados de demonstração.

## Funcionalidades

- **Login com Google** (Better Auth) e proteção de páginas no servidor.
- **Onboarding em etapas** com validação (React Hook Form + Zod).
- **Plano de treino de 4 semanas** com dias de treino e descanso distribuídos na semana.
- **Home** com o treino de hoje, sequência de dias e consistência da semana.
- **Execução do treino**: iniciar, marcar cada exercício, ver instruções e vídeo de "como fazer".
- **Resumo e avaliação** ao concluir (duração, exercícios feitos e sensação do treino).
- **Tela de conclusão animada** (vídeo em loop) e retorno à home com o treino marcado como finalizado.
- **Estatísticas**: sequência atual, mapa de consistência, treinos concluídos, taxa de conclusão e tempo total.
- **Perfil** com as medidas informadas no onboarding.
- **Visual concreto e neon**, com tema ciano e tema rosa, fonte de letreiro nos títulos e superfícies chapadas.

## Arquitetura do frontend

Decisões que guiam o código:

- **Server Components por padrão.** As páginas buscam dados no servidor e só os trechos interativos
  (onboarding, botões do treino, tela de conclusão) são Client Components.
- **Server Actions** para iniciar e concluir treinos, mantendo a regra de negócio na API.
- **Cliente da API gerado.** O [Orval](https://orval.dev) lê o OpenAPI (`/swagger.json`) da API e gera
  funções e tipos TypeScript. Isso mantém front e back sincronizados e evita tipagem manual de respostas.
- **Autenticação sem middleware.** Cada página protegida valida a sessão e redireciona para `/auth`
  quando necessário; a página de login redireciona para `/` se já houver sessão.
- **Design tokens.** Cores, brilhos de neon e animações ficam em variáveis CSS (oklch) em
  `app/globals.css`; os componentes usam apenas tokens do tema.
- **Componentes pequenos e reutilizáveis**, um por arquivo, com [shadcn/ui](https://ui.shadcn.com) como base.
- **Datas com dayjs**, evitando formatação nativa espalhada pelo código.

```text
Navegador ──► Next.js (Server Components + Server Actions) ──► API (Fastify) ──► PostgreSQL
    │                                                             ▲
    └──────────── Better Auth client (login Google) ──────────────┘
```

## Stack

| Área          | Tecnologias                                              |
| ------------- | -------------------------------------------------------- |
| Framework     | Next.js 16 (App Router), React 19, TypeScript            |
| UI            | Tailwind CSS 4, shadcn/ui (Radix), lucide-react          |
| Formulários   | React Hook Form, Zod                                     |
| Autenticação  | Better Auth (Google OAuth)                               |
| Dados         | Orval (cliente gerado do OpenAPI), `fetch` nativo        |
| Utilidades    | dayjs, nuqs, class-variance-authority, tailwind-merge    |
| Qualidade     | ESLint, Prettier, TypeScript estrito                     |

## Como rodar localmente

### Pré-requisitos

- Node.js 20 ou superior e [pnpm](https://pnpm.io)
- A [API do projeto](https://github.com/Brunox5/cola-no-treino-api) em execução (porta `3000` por padrão)

### Passo a passo

```bash
# 1. instalar as dependências
pnpm install

# 2. configurar as variáveis de ambiente
cp .env.example .env

# 3. iniciar o app em http://localhost:3001
pnpm dev
```

### Variáveis de ambiente

| Variável               | Descrição                         | Padrão                  |
| ---------------------- | --------------------------------- | ----------------------- |
| `NEXT_PUBLIC_API_URL`  | URL da API                        | `http://localhost:3000` |
| `NEXT_PUBLIC_BASE_URL` | URL pública deste frontend        | `http://localhost:3001` |

### Scripts

| Comando      | O que faz                                      |
| ------------ | ---------------------------------------------- |
| `pnpm dev`   | Servidor de desenvolvimento na porta 3001      |
| `pnpm build` | Build de produção                              |
| `pnpm start` | Executa o build de produção                    |
| `pnpm lint`  | Verifica o código com o ESLint                 |
| `npx orval`  | Regenera o cliente da API (com a API rodando)  |

## Estrutura de pastas

```text
app/
├── _components/        # navegação inferior, cartão do treino, consistência
├── _lib/               # cliente da API (Orval), auth, fetch e utilidades
├── auth/               # login com Google
├── onboarding/         # perguntas e geração do plano
├── workout-plans/
│   └── [id]/
│       └── days/[dayId]/   # treino do dia, exercícios e tela de conclusão
├── stats/              # estatísticas e mapa de consistência
├── profile/            # dados do usuário
└── globals.css         # tokens de design, temas e animações
components/ui/          # componentes shadcn/ui
public/                 # imagem do login, capas dos treinos e vídeos da tela de conclusão
docs/screenshots/       # imagens usadas neste README
```

## Próximos passos

- Escolha do tema (ciano ou rosa) no perfil do usuário.
- Ajuste automático de carga e repetições com base na sensação informada em cada treino.
- Histórico completo de treinos e evolução por exercício.
- Assistente de treino com IA (a rota existe na API e está desativada na interface).
- Testes automatizados e publicação em produção.

## Autor

**Bruno Ribeiro** · desenvolvedor full-stack

[LinkedIn](https://www.linkedin.com/in/bruno-ribeiro-8a861a13b/) ·
[GitHub](https://github.com/Brunox5) ·
[brunoribeirox5@gmail.com](mailto:brunoribeirox5@gmail.com)

O ponto de partida do projeto foi o bootcamp Full Stack Club. A partir dele foram desenvolvidos o
onboarding, o gerador de planos com catálogo de exercícios, a execução e avaliação dos treinos,
a tela de conclusão, as estatísticas e o novo design.
