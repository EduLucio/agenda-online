# Plano de Ação — Homepage (Feature 001)

Este plano descreve a implementação da página inicial (Home) do projeto, alinhada ao estado atual da aplicação e às diretrizes do levantamento de requisitos e decisões técnicas.

- App: `agenda-online` (Next.js 16, App Router, TypeScript, Tailwind CSS v4)
- Diretório base: `D:\VScode com IA\agenda-online`
- Objetivo do MVP: validar navegação e conteúdo principal da Home, com rotas funcionais para Login e Registro (páginas em branco).

## Objetivos

- Exibir um ícone que represente a aplicação (calendário/agenda).
- Exibir o nome do projeto (Twagenda/Agenda Online — ver Observações abaixo).
- Exibir uma frase curta de propósito da aplicação (ex.: "Agendamentos simples. Faturamento previsível.").
- Exibir dois botões: "Entrar" (login) e "Criar conta" (registro).
- Navegação funcional para `/login` e `/register` (páginas em branco por ora).

## Critérios de Aceite

- [ ] A página `/` exibe: ícone, nome do projeto e frase de propósito.
- [ ] Existem dois CTAs visíveis: "Entrar" → `/login` e "Criar conta" → `/register`.
- [ ] A rota `/login` renderiza uma página em branco com um título placeholder (ex.: "Login").
- [ ] A rota `/register` renderiza uma página em branco com um título placeholder (ex.: "Criar conta").
- [ ] Layout responsivo (mobile-first) e sem erros no console durante a navegação.
- [ ] Metadados básicos ajustados (título da aplicação) em `app/layout.tsx`.

## Alinhamento com Requisitos e Decisões Técnicas

- Requisitos (levantamento): simplificar agendamentos e dar visibilidade do faturamento futuro. A Home deve comunicar esse propósito de forma clara e objetiva.
- Stack (decisões técnicas): Next.js (App Router) + TypeScript + Tailwind CSS. Ícones via `lucide-react` (leve, consistente) — posterior integração com biblioteca de UI (ex.: shadcn/ui) pode ser feita, mas não é necessária para este MVP.

## Escopo

Incluído:
- Estrutura de rotas: `/`, `/login`, `/register` (App Router em `app/`).
- UI mínima com Tailwind v4 (zero-config) e ícone `lucide-react`.
- Metadados de título/descrição ajustados.

Excluído (para próximos incrementos):
- Autenticação real (Auth.js), formulários, validações e backend.
- Design system completo (shadcn/ui), internacionalização, temas.
- Integração com banco/Prisma e lógica de agendamento.

## Tarefas e Passos

1) Preparação e dependências
- [ ] Confirmar que o projeto está rodando: `npm run dev` (porta padrão 3000).
- [ ] Adicionar pacote de ícones (se ainda não instalado): `npm i lucide-react`.

2) Estrutura de rotas (App Router)
- [ ] Criar `app/login/page.tsx` com conteúdo mínimo (ex.: `<h1>Login</h1>`; manter Tailwind básico).
- [ ] Criar `app/register/page.tsx` com conteúdo mínimo (ex.: `<h1>Criar conta</h1>`).

3) Implementação da Home (`app/page.tsx`)
- [ ] Substituir o conteúdo padrão por um layout simples, centralizado, com:
  - Ícone (ex.: `Calendar` de `lucide-react`) acima do título.
  - Nome do projeto: "Twagenda" (ou "Agenda Online") — ver Observações.
  - Frase de propósito: curta e direta (ex.: "Agendamentos simples. Faturamento previsível.").
  - Dois botões/links com `next/link` para `/login` ("Entrar") e `/register` ("Criar conta").
  - Estilização com Tailwind v4 (classes utilitárias, responsivo).

4) Metadados e acessibilidade
- [ ] Atualizar `export const metadata` em `app/layout.tsx` com `title`/`description` condizentes (ex.: `title: "Twagenda"`).
- [ ] Garantir semântica básica (usar `<main>` e hierarquia de headings correta) e contraste adequado.

5) Verificação manual
- [ ] Rodar `npm run dev` e validar:
  - Home renderiza sem erros no console.
  - Navegar para `/login` e `/register` pelos botões e pela URL manual.
  - Responsividade (Mobile em DevTools), foco/tab-order nos CTAs.

## Estrutura de Arquivos Alvo

- `app/page.tsx` — homepage (conteúdo substituído pelo design do MVP).
- `app/login/page.tsx` — página em branco com heading "Login".
- `app/register/page.tsx` — página em branco com heading "Criar conta".
- `app/layout.tsx` — ajuste de metadados (título/descrição) e, se necessário, wrapper de layout.

## Pseudo-UI (referência rápida)

```
[ ícone calendário ]
Twagenda
Agendamentos simples. Faturamento previsível.
[ Entrar ]   [ Criar conta ]
```

- Entrar → `/login`
- Criar conta → `/register`

## Comandos (PowerShell)

```powershell
# entrar na pasta do projeto
cd "D:\VScode com IA\agenda-online"

# instalar pacote de ícones (se necessário)
npm i lucide-react

# rodar em desenvolvimento
npm run dev
```

## Riscos e Mitigações
- Tailwind v4 (zero-config) vs exemplos antigos: seguir docs do v4; evitar `tailwind.config.js` se não for necessário.
- React 19 + Next 16: atenção a avisos/hydration; manter componentes simples e sem estado nesta entrega.
- Semântica/acessibilidade inicial: validar headings, labels e foco; ajustar no próximo incremento se necessário.

## Estimativa
- Implementação: 1 a 2 horas.
- Validações e pequenos ajustes: +30 minutos.

## Observações
- Nome do projeto: os documentos fazem referência a "Twagenda". O diretório do app está como `agenda-online`. Adotar "Twagenda" na UI e metadados; caso o branding mude, será ajuste pontual.
- Próximo passo natural após esta feature: criar esqueleto de autenticação (Auth.js) e layout base (header/footer) reutilizável.
