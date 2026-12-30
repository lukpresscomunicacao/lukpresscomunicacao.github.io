/* ============================================================
   REVISTA DIGITAL — ARQUIVO DE DADOS
   ------------------------------------------------------------
   Edição: Espaço LZ · Lançamentos Verão
   Tudo o que aparece na revista está aqui.
   Troque os textos, as fotos, os links e o WhatsApp neste arquivo
   (ou abra o editor com ?editar=1 e exporte os dados).
   ============================================================ */

window.REVISTA = {
  loja: {
    nome: "Espaço LZ",
    tipo: "campanha",               /* "colecao" | "campanha" */
    logo: "",                       /* vazio = só o nome em texto */
    edicao: "Lançamentos",
    temporada: "Verão",
    chamada: "Novidades de verão chegando às lojas da Savassi e do Castelo. Preços em destaque, enquanto durar o estoque.",
    cidade: "Savassi e Castelo · Belo Horizonte · MG",
    whatsapp: "5531973430367",      /* DDI + DDD + número, só dígitos */
    mensagem: "Olá! Vi a revista Espaço LZ e quero saber mais sobre",
    instagram: "https://instagram.com/espacolz",
    facebook: "",
    site: "https://espacolz.com.br",
    outrasRedes: [{ nome: "Linktree", url: "https://linktr.ee/espaco.lz" }],
    corDestaque: "#B0522E",         /* cor dos botões e dos destaques */

    /* Segmentos que a loja trabalha. A revista mostra só as seções
       marcadas aqui. Use: "feminina", "masculina", "infantil", "acessorios". */
    segmentos: ["feminina", "acessorios"],

    campanha: {
      selo: "LANÇAMENTOS",
      validade: "enquanto durar o estoque",
      condicoes: "Peças limitadas. Preços válidos para a campanha."
    }
  },

  paginas: [
    { tipo: "capa", titulo: "Espaço LZ", foto: "capa.jpg" },

    {
      tipo: "carta",
      titulo: "Chegaram os lançamentos do verão",
      texto: "O verão chegou e com ele os lançamentos do Espaço LZ: vestidos, conjuntos, macacões e calçados escolhidos peça a peça para os dias quentes, as festas e as viagens.\n\nSão peças leves, cheias de cor e de caimento, que chegaram agora nas lojas da Savassi e do Castelo.\n\nCada página traz o preço ou o botão para consultar pelo WhatsApp. Fale com a gente e reserve a sua peça.",
      assinatura: "Espaço LZ · Savassi e Castelo"
    },

    { tipo: "sumario", titulo: "Lançamentos de Verão" },

    {
      tipo: "divisoria",
      segmento: "feminina",
      numero: "01",
      titulo: "Lançamentos",
      chamada: "Vestidos, conjuntos e macacões que acabaram de chegar, enquanto durar o estoque.",
      foto: "div-feminina.jpg"
    },

    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Crochê Gola Alta",
      descricao: "Vestido longo em crochê bege, com gola alta, decote nas costas e fenda lateral.",
      caracteristicas: ["Crochê", "Gola alta", "Decote nas costas", "Fenda lateral"],
      tamanhos: [],
      preco: "",
      foto: "01-vestido-croche-gola.jpg",
      foto2: "01b-vestido-croche-gola.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Vermelho Halter",
      descricao: "Vestido longo vermelho com alça no pescoço, argola no decote e caimento fluido.",
      caracteristicas: ["Comprimento longo", "Alça no pescoço", "Argola no decote"],
      tamanhos: [],
      preco: "",
      foto: "02-vestido-vermelho-halter.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Longo Creme",
      descricao: "Vestido longo creme com decote V profundo, nó na cintura e fenda frontal.",
      caracteristicas: ["Comprimento longo", "Decote V", "Nó na cintura", "Fenda frontal"],
      tamanhos: [],
      preco: "",
      foto: "03-vestido-longo-creme.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Longo Bordado Branco",
      descricao: "Vestido longo branco tomara que caia, com bordado prateado no busto e na barra e recorte lateral.",
      caracteristicas: ["Tomara que caia", "Bordado prateado", "Recorte lateral"],
      tamanhos: [],
      preco: "",
      foto: "04-vestido-bordado-branco.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Curto Laço Pérolas",
      descricao: "Vestido curto branco com alça no pescoço, decote V, laço na cintura e detalhe de pérolas.",
      caracteristicas: ["Comprimento curto", "Alça no pescoço", "Laço na cintura", "Detalhe de pérolas"],
      tamanhos: [],
      preco: "",
      foto: "05-vestido-curto-laco.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Curto Crochê Caramelo",
      descricao: "Vestido curto em crochê caramelo, com alça fina e decote arredondado.",
      caracteristicas: ["Crochê", "Alça fina", "Comprimento curto"],
      tamanhos: [],
      preco: "",
      foto: "06-vestido-croche-caramelo.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Conjunto",
      nome: "Conjunto Renda Branca",
      descricao: "Conjunto branco em renda: top cropped de alça larga e short com barra de renda.",
      caracteristicas: ["Renda", "Top cropped", "Short"],
      tamanhos: [],
      preco: "",
      foto: "07-conjunto-renda-branca.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Midi Mostarda",
      descricao: "Vestido midi mostarda com alça no pescoço, franzido lateral e barra assimétrica.",
      caracteristicas: ["Comprimento midi", "Alça no pescoço", "Franzido lateral", "Barra assimétrica"],
      tamanhos: [],
      preco: "",
      foto: "08-vestido-midi-mostarda.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Conjunto",
      nome: "Conjunto Crochê Caramelo",
      descricao: "Conjunto em crochê caramelo: blusa de gola alta com decote nas costas e calça pantalona.",
      caracteristicas: ["Crochê", "Gola alta", "Calça pantalona"],
      tamanhos: [],
      preco: "",
      foto: "09-conjunto-croche-caramelo.jpg",
      foto2: "09b-conjunto-croche-caramelo.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Conjunto",
      nome: "Conjunto Azul Tomara que Caia",
      descricao: "Conjunto azul com blusa tomara que caia de babado e calça pantalona com amarração na cintura.",
      caracteristicas: ["Tomara que caia", "Babado", "Calça pantalona"],
      tamanhos: [],
      preco: "",
      foto: "10-conjunto-azul.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Conjunto",
      nome: "Conjunto Preto Tomara que Caia",
      descricao: "Conjunto preto com blusa tomara que caia de babado e calça pantalona com amarração.",
      caracteristicas: ["Tomara que caia", "Babado", "Calça pantalona"],
      tamanhos: [],
      preco: "",
      foto: "11-conjunto-preto.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Conjunto",
      nome: "Conjunto Alfaiataria Listrada",
      descricao: "Conjunto de alfaiataria listrada em preto e branco: blazer e short, com camisa branca.",
      caracteristicas: ["Alfaiataria", "Listra fina", "Blazer e short"],
      tamanhos: [],
      preco: "",
      foto: "12-conjunto-alfaiataria.jpg",
      foto2: "12b-conjunto-alfaiataria.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Conjunto",
      nome: "Conjunto Branco Frente Única",
      descricao: "Conjunto branco com top frente única de fivela, calça pantalona e camisa leve por cima.",
      caracteristicas: ["Frente única", "Calça pantalona", "Camisa leve"],
      tamanhos: [],
      preco: "",
      foto: "13-conjunto-branco.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Conjunto",
      nome: "Conjunto Crema Regata e Calça",
      descricao: "Conjunto crema com regata cropped de alça larga e calça de alfaiataria reta.",
      caracteristicas: ["Regata cropped", "Calça de alfaiataria", "Alça larga"],
      tamanhos: [],
      preco: "",
      foto: "14-conjunto-crema.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Macacão",
      nome: "Macacão Mostarda",
      descricao: "Macacão mostarda tomara que caia, com busto franzido, faixa na cintura e calça pantalona.",
      caracteristicas: ["Tomara que caia", "Busto franzido", "Calça pantalona"],
      tamanhos: [],
      preco: "",
      foto: "15-macacao-mostarda.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Laranja Estampado",
      descricao: "Vestido laranja com estampa rosa, alça fina e faixa na cintura.",
      caracteristicas: ["Estampa exclusiva", "Alça fina", "Faixa na cintura"],
      tamanhos: [],
      preco: "",
      foto: "16-vestido-laranja.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Turquesa",
      descricao: "Três produções de verão montadas nas araras da loja.",
      pecas: [
        { nome: "Blusa de renda turquesa", descricao: "com calça jeans" },
        { nome: "Vestido longo poá azul", descricao: "com lenço amarelo na cintura" },
        { nome: "Top amarelo poá", descricao: "com short jeans e cinto de contas" }
      ],
      caracteristicas: ["Renda", "Poá", "Jeans"],
      tamanhos: [],
      preco: "",
      foto: "17-look-turquesa.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Top",
      nome: "Top Amarelo Poá",
      descricao: "Top amarelo de poá com amarração cruzada no pescoço, usado com short jeans e cinto de contas.",
      caracteristicas: ["Poá", "Amarração cruzada", "Frente única"],
      tamanhos: [],
      preco: "",
      foto: "18-top-amarelo-poa.jpg"
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Conjunto",
      nome: "Blusa Vermelha Laço e Saia Estampada",
      descricao: "Blusa vermelha de manga longa com laço na frente, usada com saia longa estampada.",
      caracteristicas: ["Manga longa", "Laço na frente", "Saia longa estampada"],
      tamanhos: [],
      preco: "",
      foto: "19-blusa-vermelha-laco.jpg",
      foto2: "19b-blusa-vermelha-laco.jpg"
    },

    {
      tipo: "divisoria",
      segmento: "acessorios",
      numero: "02",
      titulo: "Calçados",
      chamada: "New Balance em várias cores, para completar o look.",
      foto: "div-acessorios.jpg"
    },

    {
      tipo: "produto",
      segmento: "acessorios",
      categoria: "Tênis",
      nome: "New Balance 530",
      descricao: "Tênis New Balance 530 em bege e rosa, com detalhes em couro e tela.",
      caracteristicas: ["New Balance", "Modelo 530", "Bege e rosa"],
      tamanhos: [],
      preco: "",
      foto: "20-new-balance-530.jpg",
      foto2: "20b-new-balance-530.jpg"
    },
    {
      tipo: "produto",
      segmento: "acessorios",
      categoria: "Tênis",
      nome: "New Balance 9060",
      descricao: "Tênis New Balance 9060 em bege com azul e em cinza com rosa, solado chunky.",
      caracteristicas: ["New Balance", "Modelo 9060", "Solado chunky"],
      tamanhos: [],
      preco: "",
      foto: "21-new-balance-9060.jpg",
      foto2: "21b-new-balance-9060.jpg"
    },
    {
      tipo: "produto",
      segmento: "acessorios",
      categoria: "Tênis",
      nome: "New Balance 530 Cinza",
      descricao: "Tênis New Balance 530 em cinza, com detalhes em couro e tela.",
      caracteristicas: ["New Balance", "Modelo 530", "Cinza"],
      tamanhos: [],
      preco: "",
      foto: "22-new-balance-530-cinza.jpg",
      foto2: "22b-new-balance-530-cinza.jpg"
    },

    {
      tipo: "contracapa",
      titulo: "Vamos conversar?",
      texto: "Fale com a gente pelo WhatsApp para saber o preço e reservar qualquer peça dos lançamentos."
    }
  ]
};
