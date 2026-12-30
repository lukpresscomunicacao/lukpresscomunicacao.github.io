# PROMPT PADRÃO — REVISTA DIGITAL FOLHEÁVEL
### Modelo Lukpress · versão 2 · 30/12/2026

Use este prompt inteiro para montar uma revista digital de moda para uma loja.
Ele é o padrão de todas as revistas: estrutura, páginas, estilo, botões, editor,
segmentos, abertura em vídeo, PDF, seletor de páginas, regras de WhatsApp e as
regras de comando, tipo de revista e origem das fotos.
Troque apenas os dados da loja (nome, fotos, textos, WhatsApp, redes, cor) e
mantenha o resto igual.

---

## 1. O QUE É

Uma revista digital folheável, feita em HTML/CSS/JS puro (sem biblioteca, sem build,
sem servidor), que abre no celular e no computador. Cada página é uma folha de
900 × 1200 px (proporção 3:4) reduzida automaticamente para caber na tela.

A revista é uma vitrine: mostra a coleção (ou a campanha) em páginas de produto com
foto, nome, descrição, peças do look, características e tamanhos, e cada página tem
um botão **Consulte pelo WhatsApp** que abre a conversa com a loja já com a mensagem
escrita. Não tem carrinho e não tem checkout.

Estrutura da edição (exemplo Celebrate, 27 páginas):
capa → carta → sumário → divisória de seção → páginas de produto → contracapa.

---

## 2. COMANDOS DE DISPARO

A revista começa por um comando, escrito pelo cliente na mensagem:

- **Revista PDF** — quando houver PDF e/ou site da loja. As fotos e os dados vêm do
  PDF do catálogo/coleção e/ou do site.
- **Revista Instagram** — quando a revista for montada a partir do perfil do Instagram
  da loja. O **@** do perfil vem junto na mensagem (ex.: "Revista Instagram @loja").
  Serve para lojas sem site.

Junto com o comando vem o **tipo da revista**:

- **COLEÇÃO** — lançamento, cápsula, coleção da estação. Sem preço.
- **Campanha Publicitária** — Liquidação, Promoção, Black Friday, Natal, Dia das Mães
  etc. Com preço e chamada em destaque.

Regras do comando:

1. Se o **tipo** não vier na mensagem, **perguntar antes de começar**: "É COLEÇÃO ou
   Campanha Publicitária (Liquidação, Promoção...)?".
2. Se o comando for **Revista Instagram** e o **@** não vier, pedir o @ do perfil.
3. Se o comando for **Revista PDF** e não houver PDF nem site, pedir o arquivo ou o
   endereço do site.
4. O **nome da revista é sempre o nome da loja**. Não inventar nome de edição: o
   masthead da capa, o título da barra, o título do PDF e o nome da pasta levam o nome
   da loja (ex.: loja "Celebrate" → revista "Celebrate"). O subtítulo pode dizer o
   tipo ("Coleção · 2026", "Liquidação · 2026").

---

## 3. ORIGEM DAS FOTOS E DOS DADOS

### Revista PDF (PDF e/ou site)
- Ler o PDF do catálogo/coleção e/ou o site da loja.
- Extrair nome, categoria, descrição, peças do look, características, tamanhos e fotos.
- PDF escaneado sem texto legível é lido pelas páginas (imagem).
- Conferir a lista de peças e fotos com o cliente antes de publicar.

### Revista Instagram (perfil da loja, sem site)
- Puxar as fotos dos **posts** do perfil @ informado.
- Montar a **seleção** (lista de peças com a foto e o link do post) e **mostrar ao
  cliente antes de publicar**; só publicar depois do "ok".
- Peça sem nome no post recebe nome provisório e é confirmada na seleção.
- O link de cada peça leva ao post ou ao perfil; o botão de WhatsApp leva à loja.

---

## 4. ARQUIVOS

