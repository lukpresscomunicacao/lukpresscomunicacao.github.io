/* ============================================================
   REVISTA DIGITAL — MONTAGEM DAS PÁGINAS
   Lê o objeto window.REVISTA (dados.js) e devolve o HTML de
   cada página. Usado pela revista folheável e pela versão PDF.
   ============================================================ */
(function () {
  var R = {};

  /* Segmentos que a loja pode trabalhar. A revista mostra só as
     seções dos segmentos marcados em loja.segmentos. */
  R.SEGMENTOS = [
    { id: 'feminina',   nome: 'Moda feminina',                        curto: 'moda feminina' },
    { id: 'masculina',  nome: 'Moda masculina',                       curto: 'moda masculina' },
    { id: 'infantil',   nome: 'Moda infantil',                        curto: 'moda infantil' },
    { id: 'acessorios', nome: 'Acessórios, calçados, bolsas e joias', curto: 'acessórios' }
  ];

  R.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  R.num = function (n) { return (n < 10 ? '0' : '') + n; };

  R.waLink = function (loja, extra) {
    var num = String(loja.whatsapp || '').replace(/\D/g, '');
    var msg = String(loja.mensagem || '').trim();
    if (extra) msg = (msg ? msg + ' ' : '') + extra;
    return 'https://wa.me/' + num + (msg ? '?text=' + encodeURIComponent(msg) : '');
  };

  /* Lista dos segmentos escolhidos, em texto corrido:
     "moda feminina, moda infantil e acessórios" */
  R.listaSegmentos = function (loja, capitalizar) {
    var ids = (loja && loja.segmentos) || [];
    var nomes = [];
    R.SEGMENTOS.forEach(function (s) {
      if (ids.indexOf(s.id) >= 0) nomes.push(s.curto);
    });
    if (!nomes.length) R.SEGMENTOS.forEach(function (s) { nomes.push(s.curto); });
    var txt = nomes.length === 1
      ? nomes[0]
      : nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1];
    if (capitalizar) txt = txt.charAt(0).toUpperCase() + txt.slice(1);
    return txt;
  };

  /* Troca {segmentos} e {Segmentos} pelo texto dos segmentos escolhidos. */
  R.texto = function (s, loja) {
    return String(s == null ? '' : s)
      .replace(/\{segmentos\}/g, R.listaSegmentos(loja, false))
      .replace(/\{Segmentos\}/g, R.listaSegmentos(loja, true));
  };

  /* Páginas que entram na revista: as fixas (capa, carta, sumário,
     contracapa) e as dos segmentos marcados. */
  R.visiveis = function (dados) {
    var loja = (dados && dados.loja) || {};
    var segs = loja.segmentos;
    var pags = (dados && dados.paginas) || [];
    if (!segs || !segs.length) return pags.slice();
    return pags.filter(function (p) {
      return !p.segmento || segs.indexOf(p.segmento) >= 0;
    });
  };

  var ICONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>';

  R.botao = function (loja, extra) {
    return '<a class="btn-wa" href="' + R.esc(R.waLink(loja, extra)) + '" target="_blank" rel="noopener">' + ICONE + 'Consulte pelo WhatsApp</a>';
  };

  R.pe = function (loja, i, claro) {
    return '<footer class="pe' + (claro ? ' claro' : '') + '"><span>' + R.esc(loja.nome) + '</span><span>' + R.num(i + 1) + '</span></footer>';
  };

  R.mastheadSize = function (nome) {
    var n = Math.max(6, String(nome || '').length);
    return Math.max(46, Math.min(120, Math.floor(780 / (n * 0.72))));
  };

  R.htmlPagina = function (p, i, total, loja, paginas) {
    var t = p.tipo || 'produto';
    var html = '';

    if (t === 'capa') {
      var tituloCapa = p.titulo || loja.nome;
      var mh = loja.logo
        ? '<img src="' + R.esc(loja.logo) + '" alt="' + R.esc(tituloCapa) + '">'
        : R.esc(tituloCapa);
      html = '<article class="pagina capa">' +
        '<figure class="foto"><img src="' + R.esc(p.foto || '') + '" alt=""></figure>' +
        '<div class="topo">' +
          '<div class="masthead' + (loja.logo ? ' com-logo' : '') + '"' + (loja.logo ? '' : ' style="font-size:' + R.mastheadSize(tituloCapa) + 'px"') + '>' + mh + '</div>' +
          '<p class="edicao">' + R.esc([loja.edicao, loja.temporada].filter(Boolean).join(' · ')) + '</p>' +
        '</div>' +
        '<div class="base">' +
          (loja.tipo === 'campanha' && loja.campanha && loja.campanha.selo ? '<p class="selo">' + R.esc(loja.campanha.selo) + '</p>' : '') +
          '<p class="chamada">' + R.esc(R.texto(loja.chamada || '', loja)) + '</p>' +
          '<p class="cidade">' + R.esc(loja.cidade || '') + '</p>' +
        '</div>' +
      '</article>';
      return html;
    }

    if (t === 'divisoria') {
      html = '<article class="pagina divisoria">' +
        '<figure class="foto"><img src="' + R.esc(p.foto || '') + '" alt=""></figure>' +
        '<div class="topo">' +
          '<p class="num">' + R.esc(p.numero || '') + '</p>' +
          '<h2 class="titulo">' + R.esc(p.titulo || '') + '</h2>' +
          (p.chamada ? '<p class="chamada">' + R.esc(p.chamada) + '</p>' : '') +
        '</div>' +
        R.pe(loja, i, true) +
      '</article>';
      return html;
    }

    if (t === 'produto') {
      var carac = (p.caracteristicas || []).filter(Boolean);
      var tam = (p.tamanhos || []).filter(Boolean);
      var pecas = (p.pecas || []).filter(function (x) { return x && (x.nome || x.descricao); });
      var kicker = [p.categoria, p.ref ? 'Ref. ' + p.ref : ''].filter(Boolean).join(' · ');
      var fotoHtml = p.foto2
        ? '<figure class="foto dupla">' +
            '<img src="' + R.esc(p.foto || '') + '" alt="' + R.esc(p.nome || '') + '">' +
            '<img src="' + R.esc(p.foto2) + '" alt="">' +
          '</figure>'
        : '<figure class="foto"><img src="' + R.esc(p.foto || '') + '" alt="' + R.esc(p.nome || '') + '"></figure>';
      var campanha = (loja.tipo === 'campanha');
      var precoHtml = '';
      if (campanha) {
        if (p.preco) {
          precoHtml = '<div class="preco-bloco">' +
            '<span class="preco">' + R.esc(p.preco) + '</span>' +
            (p.precoAntigo ? '<s class="preco-antigo">' + R.esc(p.precoAntigo) + '</s>' : '') +
            (p.desconto ? '<span class="desconto">' + R.esc(p.desconto) + '</span>' : '') +
          '</div>';
        } else {
          precoHtml = '<p class="sem-preco">Consulte o preço</p>';
        }
      }
      var extraWa = (p.nome || '') + (p.ref ? ' (ref. ' + p.ref + ')' : '') + (campanha && p.preco ? ' · ' + p.preco : '');
      html = '<article class="pagina produto">' +
        fotoHtml +
        '<div class="conteudo">' +
          (kicker ? '<p class="kicker">' + R.esc(kicker) + '</p>' : '') +
          '<h2 class="nome">' + R.esc(p.nome || '') + '</h2>' +
          precoHtml +
          (p.descricao ? '<p class="desc">' + R.esc(p.descricao) + '</p>' : '') +
          (pecas.length ? '<ul class="pecas">' + pecas.map(function (x) {
            return '<li>' + (x.nome ? '<b>' + R.esc(x.nome) + '</b>' : '') + (x.descricao ? '<span>' + R.esc(x.descricao) + '</span>' : '') + '</li>';
          }).join('') + '</ul>' : '') +
          (carac.length ? '<ul class="carac">' + carac.map(function (c) { return '<li>' + R.esc(c) + '</li>'; }).join('') + '</ul>' : '') +
          (tam.length ? '<p class="tamanhos"><b>Tamanhos</b>' + tam.map(function (s) { return '<span class="chip">' + R.esc(s) + '</span>'; }).join('') + '</p>' : '') +
          R.botao(loja, extraWa) +
        '</div>' +
        R.pe(loja, i, false) +
      '</article>';
      return html;
    }

    if (t === 'carta') {
      var paragrafos = String(p.texto || '').split(/\n\s*\n/).filter(function (x) { return x.trim(); });
      html = '<article class="pagina carta">' +
        '<p class="kicker">Carta</p>' +
        '<h2 class="titulo">' + R.esc(p.titulo || '') + '</h2>' +
        paragrafos.map(function (x) { return '<p class="texto">' + R.esc(R.texto(x.trim(), loja)) + '</p>'; }).join('') +
        (p.assinatura ? '<p class="assinatura">' + R.esc(p.assinatura) + '</p>' : '') +
        '<div class="rodape-wa">' + R.botao(loja, '') + '</div>' +
        R.pe(loja, i, false) +
      '</article>';
      return html;
    }

    if (t === 'sumario') {
      var itens = [];
      var atual = null;
      for (var k = 0; k < paginas.length; k++) {
        var q = paginas[k];
        if (q.tipo === 'divisoria') {
          atual = { titulo: q.titulo || '', pag: k + 1, itens: [] };
          itens.push(atual);
        } else if (q.tipo === 'produto' && atual) {
          atual.itens.push(q.nome || '');
        } else if (q.tipo === 'contracapa') {
          itens.push({ titulo: q.titulo || 'Fale com a gente', pag: k + 1, itens: [] });
        }
      }
      html = '<article class="pagina sumario">' +
        '<p class="kicker">Sumário</p>' +
        '<h2 class="titulo">' + R.esc(p.titulo || 'Nesta edição') + '</h2>' +
        '<div class="linha"></div>' +
        '<ol>' + itens.map(function (it, n) {
          return '<li><a href="#" data-ir="' + (it.pag - 1) + '">' +
            '<span class="s-num">' + R.num(n + 1) + '</span>' +
            '<span class="s-nome">' + R.esc(it.titulo) + '</span>' +
            '<span class="s-pontos"></span>' +
            '<span class="s-pag">' + R.num(it.pag) + '</span>' +
          '</a>' +
          (it.itens.length ? '<p class="s-itens">' + R.esc(it.itens.join(' · ')) + '</p>' : '') +
          '</li>';
        }).join('') + '</ol>' +
        '<p class="nota">Cada peça tem o botão <strong>Consulte pelo WhatsApp</strong>: toque nele para falar com a loja.</p>' +
        '<div class="rodape-wa">' + R.botao(loja, '') + '</div>' +
        R.pe(loja, i, false) +
      '</article>';
      return html;
    }

    if (t === 'contracapa') {
      var redes = [];
      if (loja.instagram) redes.push({ nome: 'Instagram', url: loja.instagram });
      if (loja.facebook) redes.push({ nome: 'Facebook', url: loja.facebook });
      if (loja.site) redes.push({ nome: 'Site', url: loja.site });
      (loja.outrasRedes || []).forEach(function (r) { if (r && r.url) redes.push(r); });
      html = '<article class="pagina contracapa">' +
        '<p class="kicker">Fale com a gente</p>' +
        '<h2 class="titulo">' + R.esc(p.titulo || 'Vamos conversar?') + '</h2>' +
        (p.texto ? '<p class="texto">' + R.esc(p.texto) + '</p>' : '') +
        (loja.tipo === 'campanha' && loja.campanha && (loja.campanha.validade || loja.campanha.condicoes)
          ? '<p class="condicoes">' + R.esc([loja.campanha.validade, loja.campanha.condicoes].filter(Boolean).join(' · ')) + '</p>' : '') +
        R.botao(loja, '') +
        (redes.length ? '<ul class="redes">' + redes.map(function (r) {
          return '<li><a href="' + R.esc(r.url) + '" target="_blank" rel="noopener">' + R.esc(r.nome) + '</a></li>';
        }).join('') + '</ul>' : '') +
        '<p class="cc-pe">' + R.esc([loja.nome, loja.cidade].filter(Boolean).join(' · ')) + '</p>' +
      '</article>';
      return html;
    }

    return '<article class="pagina"><p class="kicker">Página</p></article>';
  };

  R.montar = function (dados) {
    var pags = R.visiveis(dados);
    return pags.map(function (p, i) { return R.htmlPagina(p, i, pags.length, dados.loja || {}, pags); });
  };

  window.Revista = R;
})();
