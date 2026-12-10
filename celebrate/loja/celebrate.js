const PECAS = {
"naty":{"num":"01","nome":"Macacão Naty","cat":"Macacão e body","tec":"Crepe com toque de seda e elastano, forrado","foto":"../img/p05_0.jpg","look":"Naty","cores":["Preto"]},
"blair-regata":{"num":"02","nome":"Regata Blair","cat":"Regatas","tec":"Base em tule com micro paetê, forrada em crepe","foto":"../img/p08_0.jpg","look":"Blair","cores":[]},
"blair-calca":{"num":"03","nome":"Calça Blair","cat":"Calças","tec":"Pantalona em crepe tecnológico, forrada","foto":"../img/p09_0.jpg","look":"Blair","cores":[]},
"nancy":{"num":"04","nome":"Vestido Nancy","cat":"Vestidos","tec":"Chiffon estampado com fio lurex, longuete, forrado","foto":"../img/p10_0.jpg","look":"Nancy","cores":[]},
"solare-regata":{"num":"05","nome":"Regata Solare","cat":"Regatas","tec":"Forrada em tafetá, tela rebordada com paetê","foto":"../img/p12_0.jpg","look":"Solare","cores":[]},
"solare-short":{"num":"06","nome":"Short Solare","cat":"Shorts","tec":"Tecido Portinari com poliamida, meio de coxa","foto":"../img/p13_0.jpg","look":"Solare","cores":[]},
"grace":{"num":"07","nome":"Blusa Grace","cat":"Blusas e camisas","tec":"Tricot fio rayon acetinado com micro paetê","foto":"../img/p14_0.jpg","look":"Grace","cores":[]},
"malibu":{"num":"08","nome":"Vestido Malibu","cat":"Vestidos","tec":"Genova, crepe de média gramatura com elastano, forrado","foto":"../img/p16_0.jpg","look":"Malibu","cores":[]},
"ohanna-camisa":{"num":"09","nome":"Camisa Ohanna","cat":"Blusas e camisas","tec":"Tricoline com elastano, padronagem listrada, oversized","foto":"../img/p18_0.jpg","look":"Ohanna","cores":[]},
"ohanna-short":{"num":"10","nome":"Short Ohanna","cat":"Shorts","tec":"Jeans médio, comprimento meio de coxa","foto":"../img/p19_0.jpg","look":"Ohanna","cores":[]},
"dom-cropped":{"num":"11","nome":"Cropped Dominique","cat":"Croppeds","tec":"Sensoriale duplo com lastex nas costas","foto":"../img/p20_0.jpg","look":"Dominique","cores":["Vermelho", "Amarelo"]},
"dom-saia":{"num":"12","nome":"Saia Dominique","cat":"Saias","tec":"Sensorialle, crepe de média gramatura, com forro, midi","foto":"../img/p21_0.jpg","look":"Dominique","cores":["Vermelho", "Amarelo"]},
"dom-bata":{"num":"13","nome":"Bata Dominique","cat":"Batas","tec":"Crepe de viscose, detalhe no decote em guipir","foto":"../img/p23_0.jpg","look":"Dominique Bata","cores":["Amarelo"]},
"halley-regata":{"num":"14","nome":"Regata Halley","cat":"Regatas","tec":"Malha texturizada com lurex e aviamento metalizado","foto":"../img/p26_0.jpg","look":"Halley","cores":[]},
"halley-calca":{"num":"15","nome":"Calça Halley","cat":"Calças","tec":"Malha texturizada com lurex, modelagem reta, forrada","foto":"../img/p27_0.jpg","look":"Halley","cores":[]},
"audrey-corset":{"num":"16","nome":"Corset Audrey","cat":"Corsets","tec":"Alfaiataria de média gramatura com elastano, todo duplo","foto":"../img/p28_0.jpg","look":"Audrey","cores":[]},
"audrey-saia":{"num":"17","nome":"Saia Audrey","cat":"Saias","tec":"Alfaiataria acetinada, modelagem sereia, longa","foto":"../img/p29_0.jpg","look":"Audrey","cores":[]},
"eden-regata":{"num":"18","nome":"Regata Éden","cat":"Regatas","tec":"Viscose com poliamida, toda rebordada por pétalas","foto":"../img/p30_0.jpg","look":"Éden","cores":[]},
"eden-calca":{"num":"19","nome":"Calça Éden","cat":"Calças","tec":"Viscose com poliamida, modelagem reta","foto":"../img/p31_0.jpg","look":"Éden","cores":[]},
"agatha-regata":{"num":"20","nome":"Regata Ágatha","cat":"Regatas","tec":"Crepe Patu com aplicação de renda chantilly","foto":"../img/p32_0.jpg","look":"Ágatha","cores":[]},
"agatha-calca":{"num":"21","nome":"Calça Ágatha","cat":"Calças","tec":"Crepe Patu, modelagem bootcut","foto":"../img/p33_0.jpg","look":"Ágatha","cores":[]},
"bony-corset":{"num":"22","nome":"Corset Bony","cat":"Corsets","tec":"Linho todo bordado","foto":"../img/p34_0.jpg","look":"Bony","cores":[]},
"bony-short":{"num":"23","nome":"Short Saia Bony","cat":"Shorts","tec":"Linho todo bordado, forrado","foto":"../img/p35_0.jpg","look":"Bony","cores":[]},
"alba-cropped":{"num":"24","nome":"Cropped Alba","cat":"Croppeds","tec":"Alfaiataria Genova com toque aveludado, ombro só","foto":"../img/p36_0.jpg","look":"Alba","cores":["Branco"]},
"alba-calca":{"num":"25","nome":"Calça Alba","cat":"Calças","tec":"Alfaiataria Genova com toque aveludado, modelagem reta","foto":"../img/p37_0.jpg","look":"Alba","cores":["Branco"]},
"ramona-regata":{"num":"26","nome":"Regata Ramona","cat":"Regatas","tec":"Algodão com elastano, peplum","foto":"../img/p39_0.jpg","look":"Ramona","cores":[]},
"ramona-calca":{"num":"27","nome":"Calça Ramona","cat":"Calças","tec":"Jeans com elastano, modelagem bootcut","foto":"../img/p40_0.jpg","look":"Ramona","cores":[]},
"monaco-camisa":{"num":"28","nome":"Camisa Mônaco","cat":"Blusas e camisas","tec":"Viscose maquinetada com poliamida, todo duplo","foto":"../img/p41_0.jpg","look":"Mônaco","cores":["Branco"]},
"monaco-cropped":{"num":"29","nome":"Cropped Mônaco","cat":"Croppeds","tec":"Viscose maquinetada com poliamida","foto":"../img/p44_0.jpg","look":"Mônaco","cores":["Branco"]},
"monaco-short":{"num":"30","nome":"Short Mônaco","cat":"Shorts","tec":"Viscose maquinetada com poliamida, forrado","foto":"../img/p45_0.jpg","look":"Mônaco","cores":["Branco"]},
"helo-body":{"num":"31","nome":"Body Helô","cat":"Macacão e body","tec":"Poliamida duplo com aplicação de touch","foto":"../img/p47_0.jpg","look":"Helô","cores":[]},
"helo-saia":{"num":"32","nome":"Saia Helô","cat":"Saias","tec":"Jeans 100%, modelagem tubular midi","foto":"../img/p48_0.jpg","look":"Helô","cores":[]},
"eloise-blusa":{"num":"33","nome":"Blusa Eloise","cat":"Blusas e camisas","tec":"Cotton com sobreposição de tule","foto":"../img/p50_0.jpg","look":"Eloise","cores":[]},
"eloise-calca":{"num":"34","nome":"Calça Eloise","cat":"Calças","tec":"Jeans 100%, modelagem barrel","foto":"../img/p51_0.jpg","look":"Eloise","cores":[]},
"clarice-regata":{"num":"35","nome":"Regata Clarice","cat":"Regatas","tec":"Alfaiataria de média gramatura com elastano","foto":"../img/p53_0.jpg","look":"Clarice","cores":[]},
"clarice-calca":{"num":"36","nome":"Calça Clarice","cat":"Calças","tec":"Alfaiataria de média gramatura, modelagem reta","foto":"../img/p54_0.jpg","look":"Clarice","cores":[]},
"isadora":{"num":"37","nome":"Vestido Isadora","cat":"Vestidos","tec":"Crepe com toque de seda, forrado, com tassel","foto":"../img/p55_0.jpg","look":"Isadora","cores":[]},
"valentina":{"num":"38","nome":"Vestido Valentina","cat":"Vestidos","tec":"Crepe com toque de seda, forrado, longuete","foto":"../img/p58_0.jpg","look":"Valentina","cores":[]}
};
const CHAVE = 'celebrate-sacola';
const ZAP = '553132843022';
const VENDEDORAS = [
{nome:'Ana', zap:'553192797779', tel:'(31) 9279-7779'},
{nome:'Rose', zap:'553192650269', tel:'(31) 9265-0269'},
{nome:'Alessandra', zap:'553197216616', tel:'(31) 9721-6616'}
];
let vendedora = 0;
try { const vv = parseInt(localStorage.getItem('celebrate-vendedora'), 10); if (vv >= 0 && vv < VENDEDORAS.length) vendedora = vv; } catch (e) {}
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
lista.innerHTML = '<p class="sacola-vazia">Sua sacola está vazia. Escolha as peças na coleção.</p>';
} else {
lista.innerHTML = ids.map(id => {
const p = PECAS[id];
return '<div class="item">' +
'<img src="' + p.foto + '" alt="' + p.nome + '">' +
'<div><p class="item-nome">Nº ' + p.num + ' · ' + p.nome + '</p><p class="item-cat">' + p.cat + '</p>' +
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
montarVendedoras();
atualizarVendedoras();
}
function msgPedido() {
const v = VENDEDORAS[vendedora];
const linhas = Object.keys(sacola).map(id => '• Nº ' + PECAS[id].num + ' · ' + PECAS[id].nome + ' (' + sacola[id] + 'x)');
const n = contar();
return 'Olá, ' + v.nome + '! Vim pela lojinha da cápsula Celebrate e quero encomendar:\n' + linhas.join('\n') +
'\n\nSão ' + n + (n === 1 ? ' peça' : ' peças') + '. Gostaria de solicitar o preço das peças e saber os tamanhos disponíveis.';
}
function linkPedido() { return 'https://wa.me/' + VENDEDORAS[vendedora].zap + '?text=' + encodeURIComponent(msgPedido()); }
function montarVendedoras() {
const btn = document.getElementById('btn-finalizar');
if (!btn || document.getElementById('vend-escolha')) return;
const pe = document.querySelector('.sacola-pe') || btn.parentNode;
const box = document.createElement('div');
box.id = 'vend-escolha';
box.style.cssText = 'margin:0 0 14px';
box.innerHTML = '<p style="margin:0 0 8px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7a6a6c">Enviar para a vendedora</p>' +
'<div style="display:flex;gap:8px;flex-wrap:wrap">' +
VENDEDORAS.map((v, i) => '<button type="button" class="vend-chip" data-vend="' + i + '">' + v.nome + '</button>').join('') +
'</div><p id="vend-nota" style="margin:8px 0 0;font-size:12px;line-height:1.4;color:#7a6a6c"></p>';
pe.insertBefore(box, btn);
}
function atualizarVendedoras() {
const v = VENDEDORAS[vendedora];
$$('.vend-chip').forEach(function (b) {
const on = Number(b.dataset.vend) === vendedora;
b.setAttribute('aria-pressed', String(on));
b.style.cssText = 'font:inherit;font-size:13px;padding:8px 16px;border-radius:999px;cursor:pointer;border:1px solid #2a1719;' +
(on ? 'background:#2a1719;color:#fff' : 'background:transparent;color:#2a1719');
});
const nota = document.getElementById('vend-nota');
if (nota) nota.textContent = 'A mensagem vai para o WhatsApp da ' + v.nome + ' · ' + v.tel;
}
function abrirSacola() { $('#sacola').classList.add('aberta'); render(); }
function fecharSacola() { $('#sacola').classList.remove('aberta'); render(); }
function abrirDetalhe(id) {
const p = PECAS[id];
$('#detalhe-img').src = p.foto;
$('#detalhe-img').alt = p.nome;
$('#detalhe-cat').textContent = p.cat + ' · Nº ' + p.num + ' · Look ' + p.look;
$('#detalhe-nome').textContent = p.nome;
$('#detalhe-tec').textContent = p.tec;
$('#detalhe-cor').textContent = p.cores && p.cores.length ? 'Cor: ' + p.cores.join(' / ') : '';
$('#detalhe-add').dataset.add = id;
$('#detalhe-zap').href = 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent('Olá! Queria saber mais sobre a peça Nº ' + p.num + ' · ' + p.nome + ' da cápsula Celebrate.');
$('#detalhe').classList.add('aberta');
}
function fecharDetalhe() { $('#detalhe').classList.remove('aberta'); }
function copiarLink() {
if (navigator.clipboard) {
navigator.clipboard.writeText(location.href).then(() => aviso('Link copiado')).catch(() => aviso('Copie o endereço da página'));
} else {
aviso('Copie o endereço da página');
}
}
function compartilhar() {
const dados = { title: 'Cápsula Celebrate · Simone Lit', text: 'A cápsula Celebrate da Simone Lit', url: location.href };
if (navigator.share) {
navigator.share(dados).catch(copiarLink);
return;
}
copiarLink();
}
document.addEventListener('click', function (ev) {
const t = ev.target.closest('[data-add],[data-abrir],[data-mais],[data-menos],[data-tirar],[data-filtro]');
if (!t) return;
if (t.dataset.add) { addItem(t.dataset.add); if (t.id !== 'detalhe-add') fecharDetalhe(); }
else if (t.dataset.abrir) abrirDetalhe(t.dataset.abrir);
else if (t.dataset.mais) mudarQtd(t.dataset.mais, 1);
else if (t.dataset.menos) mudarQtd(t.dataset.menos, -1);
else if (t.dataset.tirar) tirar(t.dataset.tirar);
else if (t.dataset.filtro) {
const f = t.dataset.filtro;
$$('.filtro').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filtro === f)));
$$('.peca').forEach(c => { c.style.display = (f === 'todas' || c.dataset.cat === f) ? '' : 'none'; });
}
});
document.addEventListener('click', function (ev) {
const c = ev.target.closest('[data-vend]');
if (!c) return;
vendedora = Number(c.dataset.vend);
try { localStorage.setItem('celebrate-vendedora', String(vendedora)); } catch (e) {}
atualizarVendedoras();
});
$('#abrir-sacola').addEventListener('click', abrirSacola);
$('#fechar-sacola').addEventListener('click', fecharSacola);
$('#sacola-fundo').addEventListener('click', fecharSacola);
$('#fechar-detalhe').addEventListener('click', fecharDetalhe);
$('#detalhe-fundo').addEventListener('click', fecharDetalhe);
$('#btn-finalizar').addEventListener('click', function () { window.open(linkPedido(), '_blank', 'noopener'); });
$('#btn-compartilhar').addEventListener('click', compartilhar);
$('#btn-compartilhar-2').addEventListener('click', compartilhar);
const b2 = $('#abrir-sacola-2');
if (b2) b2.addEventListener('click', abrirSacola);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fecharSacola(); fecharDetalhe(); } });
render();