```
revista/
  index.html      a revista folheável (barra, palco, rodapé, editor)
  revista.css     estilo das páginas (900 × 1200)
  revista.js      montagem das páginas a partir dos dados
  dados.js        TODO o conteúdo: loja + páginas (window.REVISTA)
  print.html      versão para PDF (210 × 280 mm por página)
  abertura.html   abertura em vídeo que leva à revista
  fonts/          Cormorant Garamond e Instrument Sans (woff2, SIL OFL) + fonts.css
  img/            fotos da coleção (capa, produtos, seções)
  video/          abertura.mp4 (reel da coleção)
```

Regras:
- Nada de CDN, nada de biblioteca externa. Fontes e imagens são locais.
- `dados.js` é o único arquivo que muda de loja para loja.
- `revista.js` e `revista.css` são o motor: não mudam.

---

## 5. DADOS (`dados.js`)

```js
window.REVISTA = {
  loja: {
    nome: "Celebrate",              // nome da loja = nome da revista
    tipo: "colecao",                // "colecao" | "campanha"
    logo: "",                       // caminho de imagem; vazio = só o nome em texto
    edicao: "Coleção",              // "Coleção" | "Liquidação" | "Promoção" ...
    temporada: "2026",
    chamada: "Uma coleção que celebra a vida com brilho, leveza e encanto.",
    cidade: "Belo Horizonte · MG",
    whatsapp: "553132843022",       // DDI + DDD + número, só dígitos
    mensagem: "Olá! Vi a revista Celebrate e quero saber mais sobre",
    instagram: "https://instagram.com/simonelit_loja",
    facebook: "",
    site: "",
    outrasRedes: [],                // [{ nome: "TikTok", url: "https://..." }]
    corDestaque: "#9C7A3C",         // cor dos botões e dos destaques
    segmentos: ["feminina"],        // "feminina" | "masculina" | "infantil" | "acessorios"
    campanha: {                     // só quando tipo = "campanha"
      selo: "ATÉ 50% OFF",
      validade: "válida até 31/12 ou enquanto durar o estoque",
      condicoes: "Peças limitadas. Preços válidos para a campanha."
    }
  },
  paginas: [ /* ver tipos abaixo */ ]
};
```

### Tipos de página

**capa**
```js
{ tipo: "capa", titulo: "Celebrate", foto: "img/capa-nova.jpg" }
```
Foto em tela cheia com véu escuro em cima e embaixo. No topo, o masthead (o logotipo
ou o título em Cormorant Garamond maiúsculo, tamanho calculado pelo comprimento do
nome, entre 46 e 120 px) e a linha de edição ("Coleção · 2026"). Na base, a chamada
em itálico (40 px) e a cidade em maiúsculas espaçadas.

Na **campanha**, a capa ganha o selo em destaque (ex.: "ATÉ 50% OFF") e a chamada
com o preço/oferta em primeiro plano.

**carta**
```js
{ tipo: "carta", titulo: "Bem-vinda à Celebrate",
  texto: "Parágrafo 1.\n\nParágrafo 2.\n\nParágrafo 3.",
  assinatura: "soft bloom COLLECTION" }
```
Kicker "Carta", título 76 px, parágrafos separados por linha em branco, assinatura em
itálico no pé e o botão de WhatsApp no rodapé. Aceita `{segmentos}` e `{Segmentos}`
no texto (viram a lista dos segmentos marcados).

**sumario**
```js
{ tipo: "sumario" }
```
Montado sozinho: percorre as páginas e lista cada divisória (número, título, página)
com os nomes dos produtos daquela seção embaixo; a contracapa entra como último item.
Cada linha é clicável e leva à página. Traz a nota "Cada peça tem o botão Consulte pelo
WhatsApp" e o botão de WhatsApp no rodapé.

**divisoria** (abertura de seção)
```js
{ tipo: "divisoria", segmento: "feminina", numero: "01", titulo: "Moda feminina",
  chamada: "Vestidos, macacões, conjuntos e alfaiataria para celebrar cada momento.",
  foto: "img/21-isadora.jpg" }
```
Foto em tela cheia (enquadramento 50% 22%), véu escuro, número pequeno, título 104 px,
chamada 20 px e rodapé claro.

