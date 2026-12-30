/* ============================================================
   REVISTA DIGITAL — ARQUIVO DE DADOS
   ------------------------------------------------------------
   Edição: Bella Rocca · Liquidação de Verão 2026
   Tudo o que aparece na revista está aqui.
   Troque os textos, as fotos, os links e o WhatsApp neste arquivo
   (ou abra o editor com ?editar=1 e exporte os dados).
   ============================================================ */

window.REVISTA = {
  loja: {
    nome: "Bella Rocca",
    tipo: "campanha",               /* "colecao" | "campanha" */
    logo: "",                       /* vazio = só o nome em texto */
    edicao: "Liquidação de Verão",
    temporada: "2026",
    chamada: "Vestidos, batas, saias e bonés com preço de liquidação. Enquanto durar o estoque.",
    cidade: "Savassi · Belo Horizonte · MG",
    whatsapp: "553171623626",       /* DDI + DDD + número, só dígitos */
    mensagem: "Olá! Vi a revista Bella Rocca e quero saber mais sobre",
    instagram: "https://instagram.com/bella_rocca",
    facebook: "",
    site: "",
    outrasRedes: [],
    corDestaque: "#9C4A2E",         /* cor dos botões e dos destaques */

    /* Segmentos que a loja trabalha. A revista mostra só as seções
       marcadas aqui. Use: "feminina", "masculina", "infantil", "acessorios". */
    segmentos: ["feminina", "acessorios"],

    campanha: {
      selo: "LIQUIDAÇÃO DE VERÃO",
      validade: "enquanto durar o estoque",
      condicoes: "Peças limitadas. Preços válidos para a campanha."
    }
  },

  paginas: [
    { tipo: "capa", titulo: "Bella Rocca", foto: "img/capa.jpg" },

    {
      tipo: "carta",
      titulo: "Liquidação de verão na Bella Rocca",
      texto: "O verão chegou e a Bella Rocca abriu a liquidação: vestidos, batas, saias e bonés com preço especial, enquanto durar o estoque.\n\nSão peças leves e cheias de cor, escolhidas uma a uma para a praia, as férias e os dias quentes na Savassi.\n\nCada página traz o preço ou o botão para consultar pelo WhatsApp. Fale com a gente e reserve a sua peça.",
      assinatura: "Bella Rocca · Savassi"
    },

    { tipo: "sumario", titulo: "Liquidação de Verão" },

    {
      tipo: "divisoria",
      segmento: "feminina",
      numero: "01",
      titulo: "Liquidação de Verão",
      chamada: "Vestidos, batas e saias com preço de liquidação, enquanto durar o estoque.",
      foto: "img/13-vitrine.jpg"
    },

    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Paty",
      descricao: "Vestido longo em tom chocolate, com alça no pescoço, decote frente única e caimento fluido.",
      caracteristicas: ["Comprimento longo", "Alça no pescoço", "Decote frente única", "Caimento fluido"],
      tamanhos: [],
      preco: "R$ 289,90",
      precoAntigo: "",
      desconto: "",
      foto: "img/01-vestido-paty.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Saia",
      nome: "Saia Liberty",
      descricao: "Saia midi com cós elástico, em várias estampas: floral, poá, folhagem e lisas.",
      caracteristicas: ["Comprimento midi", "Cós elástico", "Várias estampas"],
      tamanhos: [],
      preco: "R$ 179,90",
      precoAntigo: "",
      desconto: "",
      foto: "img/02-saia-liberty.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Crochê Franjas",
      descricao: "Vestido longo em crochê, alça no pescoço e barra de franjas.",
      caracteristicas: ["Crochê", "Alça no pescoço", "Franjas na barra"],
      tamanhos: [],
      preco: "",
      foto: "img/03-vestido-croche-franjas.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Crochê Gola Alta",
      descricao: "Vestido longo em crochê com gola alta, faixa na cintura e barra vazada.",
      caracteristicas: ["Crochê", "Gola alta", "Faixa na cintura"],
      tamanhos: [],
      preco: "",
      foto: "img/04-vestido-croche-gola.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Bordado Branco",
      descricao: "Vestido longo branco com alças finas, decote V e bordado inglês em toda a peça.",
      caracteristicas: ["Comprimento longo", "Alças finas", "Bordado inglês"],
      tamanhos: [],
      preco: "",
      foto: "img/05-vestido-bordado.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Crochê Poá",
      descricao: "Vestido midi com parte de cima em crochê e saia em poá, com barra em camadas.",
      caracteristicas: ["Crochê na parte de cima", "Saia em poá", "Barra em camadas"],
      tamanhos: [],
      preco: "",
      foto: "img/06-vestido-croche-poa.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Bata",
      nome: "Bata Floral Caramelo",
      descricao: "Bata de manga 3/4 com estampa floral em caramelo e barra arredondada.",
      caracteristicas: ["Manga 3/4", "Estampa floral", "Barra arredondada"],
      tamanhos: [],
      preco: "",
      foto: "img/07-bata-floral.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Bata",
      nome: "Bata Azulejo",
      descricao: "Bata de manga 3/4 com estampa de casinhas e azulejos em azul e laranja.",
      caracteristicas: ["Manga 3/4", "Estampa exclusiva", "Barra arredondada"],
      tamanhos: [],
      preco: "",
      foto: "img/08-bata-azulejo.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Bata",
      nome: "Bata Arara",
      descricao: "Bata de manga 3/4 com estampa de arara, flores e abacaxi em fundo branco.",
      caracteristicas: ["Manga 3/4", "Estampa exclusiva", "Barra arredondada"],
      tamanhos: [],
      preco: "",
      foto: "img/09-bata-arara.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Bata",
      nome: "Bata Abacaxi",
      descricao: "Bata de manga 3/4 com estampa de abacaxis e flores em fundo claro.",
      caracteristicas: ["Manga 3/4", "Estampa exclusiva", "Barra arredondada"],
      tamanhos: [],
      preco: "",
      foto: "img/10-bata-abacaxi.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Bata",
      nome: "Bata Arara Azul",
      descricao: "Bata de manga 3/4 com estampa de arara e flores em fundo azul.",
      caracteristicas: ["Manga 3/4", "Estampa exclusiva", "Barra arredondada"],
      tamanhos: [],
      preco: "",
      foto: "img/11-bata-arara-azul.jpg"
    },

    {
      tipo: "divisoria",
      segmento: "acessorios",
      numero: "02",
      titulo: "Acessórios",
      chamada: "Bonés Bella Rocca em várias cores e frases.",
      foto: "img/12-bones-2.jpg"
    },

    {
      tipo: "produto",
      segmento: "acessorios",
      categoria: "Boné",
      nome: "Bonés Bella Rocca",
      descricao: "Bonés em sarja com bordado frontal, em várias cores e frases.",
      caracteristicas: ["Sarja", "Bordado frontal", "Várias cores"],
      tamanhos: [],
      preco: "R$ 119,90",
      precoAntigo: "",
      desconto: "",
      foto: "img/12-bones.jpg",
      foto2: "img/12-bones-2.jpg"
    },

    {
      tipo: "contracapa",
      titulo: "Vamos conversar?",
      texto: "Fale com a gente pelo WhatsApp para saber o preço e reservar qualquer peça da liquidação."
    }
  ]
};
