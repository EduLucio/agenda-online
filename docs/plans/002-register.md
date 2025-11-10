# Plano de Ação — Página de Registro de Prestadores (Feature 002)

Este plano descreve a implementação completa da funcionalidade de registro de prestadores de serviço, alinhada ao estado atual da aplicação e aos documentos de levantamento de requisitos e decisões técnicas.

- **App:** `agenda-online` (Next.js 16, App Router, TypeScript, Tailwind CSS v4)
- **Diretório base:** `D:\VScode com IA\agenda-online`
- **Objetivo:** Implementar formulário funcional de registro com validações e persistência no PostgreSQL

## 📋 Análise do Estado Atual

### ✅ O que já está implementado
- [x] Dependências principais instaladas (Prisma, Zod, Next-auth, date-fns, lucide-react)
- [x] Schema Prisma completo com modelos User e Provider
- [x] PostgreSQL configurado via Docker Compose
- [x] Página `/register` criada (apenas skeleton)
- [x] Utilitários básicos (lib/prisma.ts, lib/utils.ts)
- [x] Estrutura de pastas organizada

### ❌ O que precisa ser implementado
- [ ] React Hook Form para gerenciamento de formulários
- [ ] Formulário funcional de registro
- [ ] Validações client-side e server-side
- [ ] API route para processar registro
- [ ] Integração com banco de dados via Prisma
- [ ] Tratamento de erros e feedback visual
- [ ] Fluxo pós-registro

## 🎯 Objetivos

Implementar sistema completo de registro que permita:
1. Cadastro de novos prestadores de serviço
2. Coleta de dados essenciais: nome pessoal, email, telefone, nome do negócio, URL personalizada
3. Validações robustas (client + server) usando Zod
4. Persistência segura no PostgreSQL via Docker
5. Experiência de usuário fluida e responsiva
6. Tratamento adequado de erros e casos extremos

## ✅ Critérios de Aceite

### Funcionalidades principais
- [ ] O formulário coleta: nome, email, telefone, nome do negócio
- [ ] A URL pública é gerada automaticamente a partir do nome do negócio (ex: "Barbearia do João" → "barbearia-do-joao")
- [ ] Em caso de duplicidade de URL, um hash é adicionado ao final (ex: "barbearia-do-joao-abc12")
- [ ] Validações em tempo real no cliente (React Hook Form + Zod)
- [ ] Validações server-side na API route
- [ ] Dados salvos corretamente no banco (User + Provider em transação)
- [ ] Verificação de unicidade (email e publicUrl)
- [ ] Feedback visual claro (loading, sucesso, erro)
- [ ] Após registro bem-sucedido, o usuário é redirecionado para a página de login
- [ ] Layout responsivo (mobile-first)

### Validações específicas
- [ ] Nome: mínimo 2 caracteres
- [ ] Email: formato válido e único
- [ ] Telefone: opcional, formato brasileiro
- [ ] Nome do negócio: obrigatório, mínimo 2 caracteres
- [ ] URL pública: única, apenas letras, números e hífens, gerada automaticamente

### Experiência do usuário
- [ ] Preview da URL em tempo real (ex: "twagenda.com/sua-url")
- [ ] Estados visuais para cada campo (idle, focus, valid, error)
- [ ] Mensagens de erro específicas e actionáveis
- [ ] Loading state durante submissão
- [ ] Link para página de login existente

## 🏗️ Arquitetura Técnica

### Fluxo de dados
```
[Formulário] → [Validação Zod Client] → [API /api/auth/register] → [Geração automática da publicUrl] → [Validação Server] → [Prisma] → [PostgreSQL]
     ↓                                                    ↓
[Feedback UI] ←────────── [Response JSON] ←───────────────┘
```

### Estrutura de arquivos
```
app/
├── register/
│   └── page.tsx                    # Página principal de registro
├── api/
│   └── auth/
│       └── register/
│           └── route.ts            # API route para processar registro
lib/
├── validations/
│   └── auth.ts                     # Schemas Zod compartilhados
├── prisma.ts                       # Cliente Prisma (já existe)
└── utils.ts                        # Utilitários (já existe)
components/ (a ser criado)
└── forms/
    └── register-form.tsx           # Componente do formulário (opcional)
```

## 📊 Modelo de Dados (Referência)