**produto**
```js
{ tipo: "produto", segmento: "feminina", categoria: "Vestido", nome: "Vestido Nancy",
  ref: "",                          // opcional: aparece como "Ref. 123"
  descricao: "Comprimento longuete em chiffon estampado com fio lurex, forrado.",
  pecas: [                          // opcional: look com várias peças
    { nome: "Regata Blair", descricao: "Base em tule com micro paetê, forrado em crepe." },
    { nome: "Calça Blair", descricao: "Pantalona em crepe tecnológico forrada." }
  ],
  caracteristicas: ["Comprimento longuete", "Chiffon estampado com fio lurex", "Forrado"],
  tamanhos: [],                     // opcional: ["P","M","G"] vira chips
  preco: "",                        // só na campanha: "R$ 189,90"
  precoAntigo: "",                  // só na campanha: "R$ 259,90" (riscado)
  desconto: "",                     // só na campanha: "-27%"
  foto: "img/03-nancy.jpg",
  foto2: "img/03-nancy-2.jpg" }     // opcional: segunda foto ao lado da primeira
```
Foto em cima (object-fit: contain, sem cortar a peça; com `foto2`, as duas lado a lado
até 50% cada). Embaixo: kicker "Categoria · Ref.", nome 50 px, descrição, lista de
peças do look, características com bolinha champanhe, chips de tamanho e o botão de
WhatsApp. O botão leva o nome da peça e a referência na mensagem.

Na **campanha**, entre o nome e a descrição entra o bloco de preço: preço atual em
destaque (Cormorant, 44 px, cor `--destaque`), preço antigo riscado ao lado e o selo
de desconto. A mensagem do WhatsApp leva também o preço.

**contracapa**
```js
{ tipo: "contracapa", titulo: "Vamos conversar?",
  texto: "Fale com a gente pelo WhatsApp para saber mais sobre qualquer peça da cápsula Celebrate." }
```
Fundo escuro (--tinta), texto claro, centralizado: kicker champanhe, título 88 px,
texto, botão de WhatsApp em champanhe, links de Instagram/Facebook/Site/outras redes e
o pé "Celebrate · Belo Horizonte · MG".

---

## 6. SEGMENTOS

Quatro segmentos possíveis: `feminina` (Moda feminina), `masculina` (Moda masculina),
`infantil` (Moda infantil) e `acessorios` (Acessórios, calçados, bolsas e joias).

- Cada página de divisória ou produto tem um `segmento`.
- A revista mostra só as páginas dos segmentos marcados em `loja.segmentos`.
- As páginas dos outros segmentos ficam guardadas no arquivo, prontas para voltar.
- Sem nenhum segmento marcado, a revista mostra todas.
- `{segmentos}` no texto vira "moda feminina, moda infantil e acessórios";
  `{Segmentos}` vira a mesma lista com a inicial maiúscula.

---

## 7. ESTILO

### Cores
```
--papel      #F6F1E9   fundo das páginas claras
--papel-2    #EDE4D6
--tinta      #1B1612   texto e fundo da contracapa
--tinta-2    #5E5248   texto secundário
--nude       #DCC3AC
--champanhe  #C2A05A   detalhes, progresso, botão do PDF
--destaque   #8C3B2E   cor dos botões de WhatsApp (vem de loja.corDestaque)
--linha      rgba(27,22,18,.16)
--claro      #F6F1E9
```
Fundo do aplicativo (fora da página): `radial-gradient(120% 90% at 50% 0%, #2b2521 0%, #141210 62%)`.

### Tipografia
- Títulos, masthead, nomes de produto, assinatura: **Cormorant Garamond** (500/600,
  itálico 500).
- Texto corrido, botões, rótulos: **Instrument Sans** (400–600).
- Rótulos em maiúsculas com letter-spacing largo (.16em a .36em).
- Corpo da página: 19 px, entrelinha 1.5.

### Medidas
- Página: 900 × 1200 px. Margem lateral das páginas claras: 64 px (carta e sumário: 80 px).
- Rodapé de página (`.pe`): nome da loja à esquerda, número da página à direita,
  12 px, maiúsculas, letter-spacing .22em; versão clara nas páginas escuras.
