# Execução e publicação

## Desenvolvimento local

```bash
npm ci
cp .env.example .env
npm run dev
```

Vite disponibiliza `http://localhost:5173`. Use Node.js 20.19+ ou 22.12+; o container usa Node.js 24 LTS.

## Docker Compose

```bash
cp .env.example .env
docker compose config
docker compose up -d --build
```

A aplicação fica em `http://localhost:8080`. O Dockerfile instala as dependências com `npm ci --include=dev`. O processo dentro do container escuta em `0.0.0.0:5173`. O Compose mantém dependências em volume próprio e monta o código local para iteração. Não há Nginx nesta etapa.

Comandos úteis:

```bash
docker compose logs -f web
docker compose down
```

## Build estático

Configure os dados comerciais confirmados e o domínio real em `.env`, depois rode:

```bash
npm run lint
npm run test
npm run build
npm run preview
```

O diretório `dist/` pode ser servido por uma hospedagem estática. O script `scripts/generate-seo.mjs` cria `robots.txt`; com `VITE_SITE_URL` válido, também gera `sitemap.xml` com a origem configurada. Sem domínio, não é gerado um sitemap com URL provisória.

## Publicação futura

Defina o domínio e o método de hospedagem antes do deploy. Faça build com as variáveis públicas corretas, configure HTTPS e valide os links comerciais. Proxy reverso e Nginx ficam para a etapa posterior de infraestrutura.
