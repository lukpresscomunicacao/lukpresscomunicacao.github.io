/* ============================================================
   REVISTA DIGITAL — ARQUIVO DE DADOS
   ------------------------------------------------------------
   Edição: Celebrate · Cápsula 2026 (soft bloom COLLECTION)
   Tudo o que aparece na revista está aqui.
   Troque os textos, as fotos, os links e o WhatsApp neste arquivo
   (ou use o botão "Editar" dentro da revista e exporte os dados).
   ============================================================ */

window.REVISTA = {
  loja: {
    nome: "Simonelit",
    logo: "img/logo-simonelit.jpg",  /* caminho de uma imagem, ex.: "img/logo.png" (vazio = só o nome) */
    edicao: "Coleção",
    temporada: "2026",
    chamada: "Uma coleção que celebra a vida com brilho, leveza e encanto.",
    cidade: "Belo Horizonte · MG",
    whatsapp: "553132843022",      /* DDI + DDD + número, só dígitos */
    mensagem: "Olá! Vi a revista Simonelit e quero saber mais sobre",
    instagram: "https://instagram.com/simonelit_loja",
    facebook: "",
    site: "",
    outrasRedes: [],
    corDestaque: "#9C7A3C",         /* cor dos botões e dos destaques */

    /* Segmentos que a loja trabalha. A revista mostra só as seções
       marcadas aqui. Use: "feminina", "masculina", "infantil", "acessorios". */
    segmentos: ["feminina"]
  },

  paginas: [
    { tipo: "capa", titulo: "Cápsula Celebrate", foto: "img/capa-nova.jpg" },

    {
      tipo: "carta",
      titulo: "Bem-vinda à Celebrate",
      texto: "Celebrate é uma cápsula que nasceu para celebrar a vida com brilho, leveza e encanto. Cada peça foi pensada para acompanhar os seus momentos: o jantar, a festa, o encontro, o dia que merece ser lembrado.\n\nSão 22 looks em crepe, alfaiataria, linho bordado, tule com paetê, lurex e jeans. Tecidos que abraçam o corpo e caem bem do começo ao fim da noite.\n\nGostou de alguma peça? Toque no botão e fale com a gente pelo WhatsApp. Vamos adorar te atender.",
      assinatura: "soft bloom COLLECTION"
    },

    { tipo: "sumario", titulo: "A nova coleção Celebrate" },

    {
      tipo: "divisoria",
      segmento: "feminina",
      numero: "01",
      titulo: "Novidades da Coleção",
      chamada: "Vestidos, macacões, conjuntos e alfaiataria para celebrar cada momento.",
      foto: "img/21-isadora.jpg"
    },

    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Macacão",
      nome: "Macacão Naty",
      descricao: "Em crepe com toque de seda e elastano, forrado.",
      caracteristicas: ["Crepe com toque de seda", "Com elastano", "Forrado"],
      tamanhos: [],
      foto: "img/01-naty.jpg",
      foto2: "img/01-naty-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Blair",
      pecas: [
        { nome: "Regata Blair", descricao: "Base em tule com micro paetê, forrado em crepe." },
        { nome: "Calça Blair", descricao: "Pantalona em crepe tecnológico forrada." },
      ],
      tamanhos: [],
      foto: "img/02-blair.jpg",
      foto2: "img/02-blair-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Nancy",
      descricao: "Comprimento longuete em tecido de chiffon estampado com fio lurex, forrado.",
      caracteristicas: ["Comprimento longuete", "Chiffon estampado com fio lurex", "Forrado"],
      tamanhos: [],
      foto: "img/03-nancy.jpg",
      foto2: "img/03-nancy-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Solare",
      pecas: [
        { nome: "Regata Solare", descricao: "Forrada em tafetá, tela rebordada com paetê." },
        { nome: "Short Solare", descricao: "Comprimento meio de coxa em tecido Portinari com poliamida." },
      ],
      tamanhos: [],
      foto: "img/04-solare.jpg",
      foto2: "img/04-solare-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Grace",
      pecas: [
        { nome: "Blusa Grace", descricao: "Tricot fio Rayon acetinado com micro paetê." },
        { nome: "Short Solare", descricao: "Comprimento meio de coxa em tecido Portinari com poliamida." },
      ],
      tamanhos: [],
      foto: "img/05-grace.jpg",
      foto2: "img/05-grace-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Malibu",
      descricao: "Tecido Genova, crepe de média gramatura com elastano, forrado.",
      caracteristicas: ["Tecido Genova", "Crepe de média gramatura", "Com elastano", "Forrado"],
      tamanhos: [],
      foto: "img/06-malibu.jpg",
      foto2: "img/06-malibu-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Ohanna",
      pecas: [
        { nome: "Camisa Ohanna", descricao: "Em tricoline com elastano, padronagem listrada." },
        { nome: "Short Ohanna", descricao: "Em jeans médio, comprimento meio de coxa." },
      ],
      tamanhos: [],
      foto: "img/07-ohanna.jpg",
      foto2: "img/07-ohanna-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Dominique",
      pecas: [
        { nome: "Cropped Dominique", descricao: "Tecido Sensoriale, crepe de média gramatura duplo com lastex nas costas." },
        { nome: "Saia Dominique", descricao: "Tecido Sensorialle, crepe de média gramatura, com forro." },
      ],
      tamanhos: [],
      foto: "img/08-dominique.jpg",
      foto2: "img/08-dominique-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Bata Dominique",
      pecas: [
        { nome: "Bata Dominique", descricao: "Em crepe de viscose, detalhe no decote em guipir." },
        { nome: "Saia Dominique", descricao: "Tecido Sensorialle, crepe de média gramatura, com forro." },
      ],
      tamanhos: [],
      foto: "img/09-bata-dominique.jpg",
      foto2: "img/09-bata-dominique-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Halley",
      pecas: [
        { nome: "Regata Halley", descricao: "Tecido em malha texturizada com lurex, com aviamento metalizado." },
        { nome: "Calça Halley", descricao: "Modelagem reta em malha texturizada com lurex, forrada." },
      ],
      tamanhos: [],
      foto: "img/10-halley.jpg",
      foto2: "img/10-halley-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Audrey",
      pecas: [
        { nome: "Corset Audrey", descricao: "Alfaiataria de média gramatura com elastano, todo duplo." },
        { nome: "Saia Audrey", descricao: "Modelagem sereia em alfaiataria acetinada de média gramatura." },
      ],
      tamanhos: [],
      foto: "img/11-audrey.jpg",
      foto2: "img/11-audrey-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Éden",
      pecas: [
        { nome: "Regata Éden", descricao: "Em viscose com poliamida, toda rebordada por pétalas." },
        { nome: "Calça Éden", descricao: "Modelagem reta em viscose com poliamida." },
      ],
      tamanhos: [],
      foto: "img/12-eden.jpg",
      foto2: "img/12-eden-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Ágatha",
      pecas: [
        { nome: "Regata Ágatha", descricao: "Em crepe Patu com aplicação de renda chantilly." },
        { nome: "Calça Ágatha", descricao: "Modelagem bootcut em crepe Patu." },
      ],
      tamanhos: [],
      foto: "img/13-agatha.jpg",
      foto2: "img/13-agatha-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Bony",
      pecas: [
        { nome: "Corset Bony", descricao: "Em linho todo bordado." },
        { nome: "Short Saia Bony", descricao: "Short saia em linho todo bordado, forrado." },
      ],
      tamanhos: [],
      foto: "img/14-bony.jpg",
      foto2: "img/14-bony-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Alba",
      pecas: [
        { nome: "Cropped Alba", descricao: "Alfaiataria Genova com toque aveludado." },
        { nome: "Calça Alba", descricao: "Modelagem reta em alfaiataria Genova com toque aveludado." },
      ],
      tamanhos: [],
      foto: "img/15-alba.jpg",
      foto2: "img/15-alba-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Ramona",
      pecas: [
        { nome: "Regata Ramona", descricao: "Em tecido de algodão com elastano." },
        { nome: "Calça Ramona", descricao: "Modelagem bootcut em jeans com elastano." },
      ],
      tamanhos: [],
      foto: "img/16-ramona.jpg",
      foto2: "img/16-ramona-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Mônaco",
      pecas: [
        { nome: "Camisa Mônaco", descricao: "Em viscose maquinetada com poliamida, todo duplo." },
        { nome: "Cropped Mônaco", descricao: "Em viscose maquinetada com poliamida." },
        { nome: "Short Mônaco", descricao: "Em viscose maquinetada com poliamida, forrado." },
      ],
      tamanhos: [],
      foto: "img/17-monaco.jpg",
      foto2: "img/17-monaco-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Helô",
      pecas: [
        { nome: "Body Helô", descricao: "Em poliamida duplo com aplicação de touch." },
        { nome: "Saia Helô", descricao: "Modelagem tubular midi em jeans 100%." },
      ],
      tamanhos: [],
      foto: "img/18-helo.jpg",
      foto2: "img/18-helo-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Eloise",
      pecas: [
        { nome: "Blusa Eloise", descricao: "Em cotton com sobreposição de tule." },
        { nome: "Calça Eloise", descricao: "Modelagem barrel em jeans 100%." },
      ],
      tamanhos: [],
      foto: "img/19-eloise.jpg",
      foto2: "img/19-eloise-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Look",
      nome: "Look Clarice",
      pecas: [
        { nome: "Regata Clarice", descricao: "Alfaiataria de média gramatura com elastano." },
        { nome: "Calça Clarice", descricao: "Modelagem reta em alfaiataria de média gramatura." },
      ],
      tamanhos: [],
      foto: "img/20-clarice.jpg",
      foto2: "img/20-clarice-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Tassel Isadora",
      descricao: "Em crepe com toque de seda, forrado.",
      caracteristicas: ["Crepe com toque de seda", "Forrado", "Tassel nas alças"],
      tamanhos: [],
      foto: "img/21-isadora.jpg",
      foto2: "img/21-isadora-2.jpg",
    },
    {
      tipo: "produto",
      segmento: "feminina",
      categoria: "Vestido",
      nome: "Vestido Valentina",
      descricao: "Em crepe com toque de seda, forrado.",
      caracteristicas: ["Comprimento longuete", "Crepe com toque de seda", "Forrado"],
      tamanhos: [],
      foto: "img/22-valentina.jpg",
      foto2: "img/22-valentina-2.jpg",
    },

    {
      tipo: "contracapa",
      titulo: "Vamos conversar?",
      texto: "Fale com a gente pelo WhatsApp para saber mais sobre qualquer peça da cápsula Celebrate."
    }
  ]
};