- Botão de WhatsApp: largura total, fundo `--destaque`, texto branco 16 px/600,
  maiúsculas, letter-spacing .18em, ícone SVG do WhatsApp, raio 2 px.
  Na contracapa: fundo champanhe, texto escuro, largura máxima 520 px.

### Logotipo na capa
- O logo entra em `loja.logo` e é exibido no masthead com `mix-blend-mode: screen`
  (fundo preto do arquivo some sobre a foto).
- O círculo fino que vem na imagem original é mascarado e substituído por um anel
  desenhado em CSS (`.capa .masthead.com-logo::after`), contínuo e mais grosso
  (2,5 px, 83,5% da largura do logo), para não falhar ao reduzir no celular.

---

## 8. NAVEGAÇÃO (index.html)

- **Barra superior**: marca (nome da loja + "Revista digital") e dois botões:
  "Sumário" (volta ao sumário) e "Abrir PDF" (dourado, abre `print.html` em nova aba).
- **Palco**: a página atual, centralizada, escalada por `transform: scale()` para caber
  na largura e na altura disponíveis.
- **Rodapé**: seta anterior, contador "01 / 27", barra de progresso fina em champanhe,
  seta próxima. As setas desabilitam no começo e no fim.
- **Teclado**: ← → PageUp PageDown Espaço Home End.
- **Toque**: arrastar o dedo na horizontal (mais de 55 px) vira a página.
- **Sumário**: as linhas têm `data-ir` e levam direto à página.
- **Virada**: transição 2D de 0,32 s (a página nova entra deslizando 4% e aparecendo;
  a anterior some). Só a página atual fica visível; as outras ficam com
  `visibility: hidden`. **Nunca usar virada 3D** (`rotateY`, `preserve-3d`,
  `backface-visibility`): no Chrome do Android a folha não repinta e volta em branco.
- **Dentro do visualizador** (quando a página roda em iframe, `window.self !== window.top`):
  adicionar a classe `visualizador` no `<html>` e reservar 44 px embaixo no `.app`
  (`html.visualizador .app { padding-bottom: 44px }`), porque a barra amarela
  "Criado com Jota.ai" (36 px) fica sobreposta no rodapé.

---

## 9. ABERTURA EM VÍDEO (abertura.html)

- Vídeo em tela cheia (`video/abertura.mp4`), `playsinline`, `muted`, `autoplay`.
- Botão "Ativar som" no canto superior direito; botão "Pular abertura" na base.
- Barra de progresso e tempo "0:00 / 0:43".
- Se o navegador bloquear o autoplay, aparece um botão de play no centro.
- Ao terminar (ou se o vídeo falhar), mostra "A revista está pronta / <nome da loja> /
  Abrir a revista" e segue sozinho para `index.html` em 1,2 s.
- Também reserva 44 px embaixo quando está no visualizador.

---

## 10. PDF (print.html)

- Monta as mesmas páginas de `revista.js`, uma por folha.
- Cada folha sai em **210 × 280 mm**, sem margem (`@page { size: 210mm 280mm; margin: 0 }`),
  com `print-color-adjust: exact` para as cores saírem.
- Na tela, a folha é reduzida para caber na largura (`--esc`); na impressão volta a 1.
- Barra fixa no topo com o aviso e o botão "Imprimir / Salvar em PDF" (`window.print()`),
  mais o link "Voltar à revista".
- Lê o mesmo `dados.js` (e o que estiver salvo no navegador pelo editor).

---

## 11. EDITOR

Painel lateral de 430 px, escuro, que abre por `?editar=1`, por **cinco toques** na marca
da barra superior ou por **Ctrl+Shift+E**. O botão "EDITAR" **não** aparece no topo.

- **Loja**: nome, logotipo, edição, temporada, chamada, cidade, WhatsApp, mensagem,
  Instagram, Facebook, site, outras redes (Nome | link por linha) e cor dos botões.
