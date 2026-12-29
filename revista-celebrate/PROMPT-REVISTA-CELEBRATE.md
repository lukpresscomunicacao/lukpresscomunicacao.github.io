# PROMPT — REVISTA DIGITAL FOLHEÁVEL
### Modelo Celebrate (soft bloom COLLECTION) · versão de 29/12/2026

Use este prompt inteiro para montar uma revista digital de moda para uma loja.
Ele descreve o que a revista Celebrate tem hoje: estrutura, páginas, estilo, botões,
editor, segmentos, abertura em vídeo, PDF, seletor de páginas e regras de WhatsApp.
Troque apenas os dados da loja (nome, fotos, textos, WhatsApp, redes, cor) e mantenha
o resto igual.

---

## 1. O QUE É

Uma revista digital folheável, feita em HTML/CSS/JS puro (sem biblioteca, sem build,
sem servidor), que abre no celular e no computador. Cada página é uma folha de
900 × 1200 px (proporção 3:4) reduzida automaticamente para caber na tela.

A revista é uma vitrine: mostra a coleção em páginas de produto com foto, nome,
descrição, peças do look, características e tamanhos, e cada página tem um botão
**Consulte pelo WhatsApp** que abre a conversa com a loja já com a mensagem escrita.
Não tem preço, não tem carrinho, não tem checkout.

Estrutura da edição Celebrate (27 páginas):
capa → carta → sumário → divisória de seção → 22 páginas de produto → contracapa.

---

## 2. ARQUIVOS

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

## 3. DADOS (`dados.js`)

```js
window.REVISTA = {
  loja: {
    nome: "Celebrate",
    logo: "",                       // caminho de imagem; vazio = só o nome em texto
    edicao: "Coleção",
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
    segmentos: ["feminina"]         // "feminina" | "masculina" | "infantil" | "acessorios"
  },
  paginas: [ /* ver tipos abaixo */ ]
};
```

### Tipos de página

**capa**
```js
{ tipo: "capa", titulo: "Cápsula Celebrate", foto: "img/capa-nova.jpg" }
```
Foto em tela cheia com véu escuro em cima e embaixo. No topo, o masthead (o logotipo
ou o título em Cormorant Garamond maiúsculo, tamanho calculado pelo comprimento do
nome, entre 46 e 120 px) e a linha de edição ("Coleção · 2026"). Na base, a chamada
em itálico (40 px) e a cidade em maiúsculas espaçadas.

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
  foto: "img/03-nancy.jpg",
  foto2: "img/03-nancy-2.jpg" }     // opcional: segunda foto ao lado da primeira
```
Foto em cima (object-fit: contain, sem cortar a peça; com `foto2`, as duas lado a lado
até 50% cada). Embaixo: kicker "Categoria · Ref.", nome 50 px, descrição, lista de
peças do look, características com bolinha champanhe, chips de tamanho e o botão de
WhatsApp. O botão leva o nome da peça e a referência na mensagem.

**contracapa**
```js
{ tipo: "contracapa", titulo: "Vamos conversar?",
  texto: "Fale com a gente pelo WhatsApp para saber mais sobre qualquer peça da cápsula Celebrate." }
