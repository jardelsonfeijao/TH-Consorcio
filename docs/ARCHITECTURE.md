# Arquitetura

## Visão geral

Aplicação frontend estática em React + TypeScript. O Vite entrega o servidor de desenvolvimento e gera os arquivos de produção. Não há API, backend, banco de dados, autenticação ou armazenamento persistente. O formulário mantém as respostas apenas no estado local até o visitante escolher abrir o WhatsApp.

## Fluxo de módulos

```text
main.tsx
  └── App.tsx
      ├── Header.tsx
      ├── conteúdo e seções da página
      └── LeadForm.tsx
          ├── data/content.ts
          ├── types/lead.ts
          ├── utils/validation.ts
          └── utils/whatsapp.ts
```

`App.tsx` organiza a narrativa da página e o estado do accordion. `Header.tsx` concentra a marca e navegação mobile. `LeadForm.tsx` controla as cinco perguntas e a etapa de revisão. Conteúdo, configuração, tipos e lógica pura ficam separados para facilitar manutenção e testes.

## Decisões técnicas

- A configuração da marca está em `src/config/site.ts`; os valores comerciais opcionais vêm de variáveis `VITE_*`.
- `createWhatsAppUrl` não cria URL quando o telefone não tem ao menos dez dígitos depois da normalização.
- `buildLeadMessage` e validações são funções sem efeitos colaterais.
- O contato por WhatsApp abre apenas após ação explícita no botão de revisão.
- O envio de e-mail não é simulado. O endereço configurado cria um link `mailto:` com assunto e texto inicial.
- O CSS customizado define a direção visual; Tailwind CSS é integrado pelo plugin oficial do Vite e pode apoiar utilitários pontuais.
- O sitemap é criado no build apenas quando `VITE_SITE_URL` contém a origem pública. Isso evita publicar uma URL fictícia.
- A imagem editorial e o logotipo são assets locais. A área de retrato do consultor é deliberadamente um placeholder até receber uma foto oficial.

## Ambiente Docker

O Compose monta o diretório do projeto em `/app` e preserva dependências no volume nomeado `node_modules`. O serviço executa Vite em `0.0.0.0:5173`, publicado na porta `8080` do host. Esta configuração serve para desenvolvimento e não inclui Nginx ou proxy reverso.