- **Segmentos**: caixas de marcar; ao marcar/desmarcar, a revista se refaz na hora.
- **Páginas**: cada página num bloco expansível com os campos do seu tipo, e os botões
  ↑ Subir, ↓ Descer e Excluir. No fim, "+ Produto", "+ Seção" e "+ Carta".
- **Salvar neste navegador** (localStorage, chave `revista-<loja>-v1`),
  **Baixar dados.js** (exporta o arquivo com o que está na tela) e **Restaurar original**.
- Toda alteração redesenha a revista na hora.

---

## 12. REGRAS DE WHATSAPP

- Número só com dígitos, com DDI: `553132843022`.
- Link: `https://wa.me/<numero>?text=<mensagem>`; a mensagem é `loja.mensagem` e, nas
  páginas de produto, recebe o nome da peça e a referência ("Vestido Nancy (ref. 123)").
  Na campanha, recebe também o preço.
- O botão abre em nova aba (`target="_blank" rel="noopener"`).
- Aparece em: cada produto, carta, sumário e contracapa.
- O número é o da loja, não o de quem montou a revista.

---

## 13. COLEÇÃO x CAMPANHA PUBLICITÁRIA

| | COLEÇÃO | CAMPANHA PUBLICITÁRIA |
|---|---|---|
| Preço | não aparece | aparece em destaque |
| Capa | chamada poética | selo e chamada com a oferta |
| Produto | nome, descrição, peças, tamanhos | idem + preço, preço antigo riscado, % |
| Carta | boas-vindas à coleção | texto da campanha com prazo |
| Contracapa | convite ao WhatsApp | convite com prazo e condições |
| Formato | folheável, igual | folheável, igual |

Regras da campanha:
- O tom é de oferta: capa e textos com **preço/chamada em destaque** (ex.: "LIQUIDAÇÃO
  ATÉ 50%", "A PARTIR DE R$ 99,90").
- Preço atual em destaque, preço antigo riscado e selo de desconto quando houver.
- Validade e condições (ex.: "enquanto durar o estoque") na carta e na contracapa.
- Peça sem preço na campanha aparece com "Consulte o preço" e o botão de WhatsApp.
- Mantém o formato folheável, a abertura em vídeo, o PDF e o editor.

Regras da coleção:
- **Sem preço, sem carrinho, sem checkout, sem tamanho obrigatório.**
- Tamanhos só quando o cliente informar.

---

## 14. CHECKLIST DE ENTREGA

1. Comando e tipo conferidos: "Revista PDF" ou "Revista Instagram"; COLEÇÃO ou
   Campanha Publicitária; nome da revista = nome da loja.
2. Revista Instagram: seleção de fotos dos posts mostrada e aprovada antes de publicar.
3. Revista PDF: peças e fotos conferidas com o cliente antes de publicar.
4. Abrir no celular (390 px) e no computador: capa, carta, sumário, divisória, produto
   e contracapa sem corte, sem sobreposição e sem texto vazando.
5. Virar todas as páginas para frente e para trás: nenhuma página em branco.
6. Conferir o rodapé (setas, contador, progresso) inteiro acima da barra do visualizador.
7. Testar o sumário clicável, o teclado, o arrastar e o botão "Abrir PDF".
8. Testar o botão de WhatsApp em um produto: abre a conversa com a mensagem certa e o
   número da loja.
9. Testar a abertura: vídeo toca mudo, "Ativar som" funciona, "Pular abertura" leva à
   revista e o fim redireciona sozinho.
10. Testar o PDF: cada página em 210 × 280 mm, sem margem, cores preservadas.
11. Testar o editor: abrir por `?editar=1`, mudar um texto, salvar, exportar `dados.js`.
12. Conferir que a coleção não tem preço, carrinho nem tamanho obrigatório; e que a
    campanha mostra preço, preço antigo e selo.
13. Publicar em pasta própria no GitHub da lukpresscomunicacao
    (`https://lukpresscomunicacao.github.io/<pasta>/`), com a revista privada quando
    for de cliente.
