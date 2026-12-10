const PECAS = {
"vestido-alcacuz":{"num":"01","nome":"Vestido Alcaçuz","marca":"Alcaçuz","cat":"Vestidos"},
"blusa-marisa":{"num":"02","nome":"Blusa Marisa Ribeiro","marca":"Marisa Ribeiro","cat":"Blusas e camisas"},
"saia-agua":{"num":"03","nome":"Saia Água do Mar","marca":"Água do Mar","cat":"Saias"},
"camisa-numero-dez":{"num":"04","nome":"Camisa Número Dez","marca":"Número Dez","cat":"Blusas e camisas"},
"calca-alcacuz":{"num":"05","nome":"Calça Alcaçuz","marca":"Alcaçuz","cat":"Calças"},
"blazer-alcacuz":{"num":"06","nome":"Blazer Alcaçuz","marca":"Alcaçuz","cat":"Alfaiataria"},
"vestido-vorr":{"num":"07","nome":"Vestido Vörr","marca":"Vörr","cat":"Vestidos"},
"jeans-ldenin":{"num":"08","nome":"Jeans L Denin","marca":"L Denin","cat":"Calças"},
"camisa-osklen":{"num":"09","nome":"Camisa Osklen","marca":"Osklen","cat":"Blusas e camisas"},
"blusa-osklen":{"num":"10","nome":"Blusa Osklen","marca":"Osklen","cat":"Blusas e camisas"},
"vestido-osklen":{"num":"11","nome":"Vestido Osklen","marca":"Osklen","cat":"Vestidos"},
"calca-numero-dez":{"num":"12","nome":"Calça Número Dez","marca":"Número Dez","cat":"Calças"},
"vestido-min":{"num":"13","nome":"Vestido Min","marca":"Min","cat":"Vestidos"},
"vestido-liana":{"num":"14","nome":"Vestido Liana","marca":"Liana","cat":"Vestidos"},
"vestido-viviana":{"num":"15","nome":"Vestido Viviana Uchitel","marca":"Viviana Uchitel","cat":"Vestidos"},
"blusa-numero-dez":{"num":"16","nome":"Blusa Número Dez","marca":"Número Dez","cat":"Blusas e camisas"},
"saia-liana":{"num":"17","nome":"Saia Liana","marca":"Liana","cat":"Saias"},
"blusa-liana":{"num":"18","nome":"Blusa Liana","marca":"Liana","cat":"Blusas e camisas"},
"blusa-min":{"num":"19","nome":"Blusa Min","marca":"Min","cat":"Blusas e camisas"},
"saia-min":{"num":"20","nome":"Saia Min","marca":"Min","cat":"Saias"},
"blusa-egrey":{"num":"21","nome":"Blusa Egrey","marca":"Egrey","cat":"Blusas e camisas"},
"jaqueta-pronta":{"num":"22","nome":"Jaqueta Pronta","marca":"Pronta","cat":"Alfaiataria"},
"calca-pronta":{"num":"23","nome":"Calça Pronta","marca":"Pronta","cat":"Calças"}
};
const LOOKS = [
{"num":"01","nome":"Vestido Alcaçuz","foto":"../fotos/p04_1.jpg","pecas":["vestido-alcacuz"]},
{"num":"02","nome":"Blusa Marisa Ribeiro + Saia Água do Mar","foto":"../fotos/p07_1.jpg","pecas":["blusa-marisa","saia-agua"]},
{"num":"03","nome":"Camisa Número Dez + Calça e Blazer Alcaçuz","foto":"../fotos/p15_1.jpg","pecas":["camisa-numero-dez","calca-alcacuz","blazer-alcacuz"]},
{"num":"04","nome":"Vestido Vörr","foto":"../fotos/p19_1.jpg","pecas":["vestido-vorr"]},
{"num":"05","nome":"Camisa Osklen + Jeans L Denin","foto":"../fotos/p25_1.jpg","pecas":["camisa-osklen","jeans-ldenin"]},
{"num":"06","nome":"Blusa Osklen + Jeans L Denin","foto":"../fotos/p29_1.jpg","pecas":["blusa-osklen","jeans-ldenin"]},
{"num":"07","nome":"Vestido Osklen","foto":"../fotos/p34_1.jpg","pecas":["vestido-osklen"]},
{"num":"08","nome":"Camisa e Calça Número Dez","foto":"../fotos/p38_1.jpg","pecas":["camisa-numero-dez","calca-numero-dez"]},
{"num":"09","nome":"Vestido Min","foto":"../fotos/p43_1.jpg","pecas":["vestido-min"]},
{"num":"10","nome":"Vestido Liana","foto":"../fotos/p47_1.jpg","pecas":["vestido-liana"]},
{"num":"11","nome":"Vestido Viviana Uchitel","foto":"../fotos/p51_1.jpg","pecas":["vestido-viviana"]},
{"num":"12","nome":"Blusa e Calça Número Dez","foto":"../fotos/p56_1.jpg","pecas":["blusa-numero-dez","calca-numero-dez"]},
{"num":"13","nome":"Blusa e Saia Liana","foto":"../fotos/p60_1.jpg","pecas":["blusa-liana","saia-liana"]},
{"num":"14","nome":"Blusa e Saia Min","foto":"../fotos/p63_1.jpg","pecas":["blusa-min","saia-min"]},
{"num":"15","nome":"Blusa Egrey + Jaqueta e Calça Pronta","foto":"../fotos/p68_1.jpg","pecas":["blusa-egrey","jaqueta-pronta","calca-pronta"]}
];
LOOKS.forEach(function (l) {
  l.pecas.forEach(function (id) { if (!PECAS[id].foto) PECAS[id].foto = l.foto; });
});
const CHAVE = 'fatamorgana-sacola';
const ZAP = '5531991492851';
let sacola = {};
try { sacola = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { sacola = {}; }
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch (e) {} }
function contar() { return Object.keys(sacola).reduce((t, id) => t + sacola[id], 0); }
function aviso(txt) {
  const el = $('#aviso');
  el.textContent = txt;
  el.classList.add('visivel');
  clearTimeout(aviso.t);
  aviso.t = setTimeout(() => el.classList.remove('visivel'), 2200);
}
function addItem(id) {
  sacola[id] = (sacola[id] || 0) + 1;
  salvar(); render();
  aviso(PECAS[id].nome + ' na sacola');
}
function mudarQtd(id, delta) {
  sacola[id] = (sacola[id] || 0) + delta;
  if (sacola[id] <= 0) delete sacola[id];
  salvar(); render();
}
function tirar(id) { delete sacola[id]; salvar(); render(); }
function render() {
  const n = contar();
  const contador = $('#contador');
  contador.textContent = n;
  contador.style.display = n ? 'inline-grid' : 'none';
  $('#barra').classList.toggle('visivel', n > 0 && !$('#sacola').classList.contains('aberta'));
  $('#barra-txt').textContent = n === 1 ? '1 peça na sacola' : n + ' peças na sacola';
  const lista = $('#sacola-itens');
  const ids = Object.keys(sacola);
  if (!ids.length) {
    lista.innerHTML = '<p class="sacola-vazia">Sua sacola está vazia. Escolha as peças nos looks.</p>';
  } else {
    lista.innerHTML = ids.map(id => {
      const p = PECAS[id];
      return '<div class="item">' +
        '<img src="' + p.foto + '" alt="' + p.nome + '">' +
        '<div><p class="item-nome">Nº ' + p.num + ' · ' + p.nome + '</p><p class="item-cat">' + p.marca + ' · ' + p.cat + '</p>' +
        '<span class="item-qtd"><button type="button" data-menos="' + id + '" aria-label="Tirar uma">−</button>' +
        '<span>' + sacola[id] + '</span>' +
        '<button type="button" data-mais="' + id + '" aria-label="Somar uma">+</button></span></div>' +
        '<button type="button" class="item-x" data-tirar="' + id + '">remover</button>' +
        '</div>';
    }).join('');
  }
  $('#sacola-total').textContent = n === 1 ? '1 peça' : n + ' peças';
  $('#btn-finalizar').disabled = !n;
  $('#btn-finalizar').style.opacity = n ? 1 : .45;
  $('#btn-finalizar').style.pointerEvents = n ? 'auto' : 'none';
}
function msgPedido() {
  const linhas = Object.keys(sacola).map(id => '• Nº ' + PECAS[id].num + ' · ' + PECAS[id].nome + ' (' + sacola[id] + 'x)');
  const n = contar();
  return 'Olá! Vim pela lojinha da Fata Morgana (Verão 27) e quero encomendar:\n' + linhas.join('\n') +
    '\n\nSão ' + n + (n === 1 ? ' peça' : ' peças') + '. Pode me passar o preço e os tamanhos disponíveis?';
}
function linkPedido() { return 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent(msgPedido()); }
function abrirSacola() { $('#sacola').classList.add('aberta'); render(); }
function fecharSacola() { $('#sacola').classList.remove('aberta'); render(); }
function abrirDetalhe(num) {
  const l = LOOKS.filter(x => x.num === num)[0];
  if (!l) return;
  $('#detalhe-img').src = l.foto;
  $('#detalhe-img').alt = l.nome;
  $('#detalhe-cat').textContent = 'Look ' + l.num + ' · ' + l.pecas.length + (l.pecas.length === 1 ? ' peça' : ' peças');
  $('#detalhe-nome').textContent = l.nome;
  $('#detalhe-tec').textContent = 'Peças do Verão 27, com as marcas que a Fata Morgana reúne.';
  $('#detalhe-pecas').innerHTML = l.pecas.map(id => {
    const p = PECAS[id];
    return '<div class="detalhe-peca"><div class="detalhe-peca-txt"><b>Nº ' + p.num + ' · ' + p.nome + '</b>' +
      '<span>' + p.marca + ' · ' + p.cat + '</span></div>' +
      '<button type="button" data-add="' + id + '">ADICIONAR</button></div>';
  }).join('');
  $('#detalhe-zap').href = 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent('Olá! Queria saber mais sobre o look ' + l.num + ' (' + l.nome + ') do Verão 27 da Fata Morgana.');
  $('#detalhe').classList.add('aberta');
}
function fecharDetalhe() { $('#detalhe').classList.remove('aberta'); }
function copiarLink() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(location.href).then(() => aviso('Link copiado')).catch(() => aviso('Copie o endereço da página'));
  } else { aviso('Copie o endereço da página'); }
}
function compartilhar() {
  const dados = { title: 'Fata Morgana · Verão 27', text: 'O Verão 27 da Fata Morgana', url: location.href };
  if (navigator.share) { navigator.share(dados).catch(copiarLink); return; }
  copiarLink();
}
function montarGrade() {
  const grade = $('#grade');
  if (!grade) return;
  grade.innerHTML = LOOKS.map(l => {
    const cats = [];
    l.pecas.forEach(id => { const c = PECAS[id].cat; if (cats.indexOf(c) < 0) cats.push(c); });
    const marcas = [];
    l.pecas.forEach(id => { const m = PECAS[id].marca; if (marcas.indexOf(m) < 0) marcas.push(m); });
    return '<article class="peca" data-cat="' + cats.join(' ') + '">' +
      '<button class="peca-foto" type="button" data-abrir="' + l.num + '" aria-label="Ver o look ' + l.num + '">' +
      '<img src="' + l.foto + '" alt="' + l.nome + '" loading="lazy" width="1080" height="1440">' +
      '<span class="peca-num">LOOK ' + l.num + '</span></button>' +
      '<p class="peca-cat">' + marcas.join(' · ') + '</p>' +
      '<h3 class="peca-nome">' + l.nome + '</h3>' +
      '<p class="peca-tec">' + l.pecas.length + (l.pecas.length === 1 ? ' peça' : ' peças') + '</p>' +
      '<button class="peca-add" type="button" data-abrir="' + l.num + '">VER AS PEÇAS</button>' +
      '</article>';
  }).join('');
}
document.addEventListener('click', function (ev) {
  const t = ev.target.closest('[data-add],[data-abrir],[data-mais],[data-menos],[data-tirar],[data-filtro]');
  if (!t) return;
  if (t.dataset.add) { addItem(t.dataset.add); }
  else if (t.dataset.abrir) { abrirDetalhe(t.dataset.abrir); }
  else if (t.dataset.mais) mudarQtd(t.dataset.mais, 1);
  else if (t.dataset.menos) mudarQtd(t.dataset.menos, -1);
  else if (t.dataset.tirar) tirar(t.dataset.tirar);
  else if (t.dataset.filtro) {
    const f = t.dataset.filtro;
    $$('.filtro').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filtro === f)));
    $$('.peca').forEach(c => {
      const cats = (c.dataset.cat || '').split(' ');
      c.style.display = (f === 'todas' || cats.indexOf(f) >= 0) ? '' : 'none';
    });
  }
});
$('#abrir-sacola').addEventListener('click', abrirSacola);
$('#fechar-sacola').addEventListener('click', fecharSacola);
$('#sacola-fundo').addEventListener('click', fecharSacola);
$('#fechar-detalhe').addEventListener('click', fecharDetalhe);
$('#detalhe-fundo').addEventListener('click', fecharDetalhe);
$('#btn-finalizar').addEventListener('click', function () { window.open(linkPedido(), '_blank', 'noopener'); });
$('#btn-compartilhar').addEventListener('click', compartilhar);
$('#btn-compartilhar-2').addEventListener('click', compartilhar);
$('#abrir-sacola-2').addEventListener('click', abrirSacola);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fecharSacola(); fecharDetalhe(); } });
montarGrade();
render();
