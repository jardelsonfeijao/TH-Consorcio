# Requisitos e critérios de aceite

## Funcionais implementados

- Apresentação institucional da consultoria independente TH Consórcio.
- Navegação com menu adaptado a celular.
- Conteúdo educativo sobre consórcio, sorteio, lance, carta de crédito e custos.
- Categorias ilustrativas de motocicletas sem preço, plano ou disponibilidade.
- FAQ accordion acessível.
- Formulário progressivo, validação, navegação de retorno e revisão editável.
- Montagem explícita de uma mensagem e URL `wa.me` quando telefone está configurado.
- Contato por WhatsApp, e-mail e Instagram condicionado aos valores de ambiente disponíveis.
- Área reservada para fotografia oficial de Thaysom.

## Não funcionais

- React + TypeScript + Vite + Tailwind CSS.
- Layout mobile-first, sem dependência de framework visual pesado.
- HTML semântico, labels, estados de foco, skip link e movimento reduzido.
- SEO básico: metadados sociais, favicon, robots e sitemap condicionado a domínio real.
- Ambiente Docker de desenvolvimento sem Nginx.
- Ausência de backend e armazenamento persistente.

## Critérios de aceite para revisão manual

- Conferir visualmente em 320, 375, 768, 1024 e 1440px.
- Navegar pelo menu com teclado e leitor de tela.
- Completar o formulário, voltar a uma etapa, editar e revisar respostas.
- Conferir que os valores de orçamento são apresentados como referência, não como oferta.
- Configurar um telefone de homologação e revisar o texto antes de abrir WhatsApp.
- Preencher apenas informações comerciais confirmadas pelo responsável.
- Confirmar o domínio público em `VITE_SITE_URL` antes de publicação.

Testes automatizados cobrem utilitários, validação e fluxo principal do wizard. Teste visual em dispositivos reais e pesquisa com usuários são etapas humanas posteriores.
