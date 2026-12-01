# Integração com WhatsApp

## Configuração

Copie `.env.example` para `.env` e preencha `VITE_WHATSAPP_PHONE` com código do país, DDD e número em dígitos. Exemplo de formato, não número real: `55` + `DDD` + `número`. Não inclua `+`, espaços ou pontuação.

Vite injeta variáveis `VITE_*` no frontend durante a execução/build. Nunca coloque segredos ou tokens nessas variáveis.

## Comportamento

1. O visitante responde quatro perguntas e informa o nome.
2. A tela final mostra todas as respostas e permite editar cada campo.
3. Ao clicar em **Enviar pelo WhatsApp**, o site chama `buildLeadMessage` e `createWhatsAppUrl`.
4. O telefone é normalizado para dígitos e o texto é codificado com `encodeURIComponent`.
5. O navegador navega para `https://wa.me/<telefone>?text=<mensagem>` após esse clique.

Não ocorre envio automático, silencioso ou em background. Sem telefone configurado, o wizard continua utilizável e revisável, mas o botão de envio permanece desativado e uma nota explica a configuração pendente.

## Texto enviado

A mensagem inclui nome, objetivo, uso, orçamento mensal informado e modelo (ou “Ainda não defini”). O orçamento é apresentado como estimativa do próprio visitante. A mensagem não implica oferta ou proposta comercial.

## Testes

`src/utils/whatsapp.test.ts` verifica texto, normalização do telefone, codificação e ausência de URL para telefone incompleto. `src/components/LeadForm.test.tsx` verifica navegação e revisão.
