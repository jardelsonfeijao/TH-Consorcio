# Design system

## Direção

Identidade editorial de mobilidade: azul profundo para confiança, âmbar para energia e detalhes em cinza azulado para uma leitura calma. A página alterna áreas claras com blocos escuros e usa linhas, numeração e composição assimétrica para evitar uma sequência de cards repetidos.

## Cores

| Token CSS | Valor | Uso |
| --- | --- | --- |
| `--navy` | `#102A40` | títulos, ações e fundo principal |
| `--navy-deep` | `#0B2134` | hero e explicação escura |
| `--blue` | `#245678` | links, ênfases e ícones |
| `--orange` | `#F4A62A` | chamadas, progresso e pequenos acentos |
| `--paper` | `#F4F6F8` | superfícies claras |
| `--ink` | `#202A35` | texto principal |
| `--muted` | `#65717E` | texto secundário |

## Tipografia

A interface utiliza uma pilha de fontes de sistema para manter a renderização rápida e consistente sem depender de serviços externos. Títulos usam escala fluida, peso médio e espaçamento compacto. A família serifada do sistema aparece em itálico para destacar frases-chave, sem substituir a fonte de leitura.

## Espaçamento e forma

- Conteúdo centralizado em `.page-wrap`, com largura máxima de 1240px.
- Seções de desktop usam cerca de 116px de respiro vertical; em telas menores o valor cai para 78px.
- Bordas discretas e cantos pequenos mantêm o caráter editorial.
- Botões principais têm área de toque ampla e estados de foco visíveis.
- Motion é curto e respeita `prefers-reduced-motion`.

## Componentes

Padrões reutilizados: marca tipográfica TH, botões primário/acento/secundário, eyebrow, listas numeradas, linhas editoriais, callouts de informação e formulário progressivo. Ícones vêm de Lucide React; ilustrações de interface são vetoriais ou CSS nativo.
