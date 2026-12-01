# Componentes

## `Header`

Renderiza a marca tipográfica, links de navegação e botão para a área de atendimento. Em telas de celular abre e fecha o menu com estado `aria-expanded`, associa o painel via `aria-controls` e fecha o menu ao seguir um link.

## `BrandMark`

Marca tipográfica reutilizada no cabeçalho e rodapé. Não representa identidade gráfica de fabricante.

## `LeadForm`

Wizard controlado localmente com perguntas de objetivo, uso, orçamento de referência, modelo opcional e nome. Permite voltar, mostra progresso, valida campos obrigatórios e termina em uma lista de revisão editável. O botão final só abre WhatsApp se um telefone válido estiver configurado.

Não recebe propriedades. Lê o telefone do arquivo tipado `src/config/site.ts` e delega montagem da mensagem e URL a utilitários testáveis.

## `App`

Compõe o conteúdo e seções, configura o estado do FAQ accordion e usa o conteúdo centralizado em `src/data/content.ts`. Também gera links comerciais somente quando os respectivos dados foram fornecidos.

## Utilitários

- `buildLeadMessage(answers, consultant?)`: retorna texto legível com respostas.
- `createWhatsAppUrl(phone, message)`: normaliza o telefone, codifica a mensagem e retorna `null` quando o número não foi configurado corretamente.
- `validateLeadField(field, value)` e `validateLeadAnswers(answers)`: validam campos sem acessar DOM ou estado React.