```
Fundo escuro (--tinta), texto claro, centralizado: kicker champanhe, título 88 px,
texto, botão de WhatsApp em champanhe, links de Instagram/Facebook/Site/outras redes e
o pé "Celebrate · Belo Horizonte · MG".

---

## 4. SEGMENTOS

Quatro segmentos possíveis: `feminina` (Moda feminina), `masculina` (Moda masculina),
`infantil` (Moda infantil) e `acessorios` (Acessórios, calçados, bolsas e joias).

- Cada página de divisória ou produto tem um `segmento`.
- A revista mostra só as páginas dos segmentos marcados em `loja.segmentos`.
- As páginas dos outros segmentos ficam guardadas no arquivo, prontas para voltar.
- Sem nenhum segmento marcado, a revista mostra todas.
- `{segmentos}` no texto vira "moda feminina, moda infantil e acessórios";
  `{Segmentos}` vira a mesma lista com a inicial maiúscula.

---

## 5. ESTILO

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

---

## 6. NAVEGAÇÃO (index.html)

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

## 7. ABERTURA EM VÍDEO (abertura.html)

- Vídeo em tela cheia (`video/abertura.mp4`), `playsinline`, `muted`, `autoplay`.
- Botão "Ativar som" no canto superior direito; botão "Pular abertura" na base.
- Barra de progresso e tempo "0:00 / 0:43".
- Se o navegador bloquear o autoplay, aparece um botão de play no centro.
- Ao terminar (ou se o vídeo falhar), mostra "A revista está pronta / Cápsula Celebrate /
  Abrir a revista" e segue sozinho para `index.html` em 1,2 s.
- Também reserva 44 px embaixo quando está no visualizador.

---

## 8. PDF (print.html)

- Monta as mesmas páginas de `revista.js`, uma por folha.
- Cada folha sai em **210 × 280 mm**, sem margem (`@page { size: 210mm 280mm; margin: 0 }`),
  com `print-color-adjust: exact` para as cores saírem.
- Na tela, a folha é reduzida para caber na largura (`--esc`); na impressão volta a 1.
- Barra fixa no topo com o aviso e o botão "Imprimir / Salvar em PDF" (`window.print()`),
  mais o link "Voltar à revista".
- Lê o mesmo `dados.js` (e o que estiver salvo no navegador pelo editor).

---

## 9. EDITOR

Painel lateral de 430 px, escuro, que abre por `?editar=1`, por **cinco toques** na marca
da barra superior ou por **Ctrl+Shift+E**. O botão "EDITAR" **não** aparece no topo.

- **Loja**: nome, logotipo, edição, temporada, chamada, cidade, WhatsApp, mensagem,
  Instagram, Facebook, site, outras redes (Nome | link por linha) e cor dos botões.
- **Segmentos**: caixas de marcar; ao marcar/desmarcar, a revista se refaz na hora.
- **Páginas**: cada página num bloco expansível com os campos do seu tipo, e os botões
  ↑ Subir, ↓ Descer e Excluir. No fim, "+ Produto", "+ Seção" e "+ Carta".
- **Salvar neste navegador** (localStorage, chave `revista-celebrate-v1`),
  **Baixar dados.js** (exporta o arquivo com o que está na tela) e **Restaurar original**.
- Toda alteração redesenha a revista na hora.

---

## 10. REGRAS DE WHATSAPP

- Número só com dígitos, com DDI: `553132843022`.
- Link: `https://wa.me/<numero>?text=<mensagem>`; a mensagem é `loja.mensagem` e, nas
  páginas de produto, recebe o nome da peça e a referência ("Vestido Nancy (ref. 123)").
- O botão abre em nova aba (`target="_blank" rel="noopener"`).
- Aparece em: cada produto, carta, sumário e contracapa.
- O número é o da loja, não o de quem montou a revista.

---

## 11. CONTEÚDO DA EDIÇÃO CELEBRATE

- Loja: Celebrate (soft bloom COLLECTION), Belo Horizonte · MG.
- Instagram: @simonelit_loja. WhatsApp: 553132843022.
- Capa: "Cápsula Celebrate", "Coleção · 2026", chamada "Uma coleção que celebra a vida
  com brilho, leveza e encanto.", foto `img/capa-nova.jpg`.
- Carta: "Bem-vinda à Celebrate", três parágrafos, assinatura "soft bloom COLLECTION".
- Sumário.
- Seção 01 · Moda feminina: "Vestidos, macacões, conjuntos e alfaiataria para celebrar
  cada momento.", foto `img/21-isadora.jpg`.
- 22 looks: Macacão Naty, Look Blair, Vestido Nancy, Look Solare, Look Grace,
  Vestido Malibu, Look Ohanna, Look Dominique, Bata Dominique, Look Halley,
  Vestido Audrey, Vestido Eden, Look Agatha, Look Bony, Vestido Alba, Look Ramona,
  Look Mônaco, Look Helô, Look Eloise, Look Clarice, Vestido Tassel Isadora,
  Vestido Valentina. Cada um com duas fotos (`img/NN-nome.jpg` e `img/NN-nome-2.jpg`).
- Contracapa: "Vamos conversar?".

---

## 12. CHECKLIST DE ENTREGA

1. Abrir no celular (390 px) e no computador: capa, carta, sumário, divisória, produto
   e contracapa sem corte, sem sobreposição e sem texto vazando.
2. Virar todas as páginas para frente e para trás: nenhuma página em branco.
3. Conferir o rodapé (setas, contador, progresso) inteiro acima da barra do visualizador.
4. Testar o sumário clicável, o teclado, o arrastar e o botão "Abrir PDF".
5. Testar o botão de WhatsApp em um produto: abre a conversa com a mensagem certa.
6. Testar a abertura: vídeo toca mudo, "Ativar som" funciona, "Pular abertura" leva à
   revista e o fim redireciona sozinho.
7. Testar o PDF: cada página em 210 × 280 mm, sem margem, cores preservadas.
8. Testar o editor: abrir por `?editar=1`, mudar um texto, salvar, exportar `dados.js`.
9. Conferir que não há preço, carrinho nem tamanho obrigatório.
10. Publicar em pasta própria no GitHub da lukpresscomunicacao
    (`https://lukpresscomunicacao.github.io/<pasta>/`), com a revista privada quando
    for de cliente.
