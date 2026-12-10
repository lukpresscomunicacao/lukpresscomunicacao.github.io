(function(){
  var VEND = {
    ana:{nome:'Ana',zap:'553192797779'},
    rose:{nome:'Rose',zap:'553192650269'},
    alessandra:{nome:'Alessandra',zap:'553197216616'}
  };
  var PECAS = {"naty": {"nome": "Macacão Naty", "cat": "Crepe com toque de seda e elastano, forrado", "foto": "img/p05_0.jpg", "look": 1}, "blair-regata": {"nome": "Regata Blair", "cat": "Base em tule com micro paetê, forrada em crepe", "foto": "img/p08_0.jpg", "look": 2}, "blair-calca": {"nome": "Calça Blair", "cat": "Pantalona em crepe tecnológico, forrada", "foto": "img/p09_0.jpg", "look": 2}, "nancy": {"nome": "Vestido Nancy", "cat": "Chiffon estampado com fio lurex, longuete, forrado", "foto": "img/p10_0.jpg", "look": 3}, "solare-regata": {"nome": "Regata Solare", "cat": "Forrada em tafetá, tela rebordada com paetê", "foto": "img/p12_0.jpg", "look": 4}, "solare-short": {"nome": "Short Solare", "cat": "Tecido Portinari com poliamida, meio de coxa", "foto": "img/p13_0.jpg", "look": 4}, "grace": {"nome": "Blusa Grace", "cat": "Tricot fio rayon acetinado com micro paetê", "foto": "img/p14_0.jpg", "look": 5}, "malibu": {"nome": "Vestido Malibu", "cat": "Genova, crepe de média gramatura com elastano, forrado", "foto": "img/p16_0.jpg", "look": 6}, "ohanna-camisa": {"nome": "Camisa Ohanna", "cat": "Tricoline com elastano, padronagem listrada, oversized", "foto": "img/p18_0.jpg", "look": 7}, "ohanna-short": {"nome": "Short Ohanna", "cat": "Jeans médio, comprimento meio de coxa", "foto": "img/p19_0.jpg", "look": 7}, "dom-cropped": {"nome": "Cropped Dominique", "cat": "Sensoriale duplo com lastex nas costas", "foto": "img/p20_0.jpg", "look": 8}, "dom-saia": {"nome": "Saia Dominique", "cat": "Sensorialle, crepe de média gramatura, com forro, midi", "foto": "img/p21_0.jpg", "look": 8}, "dom-bata": {"nome": "Bata Dominique", "cat": "Crepe de viscose, detalhe no decote em guipir", "foto": "img/p23_0.jpg", "look": 9}, "halley-regata": {"nome": "Regata Halley", "cat": "Malha texturizada com lurex e aviamento metalizado", "foto": "img/p26_0.jpg", "look": 10}, "halley-calca": {"nome": "Calça Halley", "cat": "Malha texturizada com lurex, modelagem reta, forrada", "foto": "img/p27_0.jpg", "look": 10}, "audrey-corset": {"nome": "Corset Audrey", "cat": "Alfaiataria de média gramatura com elastano, todo duplo", "foto": "img/p28_0.jpg", "look": 11}, "audrey-saia": {"nome": "Saia Audrey", "cat": "Alfaiataria acetinada, modelagem sereia, longa", "foto": "img/p29_0.jpg", "look": 11}, "eden-regata": {"nome": "Regata Éden", "cat": "Viscose com poliamida, toda rebordada por pétalas", "foto": "img/p30_0.jpg", "look": 12}, "eden-calca": {"nome": "Calça Éden", "cat": "Viscose com poliamida, modelagem reta", "foto": "img/p31_0.jpg", "look": 12}, "agatha-regata": {"nome": "Regata Ágatha", "cat": "Crepe Patu com aplicação de renda chantilly", "foto": "img/p32_0.jpg", "look": 13}, "agatha-calca": {"nome": "Calça Ágatha", "cat": "Crepe Patu, modelagem bootcut", "foto": "img/p33_0.jpg", "look": 13}, "bony-corset": {"nome": "Corset Bony", "cat": "Linho todo bordado", "foto": "img/p34_0.jpg", "look": 14}, "bony-short": {"nome": "Short Saia Bony", "cat": "Linho todo bordado, forrado", "foto": "img/p35_0.jpg", "look": 14}, "alba-cropped": {"nome": "Cropped Alba", "cat": "Alfaiataria Genova com toque aveludado, ombro só", "foto": "img/p36_0.jpg", "look": 15}, "alba-calca": {"nome": "Calça Alba", "cat": "Alfaiataria Genova com toque aveludado, modelagem reta", "foto": "img/p37_0.jpg", "look": 15}, "ramona-regata": {"nome": "Regata Ramona", "cat": "Algodão com elastano, peplum", "foto": "img/p39_0.jpg", "look": 16}, "ramona-calca": {"nome": "Calça Ramona", "cat": "Jeans com elastano, modelagem bootcut", "foto": "img/p40_0.jpg", "look": 16}, "monaco-camisa": {"nome": "Camisa Mônaco", "cat": "Viscose maquinetada com poliamida, todo duplo", "foto": "img/p41_0.jpg", "look": 17}, "monaco-cropped": {"nome": "Cropped Mônaco", "cat": "Viscose maquinetada com poliamida", "foto": "img/p44_0.jpg", "look": 17}, "monaco-short": {"nome": "Short Mônaco", "cat": "Viscose maquinetada com poliamida, forrado", "foto": "img/p45_0.jpg", "look": 17}, "helo-body": {"nome": "Body Helô", "cat": "Poliamida duplo com aplicação de touch", "foto": "img/p47_0.jpg", "look": 18}, "helo-saia": {"nome": "Saia Helô", "cat": "Jeans 100%, modelagem tubular midi", "foto": "img/p48_0.jpg", "look": 18}, "eloise-blusa": {"nome": "Blusa Eloise", "cat": "Cotton com sobreposição de tule", "foto": "img/p50_0.jpg", "look": 19}, "eloise-calca": {"nome": "Calça Eloise", "cat": "Jeans 100%, modelagem barrel", "foto": "img/p51_0.jpg", "look": 19}, "clarice-regata": {"nome": "Regata Clarice", "cat": "Alfaiataria de média gramatura com elastano", "foto": "img/p53_0.jpg", "look": 20}, "clarice-calca": {"nome": "Calça Clarice", "cat": "Alfaiataria de média gramatura, modelagem reta", "foto": "img/p54_0.jpg", "look": 20}, "isadora": {"nome": "Vestido Isadora", "cat": "Crepe com toque de seda, forrado, com tassel", "foto": "img/p55_0.jpg", "look": 21}, "valentina": {"nome": "Vestido Valentina", "cat": "Crepe com toque de seda, forrado, longuete", "foto": "img/p58_0.jpg", "look": 22}};
  var CHAVE = 'simonelit-celebrate-sacola';
  var paginas = [].slice.call(document.querySelectorAll('.pagina'));
  var total = paginas.length;
  var atual = 1;
  var palco = document.getElementById('palco');
  var elCont = document.getElementById('contador-pagina');
  var btnAnt = document.getElementById('ant');
  var btnProx = document.getElementById('prox');

  function pad(n){ return (n < 10 ? '0' : '') + n; }

  function msgAtual(v){
    var p = paginas[atual - 1];
    var look = p ? p.getAttribute('data-look-nome') : null;
    if (look) return 'Olá ' + v.nome + '! Vi o look ' + look + ' da coleção Celebrate no lookbook e queria saber mais.';
    return 'Olá ' + v.nome + '! Vi o lookbook da coleção Celebrate e queria saber mais.';
  }

  function atualizarLinks(){
    [].forEach.call(document.querySelectorAll('.vend'), function(a){
      var v = VEND[a.getAttribute('data-vend')];
      if (!v) return;
      a.href = 'https://wa.me/' + v.zap + '?text=' + encodeURIComponent(msgAtual(v));
    });
  }

  function irPara(n, semHash){
    n = Math.max(1, Math.min(total, n));
    atual = n;
    paginas.forEach(function(p){
      p.classList.toggle('ativa', parseInt(p.getAttribute('data-pagina'), 10) === n);
    });
    palco.scrollTop = 0;
    elCont.textContent = pad(n) + ' / ' + pad(total);
    btnAnt.disabled = (n === 1);
    btnProx.disabled = (n === total);
    atualizarLinks();
    if (!semHash) { try { history.replaceState(null, '', '#p' + n); } catch(e){} }
  }

  btnAnt.addEventListener('click', function(){ irPara(atual - 1); });
  btnProx.addEventListener('click', function(){ irPara(atual + 1); });

  document.addEventListener('click', function(ev){
    var alvo = ev.target.closest('[data-ir]');
    if (alvo) { ev.preventDefault(); irPara(parseInt(alvo.getAttribute('data-ir'), 10)); return; }
    var add = ev.target.closest('[data-add]');
    if (add) {
      ev.preventDefault();
      adicionar(add.getAttribute('data-add'));
      if (add.closest('#painel-detalhe')) { fecharTudo(); }
      return;
    }
    var abrir = ev.target.closest('[data-abrir]');
    if (abrir) { ev.preventDefault(); abrirDetalhe(abrir.getAttribute('data-abrir')); return; }
    var esc = ev.target.closest('[data-escolher]');
    if (esc) { ev.preventDefault(); abrirEscolha(msgAtual({nome:'{NOME}'})); return; }
  });

  document.addEventListener('keydown', function(ev){
    if (ev.key === 'ArrowRight') { irPara(atual + 1); }
    else if (ev.key === 'ArrowLeft') { irPara(atual - 1); }
    else if (ev.key === 'Escape') { fecharTudo(); }
  });

  var x0 = 0, y0 = 0, arrastando = false;
  palco.addEventListener('touchstart', function(ev){
    if (ev.touches.length !== 1) { arrastando = false; return; }
    x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; arrastando = true;
  }, {passive:true});
  palco.addEventListener('touchend', function(ev){
    if (!arrastando) return;
    arrastando = false;
    var t = ev.changedTouches[0];
    var dx = t.clientX - x0, dy = t.clientY - y0;
    if (Math.abs(dx) > 55 && Math.abs(dy) < 70) { irPara(atual + (dx < 0 ? 1 : -1)); }
  }, {passive:true});

  /* ---------- sacola ---------- */
  function ler(){ try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch(e){ return {}; } }
  function gravar(s){ try { localStorage.setItem(CHAVE, JSON.stringify(s)); } catch(e){} }

  function adicionar(id){
    if (!PECAS[id]) return;
    var s = ler();
    s[id] = (s[id] || 0) + 1;
    gravar(s);
    renderSacola();
    aviso(PECAS[id].nome + ' na sacola');
  }

  function mudar(id, d){
    var s = ler();
    s[id] = (s[id] || 0) + d;
    if (s[id] <= 0) delete s[id];
    gravar(s);
    renderSacola();
  }

  function remover(id){
    var s = ler();
    delete s[id];
    gravar(s);
    renderSacola();
  }

  function renderSacola(){
    var s = ler();
    var ids = Object.keys(s).filter(function(id){ return !!PECAS[id]; });
    var qtd = 0;
    ids.forEach(function(id){ qtd += s[id]; });
    var cont = document.getElementById('contador');
    cont.textContent = qtd;
    cont.style.display = qtd ? 'grid' : 'none';

    var alvo = document.getElementById('sacola-itens');
    if (!ids.length){
      alvo.innerHTML = '<p class="sacola-vazia">Sua sacola está vazia. Toque em “+ Sacola” em qualquer peça.</p>';
    } else {
      alvo.innerHTML = ids.map(function(id){
        var p = PECAS[id];
        return '<div class="item">' +
          '<img src="../' + p.foto + '" alt="">' +
          '<div><div class="item-nome">' + p.nome + '</div>' +
          '<div class="item-cat">' + p.cat + '</div>' +
          '<div class="item-qtd"><button data-menos="' + id + '" aria-label="Tirar uma">−</button>' +
          '<span>' + s[id] + '</span>' +
          '<button data-mais="' + id + '" aria-label="Somar uma">+</button></div></div>' +
          '<button class="item-x" data-remover="' + id + '">remover</button>' +
        '</div>';
      }).join('');
    }
    document.getElementById('sacola-total').textContent = qtd + (qtd === 1 ? ' peça' : ' peças');
    document.getElementById('finalizar').disabled = !qtd;
  }

  document.getElementById('sacola-itens').addEventListener('click', function(ev){
    var m = ev.target.closest('[data-mais]'); if (m) { mudar(m.getAttribute('data-mais'), 1); return; }
    var n = ev.target.closest('[data-menos]'); if (n) { mudar(n.getAttribute('data-menos'), -1); return; }
    var r = ev.target.closest('[data-remover]'); if (r) { remover(r.getAttribute('data-remover')); return; }
  });

  function abrirSacola(){ document.getElementById('painel-sacola').classList.add('aberto'); renderSacola(); }
  document.getElementById('abrir-sacola').addEventListener('click', abrirSacola);

  document.getElementById('finalizar').addEventListener('click', function(){
    var s = ler();
    var ids = Object.keys(s);
    if (!ids.length) return;
    var linhas = ids.map(function(id){
      var p = PECAS[id];
      return '• ' + s[id] + 'x ' + p.nome;
    });
    var qtd = 0; ids.forEach(function(id){ qtd += s[id]; });
    var msg = 'Olá {NOME}! Quero encomendar pela sacola do lookbook Celebrate:\n\n' +
      linhas.join('\n') + '\n\n' + qtd + (qtd === 1 ? ' peça' : ' peças') +
      '\n\nPode me passar preço e tamanhos?';
    fecharTudo();
    abrirEscolha(msg);
  });

  /* ---------- detalhe ---------- */
  function abrirDetalhe(id){
    var p = PECAS[id];
    if (!p) return;
    document.getElementById('detalhe-img').src = '../' + p.foto;
    document.getElementById('detalhe-img').alt = p.nome;
    document.getElementById('detalhe-nome').textContent = p.nome;
    document.getElementById('detalhe-cat').textContent = p.cat;
    document.getElementById('detalhe-look').textContent = 'Look ' + p.look;
    document.getElementById('detalhe-add').setAttribute('data-add', id);
    document.getElementById('painel-detalhe').classList.add('aberto');
  }

  /* ---------- escolha da vendedora ---------- */
  function abrirEscolha(tpl){
    var lista = document.getElementById('escolha-lista');
    lista.innerHTML = Object.keys(VEND).map(function(k){
      var v = VEND[k];
      var msg = tpl.replace('{NOME}', v.nome);
      return '<a href="https://wa.me/' + v.zap + '?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">' +
        '<span>' + v.nome + '</span><strong>chamar no WhatsApp</strong></a>';
    }).join('');
    document.getElementById('painel-escolha').classList.add('aberto');
  }

  function fecharTudo(){
    [].forEach.call(document.querySelectorAll('.painel'), function(p){ p.classList.remove('aberto'); });
  }
  [].forEach.call(document.querySelectorAll('[data-fechar]'), function(b){
    b.addEventListener('click', fecharTudo);
  });

  /* ---------- aviso ---------- */
  var tAviso;
  function aviso(txt){
    var el = document.getElementById('aviso');
    el.textContent = txt;
    el.classList.add('visivel');
    clearTimeout(tAviso);
    tAviso = setTimeout(function(){ el.classList.remove('visivel'); }, 1900);
  }

  /* ---------- início ---------- */
  var m = (location.hash || '').match(/^#p(\d+)$/);
  irPara(m ? parseInt(m[1], 10) : 1, true);
  renderSacola();
})();
