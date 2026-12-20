const mc=V[40][4],splitPoint=mc.findIndex(x=>x[0]==='18');
if(mc[splitPoint+1][0]==='20'){
 const [,txt,mask,g]=mc[splitPoint],at=txt.indexOf('Porém Jesus'),n=txt.slice(0,at).replace(/\s/g,'').length;
 if(at>0)mc.splice(splitPoint,1,['18',txt.slice(0,at).trim(),mask.slice(0,n),g],['19',txt.slice(at),mask.slice(n),g])
}
function migrate(s){
 if(s.r10||!Array.isArray(s.pos)||!s.notes)return;
 const move=([k,c,i])=>[k,c,i+(k===40&&c===4&&i>splitPoint?1:0)];
 s.pos=move(s.pos);s.notes=Object.fromEntries(Object.entries(s.notes).map(([k,v])=>[move(k.split(',').map(Number)).join(','),v]));s.r10=true
}
function mast(k){
 let [label,title]=titles[k];
 return `<div class="mast"><svg viewBox="0 0 108 23" aria-hidden="true"><defs><g id="twig"><path d="M54 21Q32 20 8 6" fill="none" stroke="currentColor"/><path d="M19 12Q12 1 3 4Q9 11 19 12M29 16Q28 6 18 3Q20 12 29 16M42 20Q40 9 32 7Q33 15 42 20M19 12Q9 10 7 17Q14 18 19 12M32 17Q21 14 17 22Q28 22 32 17"/></g></defs><use href="#twig"/><use href="#twig" transform="translate(108 0) scale(-1 1)"/></svg><div>${esc(label)}</div><h1>${esc(title)}</h1></div>`
}
function studyBox(k,c){
 const [label,text]=studies[[k+1,c+1]];
 return `<aside class="studybox"><b>ESTUDO　／　${esc(label)}</b><div>${esc(text)}</div></aside>`
}
function showStudy(){let [k,c]=state.pos;$('pop').innerHTML=studyBox(k,c)+btn('Fechar','closePop()');$('pop').showModal()}
function unit(v,n){
 const [k,c]=state.pos,h=headings[[k+1,c+1,v[0]]],last=n===V[k][c].length-1;
 const ps=k===18&&({0:'PRIMEIRO · Salmos 1 a 41',41:'SEGUNDO · Salmos 42 a 72',72:'TERCEIRO · Salmos 73 a 89',89:'QUARTO · Salmos 90 a 106',106:'QUINTO · Salmos 107 a 150'})[c];
 return '<section class="unit">'+(!c&&!n?mast(k):'')+(!n&&ps?'<div class="ps">LIVRO '+ps+'</div>':'')+(h?'<h3 class="rubric">'+esc(h[0])+'</h3>'+(h[1]?'<div class="parallel">'+esc(h[1])+'</div>':''):'')+verseHTML(v,n)+(last?studyBox(k,c)+(c===V[k].length-1?btn('As três orações de '+B[k].name,'prayer('+k+')'):'')+(k===65&&c===21?btn('Harpa Cristã · 640 hinos','hymnBook()'):''):'')+'</section>'
}
function overview(k){
 const [meta,...parts]=introductions[k];
 return '<p class="meta">'+esc(meta.join(' · '))+'</p>'+parts.map(([name,key,...lines],i)=>'<details><summary>'+(i?'Guia de estudo':'História e contexto')+'</summary><h2>'+esc(name)+'</h2><small>'+esc(key)+'</small>'+lines.map(x=>'<p class="reader">'+esc(x)+'</p>').join('')+'</details>').join('')+btn('Antes de ler · Meu caderno','journal('+(k+23)+')')
}
function prayerLord(){page('pray',btn('‹ Orações','prayer(state.pos[0])')+'<article class="lord"><small>Mateus 6,9–13 · Bíblia Livre</small><h1>Pai Nosso</h1><div class="reader">'+esc(ourFather).replaceAll('\n','<br>')+'</div></article>'+btn('Diário espiritual','journal(89)'))}
function memory(i=0){
 const [name,rows]=guides[i];
 page('study',btn('‹ Estudos',"go('study')")+'<h1>Leitura e memória</h1><select aria-label="Tema ou plano" onchange="memory(+this.value)">'+guides.map(([t,a],j)=>'<option '+(i===j?'selected':'')+' value="'+j+'">'+(j<15?'Ajuda':a.length+' dias')+' · '+esc(t)+'</option>').join('')+'</select><h2>'+esc(name)+'</h2>'+rows.map(([d,r,k,c,v],j)=>'<div class="row">'+(i>=15?'<input style="width:24px;flex:none" aria-label="Dia '+(j+1)+' concluído" type="checkbox" '+(state.memory?.[i+','+j]?'checked':'')+' onchange="(state.memory??={})[\''+i+','+j+'\']=this.checked;store()">':'')+card(i>=15?'Dia '+(j+1):r,d,'read('+[k,c,Math.max(0,V[k][c].findIndex(x=>x[0]===v))]+')')+'</div>').join(''))
}
function chronology(){page('study',btn('‹ Estudos',"go('study')")+'<h1>Linha do tempo</h1>'+timeline.map(([t,r],i)=>card(t,r,'read('+[0,0,1,5,9,10,11,14,41,40,39,43][i]+','+[0,11,13,2,4,11,24,0,1,0,27,1][i]+')')).join(''))}
function journal(i=89){
 const all=[...journals,...B.map(b=>['Antes de ler',b.name,['O que já conheço deste livro?','Uma pergunta que levo para a leitura','Uma passagem para guardar']]),['Diário espiritual','Minha leitura',['Data','Passagem','O que aprendi hoje?','Meu compromisso','Motivos de gratidão']],['Dedicatória','Esta Bíblia pertence a',['Nome','Dedicatória','Data']],['Memórias de fé','Minha caminhada',['Lugar ou ocasião','Data','O que desejo guardar desta caminhada']],...notePads];
 const [sub,t,fields]=all[i];
 page('saved',btn('‹ Meu espaço',"go('saved')")+'<h1>Meu caderno</h1><select aria-label="Folha" onchange="journal(+this.value)">'+all.map(([a,b],j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+esc(a+' · '+b)+'</option>').join('')+'</select><article><small>'+esc(sub)+'</small><h2>'+esc(t)+'</h2>'+fields.map((f,j)=>'<label>'+esc(f)+'<textarea maxlength=5000 rows=3 oninput="(state.journal??={})[\''+i+','+j+'\']=this.value;store()">'+esc(state.journal?.[i+','+j]||'')+'</textarea></label>').join('')+'</article><p>Salvo neste navegador. Use Exportar dados para guardar uma cópia.</p>')
}
const originals=[14, 94, 162, 214, 282, 342, 384, 428, 442, 496, 542, 594, 644, 694, 752, 774, 802, 822, 872, 976, 1018, 1038, 1052, 1132, 1218, 1232, 1310, 1338, 1356, 1368, 1384, 1394, 1404, 1418, 1428, 1438, 1450, 1460, 1480, 1492, 1546, 1582, 1638, 1682, 1738, 1766, 1794, 1816, 1830, 1844, 1856, 1868, 1880, 1890, 1904, 1916, 1926, 1936, 1960, 1972, 1986, 1998, 2010, 2018, 2026, 2036];
let localPDF='';
function pdfGuide(i=0){
 const opts=[['Capa',1],['Sumário',6],['Guia de leitura e cores',8],['Antigo Testamento',9],['Novo Testamento',1488],...B.map((b,k)=>[b.name,originals[k]+1]),['Pai Nosso',2071],['Harpa Cristã',2072],['Leitura e memória',2727],['Galeria de personagens',2803],['Índice de personagens',3043],['Atlas bíblico',3047],['Dicionário ampliado',3079],['Memórias de fé',3095],['Contracapa',3096]];
 page('study',btn('‹ Estudos',"go('study')")+'<h1>Edição original A5</h1><article><small>Revisão 10 · 3.096 páginas</small><p>Escolha o PDF da Revisão 10 salvo neste aparelho. Ele permanece no seu dispositivo. Ao fechar o aplicativo, selecione o arquivo novamente.</p><input type="file" aria-label="Selecionar PDF" accept="application/pdf,.pdf" onchange="attachPDF(this.files[0])"><p id="localStatus" role="status"></p><select aria-label="Ir para a seção" onchange="setPDFPage(this.value)">'+opts.map(([name,p],j)=>'<option value="'+p+'" '+(j===i?'selected':'')+'>'+esc(name)+' · pág. '+p+'</option>').join('')+'</select><p><a id="openPDF" target="_blank" rel="noopener" hidden style="color:var(--fg);font-weight:bold">Abrir PDF ↗</a></p><p>Se o seu leitor abrir na capa, use o número de página indicado acima.</p></article>');
 setPDFPage(opts[i][1])
}
function setPDFPage(p){$('openPDF').hidden=!localPDF;if(localPDF)$('openPDF').href=localPDF+'#page='+Number(p)}
async function attachPDF(f){
 if(!f)return;
 if(!f.name.toLowerCase().endsWith('.pdf')||await f.slice(0,5).text()!=='%PDF-'||f.type&&f.type!=='application/pdf'){toast('Selecione um arquivo PDF.');return}
 if(localPDF)URL.revokeObjectURL(localPDF);
 localPDF=URL.createObjectURL(f);$('localStatus').textContent=f.size===148962684?'PDF selecionado.':'Confira a edição. A paginação pode ser diferente.';
 setPDFPage(document.querySelector('select[aria-label="Ir para a seção"]').value)
}