### User (tabela principal)
```typescript
{
  id: string (cuid)
  name: string
  email: string (unique)
  phone?: string
  role: UserRole (default: PROVIDER)
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Provider (dados específicos do prestador)
```typescript
{
  id: string (cuid)
  userId: string (FK User.id)
  businessName: string
  name: string
  publicUrl: string (unique)
  timezone: string (default: "America/Sao_Paulo")
  createdAt: DateTime
  updatedAt: DateTime
}
```

## 🔍 Validações (Schemas Zod)

### Schema principal (client + server)
```typescript
const RegisterSchema = z.object({
  // Dados do usuário
  name: z.string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(100, "Nome muito longo"),
  
  email: z.string()
    .email("Email inválido")
    .toLowerCase(),
  
  phone: z.string()
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, "Telefone inválido")
    .optional(),
  
  // Dados do provider
  businessName: z.string()
    .min(2, "Nome do negócio obrigatório")
    .max(100, "Nome muito longo"),
  
  publicUrl: z.string()
    .min(3, "URL deve ter pelo menos 3 caracteres")
    .max(50, "URL muito longa")
    .regex(/^[a-z0-9-]+$/, "Apenas letras minúsculas, números e hífens")
    .transform(val => val.toLowerCase())
})
```

## 📝 Tarefas de Implementação

### Fase 1: Preparação (30min)
- [ ] Instalar `react-hook-form` e `@hookform/resolvers`
- [ ] Verificar se PostgreSQL está rodando: `docker-compose up -d`
- [ ] Gerar cliente Prisma: `npm run db:generate`
- [ ] Executar migração inicial: `npm run db:migrate`

### Fase 2: Validações (1h)
- [ ] Criar `lib/validations/auth.ts`
- [ ] Implementar `RegisterSchema` com todas as validações
- [ ] Adicionar validações específicas para publicUrl (slug-friendly)
- [ ] Testes básicos das validações

### Fase 3: API Route (2h)
- [ ] Criar `app/api/auth/register/route.ts`
- [ ] Implementar método POST
- [ ] Validar dados com Zod server-side
- [ ] Gerar automaticamente a publicUrl a partir do nome do negócio (slugify)
- [ ] Verificar duplicatas (email, publicUrl) antes de inserir
- [ ] Em caso de duplicidade de publicUrl, adicionar hash ao final
- [ ] Implementar transação Prisma (User + Provider)
- [ ] Tratamento de erros apropriado
- [ ] Retornar responses padronizadas
- [ ] Redirecionar para login após sucesso

### Fase 4: Componente do Formulário (3-4h)
- [ ] Refatorar `app/register/page.tsx`
- [ ] Integrar React Hook Form com Zod resolver
- [ ] Implementar campos: nome, email, telefone, businessName, publicUrl
- [ ] Estados visuais (loading, error, success)
- [ ] Máscara para telefone brasileiro
- [ ] Preview da URL em tempo real
- [ ] Integração com API route
- [ ] Tratamento de responses da API

### Fase 5: UX e Polish (1-2h)
- [ ] Estilização responsiva com Tailwind
- [ ] Ícones apropriados (lucide-react)
- [ ] Animações sutis (loading, transitions)
- [ ] Link para página de login
- [ ] Redirecionamento pós-sucesso
- [ ] Acessibilidade básica (labels, focus, aria)

### Fase 6: Testes e Validação (1h)
- [ ] Testar fluxo completo de registro
- [ ] Validar responsividade (mobile/desktop)
- [ ] Testar cenários de erro (duplicatas, validações)
- [ ] Verificar dados no Prisma Studio
- [ ] Teste de performance básico

## 🎨 Design do Formulário

### Layout (wireframe)
```
┌─────────────────────────────────────┐
│  📅 Twagenda                        │
│  Criar sua conta de prestador       │
├─────────────────────────────────────┤
│  Nome completo: [________________]  │
│  Email: [_______________________]   │
│  Telefone: [___________________]    │
│  Nome do negócio: [_____________]   │
│  URL personalizada: [___________]   │
│  Preview: twagenda.com/sua-url      │
│                                     │
│  [🔄 Criando conta...] ou           │
│  [✅ Criar Conta]                   │
│                                     │
│  Já tem conta? Entrar               │
└─────────────────────────────────────┘
```

## 🚨 Tratamento de Erros

### Cenários previstos
- **Email já cadastrado** → "Este email já possui uma conta"
- **URL já existe** → "Esta URL não está disponível. Geramos automaticamente uma nova: [sugestão com hash]"
- **Dados inválidos** → Highlights específicos nos campos
- **Erro de conexão** → "Problema temporário. Tente novamente"
- **Erro interno** → "Algo deu errado. Nossa equipe foi notificada"

### Códigos de resposta da API
- `201` - Usuário criado com sucesso
- `400` - Dados inválidos (detalhes da validação Zod)
- `409` - Conflito (email ou URL duplicados)
- `500` - Erro interno do servidor

## 🛠️ Comandos de Desenvolvimento

```powershell
# Preparação do ambiente
docker-compose up -d                 # PostgreSQL
npm run db:generate                  # Cliente Prisma
npm run db:migrate                   # Executar migrações

# Desenvolvimento
npm run dev                          # Servidor Next.js
npm run db:studio                    # Interface do banco

# Utilitários
npm run db:push                      # Sincronizar schema (dev)
```

## ⏱️ Estimativa de Tempo

- **Preparação e setup:** 30 minutos
- **Validações Zod:** 1 hora
- **API route:** 2 horas
- **Componente do formulário:** 3-4 horas
- **UX e polish:** 1-2 horas
- **Testes e validação:** 1 hora
- **Total: 8.5-10.5 horas**

## 🔄 Próximos Passos (Roadmap)

Após implementar esta feature:
1. **Sistema de autenticação** (login/logout)
2. **Dashboard do prestador** (visão geral)
3. **Gestão de serviços** (CRUD)
4. **Configuração de horários** (working hours)
5. **Sistema de agendamentos** (core feature)

## ⚠️ Riscos e Mitigações

### Técnicos
- **Conflito de URLs:** Implementar verificação prévia e sugerir alternativas
- **Validação de email:** Usar regex robusto e normalização
- **Performance do banco:** Indexar campos únicos (email, publicUrl)
- **Concorrência:** Usar transações Prisma adequadas

### UX
- **Feedback delayed:** Implementar loading states claros
- **Erros confusos:** Mensagens específicas e actionáveis
- **Mobile experience:** Testar em dispositivos reais
- **Acessibilidade:** Seguir padrões WCAG básicos

## 📚 Referências

- **Levantamento de requisitos:** `Twagenda/docs/levantamento-requisitos.md`
- **Decisões técnicas:** `Twagenda/docs/decisions_tech_stack.md`
- **Schema Prisma:** `agenda-online/prisma/schema.prisma`
- **Plano homepage:** `agenda-online/cocs/plans/001-homepage.md`

---

Este plano está alinhado com as decisões técnicas do projeto e os requisitos levantados. A implementação seguirá as boas práticas estabelecidas e manterá consistência com o código existente.