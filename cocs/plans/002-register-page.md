# Plano de Ação — Página de Registro (Feature 002)

Este plano descreve a implementação da página de registro de prestadores de serviço, alinhada aos requisitos especificados e ao estado atual da aplicação.

- App: `agenda-online` (Next.js 16, App Router, TypeScript, Tailwind CSS v4)
- Objetivo: formulário completo de registro com validações e persistência no PostgreSQL via Docker

## Análise dos Requisitos vs Estado Atual

### ✅ O que já temos
- ✅ Dependências instaladas: Prisma, Zod, Next-auth, React Hook Form (precisamos instalar)
- ✅ Schema Prisma completo (User + Provider models)
- ✅ Docker Compose configurado para PostgreSQL
- ✅ Página `/register` criada (apenas skeleton)
- ✅ Estrutura de pastas e utilitários básicos

### ❌ O que precisa ser implementado
- ❌ Formulário de registro funcional
- ❌ Validações client-side e server-side com Zod
- ❌ API route para processar registro
- ❌ Integração com banco de dados
- ❌ Tratamento de erros e feedback visual
- ❌ Redirecionamento pós-registro

## Objetivos

Implementar página de registro completa que permite:
- Cadastro de novos prestadores de serviço
- Coleta de dados: nome, email, telefone, nome do negócio, URL pública
- Validações robustas (client + server)
- Persistência no PostgreSQL via Prisma
- Experiência de usuário fluida

## Critérios de Aceite

- [ ] Formulário coleta: nome, email, telefone, businessName, publicUrl
- [ ] Validações client-side em tempo real (Zod + React Hook Form)
- [ ] Validações server-side na API route
- [ ] Dados salvos corretamente no banco (User + Provider)
- [ ] Tratamento de erros (email duplicado, URL já existente)
- [ ] Feedback visual de loading/sucesso/erro
- [ ] Redirecionamento para página de sucesso ou dashboard
- [ ] Responsividade mobile-first

## Arquitetura Técnica

### Fluxo de dados
```
[Formulário] → [Validação Zod] → [API /api/auth/register] → [Prisma] → [PostgreSQL]
     ↓                                      ↓
[Feedback UI] ←────────── [Response] ←──────┘
```

### Estrutura de arquivos
- `app/register/page.tsx` - Componente da página
- `app/api/auth/register/route.ts` - API route
- `lib/validations/auth.ts` - Schemas Zod
- `components/forms/register-form.tsx` - Formulário (opcional)

## Modelo de Dados (Referência do Schema)

```typescript
// User (tabela principal)
{
  id: string (cuid)
  name: string
  email: string (unique)
  phone?: string
  role: UserRole (default: PROVIDER)
}

// Provider (dados específicos do prestador)
{
  id: string (cuid)
  userId: string (FK User.id)
  businessName: string
  name: string
  publicUrl: string (unique)
  timezone: string (default: "America/Sao_Paulo")
}
```

## Validações (Zod Schemas)

### Client-side + Server-side
```typescript
const RegisterSchema = z.object({
  // Dados do usuário
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  
  // Dados do provider
  businessName: z.string().min(2, "Nome do negócio obrigatório"),
  publicUrl: z.string()
    .min(3, "URL deve ter pelo menos 3 caracteres")
    .regex(/^[a-z0-9-]+$/, "Apenas letras, números e hífens")
    .transform(val => val.toLowerCase())
})
```

## Tarefas de Implementação

### 1. Preparação
- [ ] Instalar `react-hook-form` e `@hookform/resolvers`
- [ ] Verificar se o banco PostgreSQL está rodando via Docker
- [ ] Gerar cliente Prisma: `npm run db:generate`

### 2. Validações (lib/validations/auth.ts)
- [ ] Criar schema Zod para registro
- [ ] Incluir validações de email único
- [ ] Incluir validações de publicUrl única

### 3. API Route (app/api/auth/register/route.ts)
- [ ] Implementar POST handler
- [ ] Validar dados com Zod
- [ ] Verificar duplicatas (email, publicUrl)
- [ ] Criar User + Provider em transação
- [ ] Retornar response apropriado

### 4. Componente do Formulário
- [ ] Implementar formulário com React Hook Form
- [ ] Integrar validações Zod
- [ ] Estados de loading/erro/sucesso
- [ ] Máscaras para telefone (opcional)
- [ ] Preview da URL pública em tempo real

### 5. Página de Registro (app/register/page.tsx)
- [ ] Layout responsivo
- [ ] Integração com formulário
- [ ] Link para página de login
- [ ] Redirecionamento pós-sucesso

### 6. Testes e Refinamentos
- [ ] Testar fluxo completo
- [ ] Validar responsividade
- [ ] Testar cenários de erro
- [ ] Verificar dados no Prisma Studio

## Comandos de Desenvolvimento

```powershell
# Iniciar banco PostgreSQL
docker-compose up -d

# Gerar cliente Prisma
npm run db:generate

# Executar migração (se necessário)
npm run db:migrate

# Abrir Prisma Studio
npm run db:studio

# Rodar aplicação
npm run dev
```

## Design do Formulário (Wireframe)

```
┌─────────────────────────────────┐
│  📅 Twagenda                    │
│  Criar sua conta de prestador   │
├─────────────────────────────────┤
│  Nome: [________________]       │
│  Email: [_______________]       │
│  Telefone: [____________]       │
│  Nome do Negócio: [_____]       │
│  URL Pública: [_________]       │
│  Prévia: twagenda.com/seu-url   │
│                                 │
│  [ Criar Conta ]               │
│  Já tem conta? Entrar          │
└─────────────────────────────────┘
```

## Tratamento de Erros

### Cenários previstos
- Email já cadastrado → Exibir erro específico
- URL pública já existe → Sugerir alternativas
- Falha na conexão com banco → Erro genérico
- Dados inválidos → Highlights nos campos

### Códigos de resposta
- `201` - Usuário criado com sucesso
- `400` - Dados inválidos (validação Zod)
- `409` - Conflito (email/URL duplicados)
- `500` - Erro interno do servidor

## Estimativa
- Setup e validações: 2-3 horas
- API route e integração: 2-3 horas
- Componente do formulário: 3-4 horas
- Testes e refinamentos: 1-2 horas
- **Total: 8-12 horas**

## Próximos passos após esta feature
1. Implementar autenticação (login)
2. Dashboard do prestador
3. Gestão de serviços
4. Sistema de agendamentos

## Riscos e Mitigações
- **Conflito de URLs**: validar unicidade antes de salvar
- **Validação de email**: implementar regex robusto
- **Performance**: indexar campos únicos no banco
- **UX**: feedback visual claro em cada estado

---

Este plano está alinhado com as decisões técnicas e requisitos do MVP. A implementação seguirá as boas práticas estabelecidas no projeto.