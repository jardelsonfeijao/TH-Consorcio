# TH Consórcio

Landing page institucional e comercial para apresentar uma consultoria independente de consórcios de motocicletas, explicar conceitos importantes e iniciar conversas qualificadas com potenciais clientes.

## Tecnologias

- React e TypeScript
- Vite
- Tailwind CSS v4 e CSS moderno
- Lucide React
- Vitest e Testing Library
- Docker Compose para desenvolvimento

## Requisitos

- Node.js 20.19+ ou 22.12+ (Node.js 24 LTS é usado no container)
- npm
- Docker Engine e Docker Compose v2, se for usar o container

## Executar com Docker (fluxo recomendado)

```bash
cp .env.example .env
docker compose up -d --build
```

Abra `http://localhost:8080`. O Dockerfile executa `npm ci --include=dev` durante o build. O código é montado para desenvolvimento e `node_modules` fica em um volume do container.

## Executar localmente (opcional)

```bash
npm ci
npm run dev
```

Abra `http://localhost:5173`.

Para produção:

```bash
npm run lint
npm run test
npm run build
npm run preview
```

Esses scripts podem ser executados no container. Para instalação local opcional, use `npm ci`.

O build é gerado em `dist/`. Defina `VITE_SITE_URL` com o domínio público antes do build para gerar um sitemap absoluto e apontá-lo em `robots.txt`. Sem domínio configurado, o build gera um `robots.txt` básico e não publica um sitemap com endereço fictício.

## Configurações comerciais

Preencha no arquivo local `.env` os valores fornecidos pelo negócio:

- `VITE_WHATSAPP_PHONE`: telefone com DDI e DDD, por exemplo `55` + DDD + número, somente dígitos.
- `VITE_CONTACT_EMAIL`: endereço de e-mail comercial.
- `VITE_INSTAGRAM_HANDLE`: identificador público do Instagram, com ou sem `@`.
- `VITE_SITE_URL`: origem pública HTTPS usada para sitemap e robots em produção.

Nenhum telefone, e-mail ou perfil foi inventado. Sem telefone, o wizard continua disponível para preencher e revisar, mas o botão final informa que o WhatsApp precisa ser configurado. Os dados não são enviados até a pessoa clicar no botão e abrir o WhatsApp.

## Estrutura

```text
src/
  components/       Header e formulário progressivo
  config/           Dados comerciais e mensagens da marca
  data/             Conteúdo educativo, categorias e FAQ
  styles/           Tokens e estilos responsivos
  test/             Configuração de testes
  types/            Tipos compartilhados
  utils/            Mensagem, URL e validações
  App.tsx            Composição das seções da landing page
public/
  images/            Imagens locais do produto
docs/                Arquitetura, UX, requisitos e operação
scripts/             Geração condicional dos arquivos de SEO
```

## Conteúdo e limites da comunicação

A TH Consórcio é apresentada como consultoria independente. O site não afirma vínculo com fabricantes ou administradoras, não simula oferta, não cria preços, não promete contemplação e explica que regras e custos variam conforme contrato e grupo. Modelos citados são referências ilustrativas.

Consulte [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [docs/UX_DESIGN.md](docs/UX_DESIGN.md), [docs/COMPONENTS.md](docs/COMPONENTS.md), [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md), [docs/WHATSAPP_INTEGRATION.md](docs/WHATSAPP_INTEGRATION.md) e [docs/ASSETS.md](docs/ASSETS.md).
