const $=x=>document.getElementById(x),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
let state={pos:[0,0,0],size:20,night:false,notes:{},started:false},screenKey='',timer,voiceId=0,book=0,offset=0,results=[];
try{Object.assign(state,JSON.parse(localStorage.getItem('jornada-pages-'+new URL('.',location.href).pathname))||{})}catch{}
migrate(state);
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2400)}
function store(){try{localStorage.removeItem('jb-moved-v1');localStorage.setItem('jornada-pages-'+new URL('.',location.href).pathname,JSON.stringify(state));return true}catch{toast('Dados mantidos só nesta sessão');return false}}
function style(){document.body.classList.toggle('dark',state.night);document.body.style.setProperty('--size',state.size+'px')}
function theme(){state.night=!state.night;style();store()}
function resize(n){state.size=Math.min(34,Math.max(16,state.size+n));style();store()}
const ref=([k,c,i])=>B[k].name+' '+(c+1)+':'+V[k][c][i][0], card=(a,b,f)=>'<button class=card onclick="'+f+'"><small>'+esc(a)+'</small>'+esc(b)+'</button>',btn=(a,f)=>'<button onclick="'+f+'">'+a+'</button>',select=(k,f)=>'<select aria-label="Livro" onchange="'+f+'">'+B.map((x,i)=>'<option value="'+i+'" '+(k===i?'selected':'')+'>'+x.name+'</option>').join('')+'</select>';
const tabs=[['home','Início','M3 11 12 3 21 11V21H15V14H9V21H3Z'],['books','Bíblia','M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21'],['pray','Orações','M12 21L3 12C-2 4 8 1 12 7C16 1 26 4 21 12Z'],['study','Estudos','M3 6L12 2 21 6 12 10Z M3 11L12 15 21 11 M3 16L12 20 21 16'],['saved','Salvos','M5 3H19V21L12 16 5 21Z']];
function page(k,t){reading=false;document.body.classList.remove("reading");stop();screenKey=k;$('main').innerHTML=t+'<footer>Feito Por Jose Willame · Edição gratuita · 1.8.1<br><button onclick="installInfo()">Instalação e offline</button> <button onclick="go(\'about\')">Créditos e privacidade</button></footer>';$('nav').innerHTML=tabs.map(([id,title,path])=>`<button class="${k===id?'active':''}" onclick="go('${id}')"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="${path}"/></svg>${title}</button>`).join('');scrollTo(0,0)}
function go(k){originProfile=null;
const [b,c,i]=state.pos;
if(k==='home'){
let day=Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000),a=high[day%high.length],w=V[a[0]][a[1]][a[2]][1];
page(k,`<div class=hero><img src="${esc(edition.images.cover||C)}" alt="Capa da Bíblia Sagrada"><div><small>Estudo e oração</small><h1>${esc(edition.title||"Bíblia Sagrada")}</h1><p>${ref(state.pos)}</p><button onclick="read(...state.pos)">${state.started?'Continuar leitura':'Começar leitura'} →</button></div></div>${edition.notice?'<article><small>Aviso</small><p>'+esc(edition.notice)+'</p></article>':''}<button class="discover" onclick="go('books')"><img src="${thumb(b)}" alt=""><span>Livros da Bíblia<small>66 livros · Antigo e Novo Testamentos</small></span><b>›</b></button><div class=shelf17><button onclick="hymnBook()">♫ Harpa Cristã</button><button onclick="atlasMenu()">Atlas ilustrado</button></div>${summaryPlan()}<div class=row><h2>Personagens</h2><button onclick="gallery()">Ver todos</button></div><div class=rail>${tiles([7,0,2,3,5,6,1,4])}</div><article class=feature><small>Versículo do dia</small><p class=quote>${esc(w)}</p>${btn(ref(a)+' →','read('+a+')')}</article><div class=columns>${card('66 livros','Buscar na Bíblia',"go('books')")}${card('198 orações','Orar agora',"go('pray')")}${card('Galileia','Mapa ilustrado','atlas(0)')}${card('56 verbetes','Dicionário','dict()')}</div>`)}
if(k==='books'){page(k,'<small>Biblioteca ilustrada</small><h1>Livros da Bíblia</h1><input type=search id=q placeholder="Livro, palavra ou João 3:16" aria-label="Buscar na Bíblia" oninput="search()"><div class=switches id=choices></div><div id=list></div>');shelf(shelfMode)}
if(k==='pray')prayer(b);
if(k==='study')studyHome();
if(k==='saved'){let keys=Object.keys(state.notes).reverse();page(k,'<h1>Meu espaço</h1><button class="full" onclick="hymnBook(true)">★ Hinos favoritos</button><button class="full" onclick="journal()">Meu caderno · Diário espiritual</button><button class="full" onclick="transfer()">Transferir minha leitura →</button>'+summaryPlan()+''+card('Retomar leitura',ref(state.pos),'read(...state.pos)')+`<div class=tools><button onclick="backup()">Exportar dados</button><button onclick="$('importer').click()">Importar dados</button><input hidden id=importer type=file accept=.json onchange="restore(this.files[0])"></div><h2>Favoritos e notas</h2>`+(keys.map(id=>{let a=id.split(',').map(Number);return card(ref(a),state.notes[id]||V[a[0]][a[1]][a[2]][1],'read('+id+')')}).join('')||'Toque em um versículo para guardar uma nota ou adicioná-lo aos favoritos.'))}
if(k==='about')page(k,'<h1>Sobre a edição</h1><article>Feito Por Jose Willame · Edição gratuita. Harpa Cristã • 640 hinos. Letras organizadas por Daniel Liberato da Silva, com revisão da coleção. A licença do texto bíblico não abrange o hinário. O coro aparece uma vez e pode ser repetido entre as estrofes.<p>Bíblia Livre © 2018 Diego Santos, Mario Sérgio e Marco Teles. <a href="https://ebible.org/porbr2018/copyright.htm">Fonte</a> · <a href="https://creativecommons.org/licenses/by/3.0/br/">CC BY 3.0 Brasil</a>. Texto adaptado da revisão 10, com ajustes de grafia, numeração, espaços, emendas em Nm 16,33, Jz 20,42, 2Sm 16,2 e Pv 23,25 e omissão de notas. Há trechos incompletos na fonte, como Lucas 14,4–5. A ausência de texto em Atos 28,29 foi indicada na edição. As cores, estudos e orações são editoriais. Mapas esquemáticos sem escala.</p>Notas e progresso ficam neste navegador quando o armazenamento está disponível. Limpar dados ou mudar de aparelho pode causar perda. A narração usa a voz do dispositivo, que pode depender de serviços externos.</article>')
}
const high=[];V.forEach((b,k)=>b.forEach((c,j)=>c.forEach((v,i)=>{if(v[3])high.push([k,j,i])})));
let shelfMode=0;
async function shareBible(){let url=new URL('.',location.href).href;try{if(navigator.share)await navigator.share({title:'Jornada Bíblica',url});else{await navigator.clipboard.writeText(url);$('supportStatus').textContent='Link copiado'}}catch(e){if(e.name!=='AbortError')$('supportStatus').textContent=url}}
function thumb(k){return 'mini/'+B[k].id+'.webp'}
function art(k){return 'livros/'+B[k].id+'.webp'}
function volume(k){let b=B[k];return `<button class="volume" onclick="chapters(${k})"><div><img loading="lazy" decoding="async" src="${thumb(k)}" alt=""><b>${String(k+1).padStart(2,'0')}</b></div><strong>${esc(b.name)}</strong><small>${b.count} ${b.count===1?'capítulo':'capítulos'}</small></button>`}
function shelf(n){
 shelfMode=n;
 $('q').value='';
 $('choices').innerHTML=['Todos','Antigo','Novo'].map((t,i)=>`<button aria-pressed="${i===n}" onclick="shelf(${i})">${t}</button>`).join('');
 search()
}
function collection(){
 return [1,2].filter(i=>!shelfMode||i===shelfMode).map(i=>`<div class="shelfHead"><h2>${i===1?'Antigo':'Novo'} Testamento</h2><small>${i===1?39:27} livros</small></div><div class="shelf">${B.map((b,k)=>(k<39)===(i===1)?volume(k):'').join('')}</div>`).join('')
}

function search(){
let q=norm($('q').value).replace(/\s+/g,' '),t='';
$('choices').hidden=!!q;$('choices').style.display=q?'none':'flex';
if(!q){$('list').innerHTML=collection();return}
let m=q.match(/^(.+?)\s*(\d+)(?:[:,.](\d+))?$/);results=[];
B.forEach((b,k)=>{let names=[b.name,b.short].map(norm);if(m){if((m[1].trim()==='jo'?k===(($('q').value.toLowerCase().includes('jó'))?17:42):names.includes(m[1].trim()))){let c=+m[2]-1;V[k][c]?.forEach((v,i)=>{if(!m[3]||v[0]===m[3])results.push([k,c,i])})}}else{if(names[0].includes(q))t+=volume(k);if(q.length>=2)V[k].forEach((c,j)=>c.forEach((v,i)=>{if(norm(v[1]).includes(q))results.push([k,j,i])}))}});
$('list').innerHTML=(t?'<div class=shelf>'+t+'</div>':'')+'<p>'+results.length+' versículo(s)</p><div id=hits></div>';offset=0;more()
}
function more(){let t=results.slice(offset,offset+25).map(a=>card(ref(a),V[a[0]][a[1]][a[2]][1],'read('+a+')')).join('');offset+=25;$('next')?.remove();$('hits').insertAdjacentHTML('beforeend',t+(offset<results.length?'<button id=next onclick="more()">Mostrar mais</button>':''))}
function meditate(){page('study',btn('‹ Estudos',"go('study')")+'<h2>Versículos para meditar</h2><div id=hits></div>');results=high;offset=0;more()}
function chapters(k){page('books',btn('‹ Livros',"go('books')")+mast(k)+select(k,'chapters(+this.value)')+'<img class=panorama alt="" src="'+art(k)+'">'+(edition.books[k]?'<article style="white-space:pre-wrap"><small>Introdução</small><p>'+esc(edition.books[k])+'</p></article>':'')+'<button class="opening17" onclick="coverView('+k+')"><img loading="lazy" src="acervo/c'+k+'.jpg" alt=""><span><small>REVISÃO 10</small>Abertura ilustrada</span><b>›</b></button>'+overview(k)+btn('Ver no PDF','pdfGuide('+(k+5)+')')+'<h2>Capítulos</h2><div class=grid>'+V[k].map((_,j)=>btn(j+1,'read('+k+','+j+')')).join('')+'</div>'+card('Oração',B[k].name,'prayer('+k+')'))}
function colored([n,w,c,g]){
let html='',j=0,r=false;
for(let x of w){if(!/\s/.test(x)){let on=c[j++]==='1';if(on!==r){html+=on?'<span class=red>':'</span>';r=on}}html+=esc(x)}
if(r)html+='</span>';return '<sup>'+n+'</sup> '+(g?'<mark>'+html+'</mark>':html)
}
let faces=[],current=0,filter='',testament=0,reading=false,backScroll=0,resizeTimer;
function tiles(indices){return indices.map(i=>`<button class="portrait" onclick="profile(${i})"><img loading="lazy" src="${people[i][2]}" alt=""><span>${esc(people[i][0])}</span></button>`).join('')}
function gallery(restore=false){
page('study',btn('‹ Estudos',"go('study')")+'<h1>Personagens</h1><input type=search aria-label="Pesquisar personagem" id=person placeholder="Pesquise por nome" oninput="filter=this.value;drawGallery()"><div class=tools id=filters></div><small id=total></small><div class=gallery id=people></div>');
$('person').value=filter;drawGallery();if(restore)scrollTo(0,backScroll)
}
function drawGallery(){
const ids=people.map((_,i)=>i).filter(i=>(!testament||(testament===1?oldCovenant(i):!oldCovenant(i)))&&norm(people[i][0]).includes(norm(filter))).sort((a,b)=>people[a][0].localeCompare(people[b][0],'pt-BR'));
$('filters').innerHTML=['Todos','Antigo','Novo'].map((t,i)=>`<button class="${testament===i?'active':''}" onclick="testament=${i};drawGallery()">${t}</button>`).join('');
$('total').textContent=ids.length+' de '+people.length;$('people').innerHTML=ids.length?tiles(ids):'Nenhum nome encontrado.'
}
function profile(i,step=false){
if(!step)backScroll=$('people')?window.scrollY:0;
let [name,title,pic,desc,sections,reflection]=people[i];
page('study','<div class=row>'+btn('‹ Galeria','gallery(true)')+btn('Ampliar retrato','portrait('+i+')')+'</div><br><div class=bio><img src="'+pic+'" alt="'+esc(name)+'"><div><small>'+(oldCovenant(i)?'Antigo':'Novo')+' Testamento</small><h1>'+esc(name)+'</h1><p>'+esc(title)+'</p></div></div><article>'+(desc?'<small>'+esc(desc)+'</small>':'')+sections.map(([head,body])=>{let m=head.match(/^(.*?)\s+((?:[123]\s*)?\p{L}+)\s+(\d+)(?:[,.:](\d+))?[^\s]*$/u),link='';
if(m){let b=({Jo:42,Ed:14,Et:16,Fm:56})[m[2]]??B.findIndex(x=>[norm(x.name),norm(x.short)].includes(norm(m[2]).replace(/ /g,''))||norm(x.name)===norm(m[2])),c=+m[3]-1,j=V[b]?.[c]?.findIndex(x=>x[0]===(m[4]||'1'));if(j>=0){link=btn(esc(head.slice(m[1].length))+' ↗','openPassage('+[i,b,c,j]+')');head=m[1]}}
return '<div class=section><h2>'+esc(head)+'</h2>'+link+'<p class=reader>'+esc(body)+'</p></div>'}).join('')+'</article>'+(reflection?'<article class=feature><small>Para refletir</small><p class=quote>'+esc(reflection)+'</p></article>':'')+'<div class=row>'+btn('‹ Anterior','profile('+sibling(i,-1)+',true)')+btn('Próximo ›','profile('+sibling(i,1)+',true)')+'</div>')
}
function portrait(i){$('pop').innerHTML=btn('Fechar','closePop()')+'<img src="'+people[i][2]+'" alt="Retrato artístico">';$('pop').showModal()}
let originProfile=null;
function openPassage(i,b,c,j){originProfile=i;read(b,c,j)}
function read(k,c,i=0){
state.pos=[k,c,i];state.started=true;store();
page('books',`<div class=book><div class=row>${btn(originProfile===null?'Início':'Perfil',originProfile===null?"go('home')":"profile("+originProfile+",true)")}${btn(esc(B[k].name)+' '+(c+1)+' ▾','chapters('+k+')')}${btn('◐','theme()')}</div><div class=tools>${btn('A−','resize(-2);layout()')}${btn('A+','resize(2);layout()')}<button id=voice onclick="audioPanel()">▷ Ouvir</button>${btn(state.flow?'Páginas':'Rolar','state.flow=!state.flow;read(...state.pos)')}${btn('Estudo','showStudy()')}${btn('Orar','prayer('+k+')')}</div><div hidden id=player><div class="row sound"><button onclick="seek(-1)">‹</button><b id=now></b><button onclick="seek(1)">›</button><button onclick="stop();layout()">Parar</button></div></div><div class=stage id=stage><div id=sheet class=sheet><div class=folio><small>${esc(B[k].name)}</small><small>Cap. ${c+1}</small></div><div id=verses class=reader></div></div></div><div class=turnbar><button id=prev aria-label="Voltar página" onclick="turn(-1)">‹</button><div><span id=counter></span><progress id=progress></progress></div><button id=nextPage aria-label="Avançar página" onclick="turn(1)">›</button></div><div class="row hint"><button onclick="plan()">Meu plano</button>Deslize para virar<button id=done onclick="chapterDone()">${hasRead(state.pos)?'✓ Lido':'Concluir'}</button></div></div>`);
document.body.classList.add('reading');reading=true;layout();
let point=null;
$('sheet').ontouchstart=e=>{point=e.touches.length===1?e.touches[0]:null};
$('sheet').ontouchend=e=>{if(!point)return;let dx=e.changedTouches[0].clientX-point.clientX,dy=e.changedTouches[0].clientY-point.clientY;point=null;if(Math.abs(dx)>55&&Math.abs(dx)>1.6*Math.abs(dy))turn(dx<0?1:-1)}
}
function verseHTML(v,n){return `<div class=verse id=v${n} role=button tabindex=0 onclick="openVerse(${n})" onkeydown="if(event.key==='Enter')openVerse(${n})">${n===0?'<span class="chapterNo">'+(state.pos[1]+1)+'</span>'+colored(v).replace(/^<sup>1<\/sup> /,''):colored(v)}${Object.hasOwn(state.notes,[state.pos[0],state.pos[1],n])?' ★':''}</div>`}
function layout(){
if(!reading)return;
let [k,c,i]=state.pos,chapter=V[k][c],box=$('verses');box.classList.toggle('continuous',state.flow===true);box.innerHTML=chapter.map(unit).join('');
faces=[0];if(!state.flow){
let available=$('sheet').clientHeight-box.offsetTop-20,used=0;
Array.from(box.children).forEach((v,n)=>{let h=v.getBoundingClientRect().height;if(used&&used+h>available){faces.push(n);used=0}used+=h})
}
current=faces.filter(n=>n<=i).length-1;displayFace()
}
function displayFace(){
let [k,c,i]=state.pos,chapter=V[k][c],a=faces[current],b=faces[current+1]??chapter.length;
$('verses').innerHTML=chapter.slice(a,b).map((v,n)=>unit(v,n+a)).join('');
$('sheet').scrollTop=0;$('v'+i)?.classList.add('selected');
$('counter').textContent=state.flow?'Capítulo '+(c+1)+' de '+V[k].length:'Página '+(current+1)+' de '+faces.length+' · Cap. '+(c+1);
$('progress').max=state.flow?V[k].length:faces.length;$('progress').value=state.flow?c+1:current+1;
$('prev').disabled=!k&&!c&&!current;$('nextPage').disabled=k===65&&c===V[k].length-1&&current===faces.length-1;
if(state.flow&&i)$('v'+i).scrollIntoView({block:'center'})
}
function turn(d){
if(!reading||$('pop').open||$(d>0?'nextPage':'prev').disabled)return;
stop();let old=$('sheet').cloneNode(true);old.removeAttribute('id');old.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));old.inert=true;old.classList.add('ghost');
let [k,c]=state.pos;
if(current+d>=0&&current+d<faces.length){current+=d;state.pos[2]=faces[current];store();displayFace()}
else{c+=d;if(c<0){k--;c=V[k].length-1}else if(c===V[k].length){k++;c=0}read(k,c,d<0&&!state.flow?V[k][c].length-1:0)}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&old.animate){
$('stage').append(old);let el=d>0?old:$('sheet');if(d<0){old.style.zIndex='0';el.style.zIndex='1'}
let frames=[{transform:'rotateY(0)',filter:'brightness(1)'},{transform:'rotateY(-48deg)',filter:'brightness(.83)'},{transform:'rotateY(-96deg)',filter:'brightness(.65)'}];
let anim=el.animate(frames.map(x=>({...x,transformOrigin:'left center'})),{duration:365,direction:d>0?'normal':'reverse',easing:'ease-in-out'});anim.onfinish=()=>{old.remove();el.style.zIndex=''}
}}
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(layout,130)});
window.addEventListener('keydown',e=>{if(reading&&['ArrowRight','ArrowLeft'].includes(e.key))turn(e.key==='ArrowRight'?1:-1)});
function mark(i){if(!$('v'+i)){current=faces.filter(x=>x<=i).length-1;state.pos[2]=i;displayFace()}$('v'+state.pos[2])?.classList.remove('selected');state.pos[2]=i;$('v'+i).classList.add('selected');store()}
function openVerse(i){stop();mark(i);let a=state.pos;let exists=Object.hasOwn(state.notes,a);$('pop').innerHTML=`<div class=row><h3>${ref(a)}</h3>${btn('Fechar','closePop()')}</div><p>Leitura marcada aqui.</p><button class=full onclick="verseCard()">Criar cartão compartilhável</button><textarea id=note rows=4 placeholder="Escreva uma nota pessoal (opcional)">${esc(state.notes[a]||'')}</textarea><button class="full primary" onclick="favorite(true)">${exists?'Salvar nota':'★ Guardar nos favoritos'}</button><div class=tools>${btn('Ouvir versículo','closePop();listen(true)')}${exists?btn('Remover favorito e nota','favorite(false)'):''}</div>`;$('pop').showModal()}
function closePop(){$('pop').close()}
function favorite(add){let key=state.pos;if(add)state.notes[key]=$('note').value;else delete state.notes[key];closePop();read(...key)}
let alarm,playing=false,paused=false,one=false,deadline=0;
function stop(){
 voiceId++;clearTimeout(alarm);playing=paused=false;deadline=0;window.speechSynthesis?.cancel();
 if($('voice'))$('voice').textContent='▷ Ouvir';
 if($('player'))$('player').hidden=true
}
function audioPanel(){
 if(playing){pauseAudio();return}
 if(!window.speechSynthesis)return toast('Voz indisponível neste navegador');
 let voices=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('pt'));
 $('pop').innerHTML=`<small>Narração • ${ref(state.pos)}</small><h2>Ouvir capítulo</h2><label>Voz do aparelho<select id=voices><option value="">Português do Brasil • automática</option>${voices.map(v=>'<option value="'+esc(v.voiceURI)+'" '+(v.voiceURI===state.speaker?'selected':'')+'>'+esc(v.name)+'</option>').join('')}</select></label><p><label>Velocidade<select id=speed>${[0.75,1,1.25,1.5,1.75,2].map(x=>'<option '+(state.rate===x?'selected':'')+' value="'+x+'">'+x+'×</option>').join('')}</select></label></p><label>Parar no fim do capítulo ou antes<select id=sleep><option value=0>Fim do capítulo</option><option value=5>5 minutos</option><option value=15>15 minutos</option><option value=30>30 minutos</option></select></label><div class=tools>${btn('Voltar','closePop()')}<button class=primary onclick="startAudio()">Ouvir daqui</button></div>`;
 $('pop').showModal()
}
function startAudio(){state.rate=+$('speed').value;state.speaker=$('voices').value;let minutes=+$('sleep').value;store();closePop();listen(false,minutes)}
function listen(single=false,minutes=0){
 if(!window.speechSynthesis)return toast('Voz indisponível');
 stop();one=single;playing=true;
 if(minutes){deadline=Date.now()+minutes*60000;alarm=setTimeout(()=>{stop();toast('Tempo de narração encerrado')},minutes*60000)}
 $('player').hidden=false;layout();speakAt(state.pos[2])
}
function speakAt(i){
 if(!playing)return;
 let [k,c]=state.pos;
 if(!V[k][c][i]||(deadline&&Date.now()>=deadline)){stop();layout();return}
 let id=++voiceId;speechSynthesis.cancel();paused=false;mark(i);
 $('voice').textContent='Pausar';$('now').textContent=ref(state.pos)+(deadline?' · até '+new Date(deadline).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):'');
 $('v'+i).scrollIntoView({block:'nearest'});
 let u=new SpeechSynthesisUtterance(V[k][c][i][1]);u.lang='pt-BR';u.rate=state.rate;
 let speaker=speechSynthesis.getVoices().find(x=>x.voiceURI===state.speaker);if(speaker)u.voice=speaker;
 u.onend=()=>{if(id!==voiceId)return;if(one){stop();layout()}else speakAt(i+1)};
 u.onerror=()=>{if(id===voiceId){stop();layout();toast('Confira a voz em português do aparelho')}};
 speechSynthesis.speak(u)
}
function pauseAudio(){if(paused){speakAt(state.pos[2]);return}paused=true;voiceId++;speechSynthesis.cancel();$('voice').textContent='Retomar'}
function seek(n){let [k,c,i]=state.pos;speakAt(Math.min(V[k][c].length-1,Math.max(0,i+n)))}
function prayer(k){
page('pray','<button onclick="prayerLord()">Pai Nosso</button> <small>Três orações por livro</small><h1>'+B[k].name+'</h1>'+select(k,'prayer(+this.value)')+P.slice(k*3,k*3+3).map(([t,r,...ps],i)=>'<details '+(i?'':'open')+'><summary>'+esc(t)+'</summary><p><small>'+esc(r)+'</small></p><div class=reader>'+ps.map(p=>'<p>'+esc(p)+'</p>').join('')+'</div></details>').join('')+btn('Abrir livro','chapters('+k+')')+(k===65?card('Hinário','Harpa Cristã','hymnBook()'):''))
}
function atlas(i){page('study',btn('‹ Atlas','atlasMenu()')+'<h2>Mapa ilustrado</h2><select aria-label="Mapa" onchange="atlas(+this.value)">'+M.map(([t],j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+(j+1)+' · '+esc(t)+'</option>').join('')+'</select><p class=muted>Toque para ampliar e arraste para ver as páginas. Os desenhos são esquemáticos.</p><div class=album onclick="this.classList.toggle(\'zoom\')">'+M[i].slice(1).map((x,j)=>'<img alt="'+esc(M[i][0])+' • '+(j+1)+'" src="'+x+'">').join('')+'</div><div class=tools>'+(i?btn('‹ Anterior','atlas('+(i-1)+')'):'')+(i<M.length-1?btn('Próximo ›','atlas('+(i+1)+')'):'')+'</div>')}
function dict(){page('study',btn('‹ Estudos',"go('study')")+'<h1>Dicionário</h1>'+dictionaryIntro()+'<input id=wordQ placeholder="Pesquisar verbete" oninput="filterDict(this.value)"><div id=entries></div>');filterDict('')}
function filterDict(q){$('entries').innerHTML=D.filter(([n])=>norm(n).includes(norm(q))).map(([n,r,w])=>{let [k,c,v]=r.split(' ').map(Number),a=[k-1,c-1,V[k-1][c-1].findIndex(x=>+x[0]===v)];return '<article><h3>'+esc(n)+'</h3><p>'+esc(w)+'</p>'+btn(ref(a),'read('+a+')')+'</article>'}).join('')||'Nenhum verbete encontrado.'}
function backup(){
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='Minha-Jornada.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
async function restore(file,sender=null){
 if(!file)return;
 try{
 const o=JSON.parse(await file.text());
 const valid=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isInteger)&&!!V[a[0]]?.[a[1]]?.[a[2]];
 const dict=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(!valid(o.pos)||!dict(o.notes)||Object.entries(o.notes).some(([k,v])=>!/^\d+,\d+,\d+$/.test(k)||!valid(k.split(',').map(Number))||typeof v!=='string'))throw Error();
 migrate(o);
 if(!valid(o.pos)||Object.keys(o.notes).some(k=>!valid(k.split(',').map(Number))))throw Error();
 const key='jornada-pages-'+new URL('.',location.href).pathname;
 const before=localStorage.getItem(key);
 const initial=JSON.stringify(state);
 const merged=JSON.parse(JSON.stringify(state));
 for(const field of ['notes','journal','memory','done','hymnStars']){
 merged[field]??={};
 if(!dict(o[field]))continue;
 for(const [id,value] of Object.entries(o[field])){
 if(field==='hymnStars'){
 if(/^\d{1,3}$/.test(id)&&hymns[id]&&value===true)merged[field][id]=true;
 continue
 }
 if(field!=='notes'&&!/^\d+,\d+$/.test(id))continue;
 const current=merged[field][id];
 if(field==='done'){
 if(!current&&valid([...id.split(',').map(Number),0])&&typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value))merged.done[id]=value
 }else if(field==='memory'){if(value===true)merged.memory[id]=true}
 else if(typeof value==='string'){
 if(!current)merged[field][id]=value;
 else if(value&&current!==value&&!current.split('\n\n— Leitura anterior —\n').includes(value))merged[field][id]=current+'\n\n— Leitura anterior —\n'+value
 }
 }
 }
 if(state.lastSong==null&&Number.isInteger(o.lastSong)&&hymns[o.lastSong])merged.lastSong=o.lastSong;
 if(!state.started&&!meter()&&[30,90,365].includes(o.days))merged.days=o.days;
 dialogMove(`<h2>Trazer sua leitura?</h2><p>${Object.keys(o.notes).length} favoritos e notas · ${Object.keys(o.done||{}).length} capítulos marcados</p><p>Seus registros atuais serão mantidos. Anotações diferentes no mesmo versículo ficarão juntas.</p><label><input style="width:auto" id=takePos type=checkbox ${o.started!==false?'checked':''}> Retomar em ${esc(ref(o.pos))}</label><p id=importWarning role=status></p><button id=apply class="primary full">Importar leitura</button><button class=full onclick="closePop()">Cancelar</button>`);
 $('apply').onclick=()=>{
 try{
 if(localStorage.getItem(key)!==before||JSON.stringify(state)!==initial){$('importWarning').textContent='A leitura mudou em outra aba. Atualize a página e tente novamente.';return}
 if($('takePos').checked){merged.pos=o.pos;merged.started=true}
 localStorage.setItem(key,JSON.stringify(merged))
 }catch{$('importWarning').textContent='Não foi possível salvar. Confira o espaço disponível e mantenha a cópia original.';return}
 state=merged;
 if(legacy)localStorage.removeItem('jb-moved-v1');
 if(sender)sender.postMessage('jb-saved',oldOrigin);
 history.replaceState(null,'',location.pathname);
 closePop();go('saved');toast('Leitura importada com sucesso')
 }
 }catch{dialogMove('<h2>Importação não concluída</h2><p>Confira o arquivo Minha-Jornada.json e o acesso ao armazenamento do navegador.</p><button class=full onclick="transfer()">Voltar</button>')}
}


const chaptersAll=V.flatMap((b,k)=>b.map((_,c)=>[k,c]));
const dayKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
state.done??={};state.days??=365;state.rate??=1;
const hasRead=a=>Object.hasOwn(state.done,a.slice(0,2).join(',')),meter=()=>Object.keys(state.done).length;
function segment(n,d){return chaptersAll.slice(Math.floor(d*1189/n),Math.floor((d+1)*1189/n))}
function nextDay(){for(let i=0;i<state.days;i++)if(!segment(state.days,i).every(hasRead))return i;return state.days-1}
function updateChapter(k,c){let key=[k,c].join(',');if(hasRead([k,c]))delete state.done[key];else state.done[key]=dayKey();store()}
function chapterDone(){let [k,c]=state.pos;updateChapter(k,c);$('done').textContent=hasRead(state.pos)?'✓ Lido':'Concluir';toast(hasRead(state.pos)?'Capítulo registrado no plano':'Registro desfeito')}
function summaryPlan(){
let i=nextDay(),n=meter();
return `<button class="card plan" onclick="plan()"><small>Plano de ${state.days} dias · ${n} de 1.189 capítulos</small><b>${n===1189?'Plano concluído':"Dia "+(i+1)+" · "+rangeName(segment(state.days,i))}</b><progress value="${n}" max=1189></progress>Ver calendário e conquistas →</button>`}
function rangeName(a){const label=([k,c])=>B[k].name+' '+(c+1);return label(a[0])+' – '+label(a[a.length-1])}
let month=new Date();month.setDate(1);
function plan(day=nextDay()){
let n=state.days,a=segment(n,day),done=meter(),days=new Set(Object.values(state.done)),books=V.filter((b,k)=>b.every((_,c)=>hasRead([k,c]))).length;
let streak=0,dt=new Date();if(!days.has(dayKey(dt)))dt.setDate(dt.getDate()-1);
while(days.has(dayKey(dt))){streak++;dt.setDate(dt.getDate()-1)}
page('saved',`<small>Meu percurso</small><h1>Plano de leitura</h1><div class=tools>${[30,90,365].map(x=>'<button class="'+(n===x?'active':'')+'" onclick="state.days='+x+';store();plan()">'+x+' dias</button>').join('')}</div><p class=muted>Todos os planos percorrem a Bíblia inteira. Troque de ritmo sem perder os capítulos concluídos. O próximo dia é a primeira etapa incompleta.</p><article class=plan><small>${done} de 1.189 capítulos • ${books} livros</small><progress max=1189 value="${done}"></progress><div class=row>${btn('‹','plan('+Math.max(0,day-1)+')')}<select aria-label="Dia do plano" onchange="plan(+this.value)">${Array.from({length:n},(_,i)=>'<option value="'+i+'" '+(i===day?'selected':'')+'>Dia '+(i+1)+(segment(n,i).every(hasRead)?' ✓':'')+'</option>').join('')}</select>${btn('›','plan('+Math.min(day+1,n-1)+')')}</div><h2>${rangeName(a)}</h2><p class=muted>Abra um capítulo ou marque o que já leu.</p>${a.map(([k,c])=>'<div class="row task">'+btn(B[k].name+' '+(c+1),'read('+k+','+c+')')+btn(hasRead([k,c])?'✓ Lido':'Concluir','updateChapter('+k+','+c+');plan('+day+')')+'</div>').join('')}</article><h2>Calendário</h2><div id=month></div><h2>Conquistas</h2><p>${streak} dia(s) em sequência · ${days.size} dia(s) de leitura</p>${[[done>=1,'Primeiro capítulo'],[days.size>=7,'Sete dias de leitura'],[books>=1,'Primeiro livro completo'],[books>=66,'De Gênesis a Apocalipse']].map(([ok,t])=>'<div class="badge '+(ok?'active':'')+'">'+(ok?'✦  ':'○  ')+t+'</div>').join('')}`);calendar()
}
function calendar(step=0){month.setMonth(month.getMonth()+step);let d=new Date(month),html='<div class=row>'+btn('‹','calendar(-1)')+'<b>'+month.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})+'</b>'+btn('›','calendar(1)')+'</div><div class=calendar>'+'DSTQQSS'.split('').map(t=>'<b>'+t+'</b>').join('')+'<span></span>'.repeat(d.getDay());
while(d.getMonth()===month.getMonth()){
let k=dayKey(d),count=Object.values(state.done).filter(x=>x===k).length;
html+='<span class="'+(count?'active ':'')+(k===dayKey()?'today':'')+'" title="'+count+' capítulo(s)">'+d.getDate()+'</span>';d.setDate(d.getDate()+1)}
$('month').innerHTML=html+'</div><p class=muted>Os dias preenchidos têm ao menos um capítulo marcado como lido.</p>'}
let installEvent,offline='Use o HTML baixado para ler sem internet.';
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
async function installInfo(){
if(installEvent){let e=installEvent;installEvent=null;await e.prompt();return}
$('pop').innerHTML='<h2>Jornada Bíblica</h2><p>'+offline+'</p><p>Para instalar, abra a edição hospedada por HTTPS. No Android, procure Instalar aplicativo no menu do navegador. No Safari do iPhone, use Compartilhar e Adicionar à Tela de Início.</p><p>A voz pode depender de internet. Salve uma cópia das suas notas em Salvos antes de trocar de aparelho.</p>'+btn('Fechar','closePop()');$('pop').showModal()
}
if(location.protocol!=='file:'&&'serviceWorker' in navigator){
offline='Preparando conteúdo offline. Aguarde a primeira sincronização.';
navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(reg=>{reg.active?.postMessage('prefetch');offline='Texto disponível offline. As imagens são salvas à medida que carregam.'}).catch(()=>{offline='Não foi possível preparar a leitura offline. Confira a conexão e recarregue.'})}
let cardStyle=0;
function verseCard(){
 let [k,c,i]=state.pos;
 $('pop').innerHTML='<div class=row><small>Cartão de leitura</small>'+btn('Fechar','closePop()')+'</div><canvas id=art width=1080 height=1350 style="display:block;width:100%;max-width:42vh;margin:12px auto;border-radius:10px"></canvas><div class=tools>'+btn('Trocar cor','cardStyle=(cardStyle+1)%3;verseCard()')+btn('Baixar PNG','sendCard(false)')+'<button class=primary onclick="sendCard(true)">Compartilhar</button></div><div id=msg></div>';
 let ctx=$('art').getContext('2d'),[top,base,gold,ink]=[['#105547','#031e1b','#edc680','#fff8e7'],['#fff8e5','#e2d4ac','#8d601e','#11352e'],['#20345d','#09142e','#e8c48b','#fdf5de']][cardStyle];
 let bg=ctx.createLinearGradient(0,0,850,1350);bg.addColorStop(0,top);bg.addColorStop(1,base);ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350);ctx.strokeStyle=gold;
 for(let z of [37,49]){ctx.lineWidth=z===37?4:1;ctx.strokeRect(z,z,1080-2*z,1350-2*z)}
 ctx.textAlign='center';ctx.fillStyle=gold;ctx.font='bold 29px sans-serif';ctx.fillText('J O R N A D A   B Í B L I C A',540,142);
 ctx.font='68px Georgia';ctx.fillText('✦',540,245);
 let size=68,lines=[];
 do{ctx.font='italic '+size+'px Georgia,serif';lines=[''];for(let word of V[k][c][i][1].split(/\s+/)){let idx=lines.length-1,t=(lines[idx]+' '+word).trim();if(ctx.measureText(t).width>860)lines.push(word);else lines[idx]=t}
 if(lines.length*size*1.34<=710)break;size-=2}while(size>16)
 ctx.fillStyle=ink;lines.forEach((l,j)=>ctx.fillText(l,540,675+(j-(lines.length-1)/2)*size*1.34,870));
 ctx.fillStyle=gold;ctx.font='bold 46px Georgia';ctx.fillText(ref(state.pos),540,1115);ctx.font='25px sans-serif';ctx.fillText('Bíblia Livre  •  CC BY 3.0 BR',540,1210);ctx.fillText('Feito Por Jose Willame',540,1250);ctx.font='20px sans-serif';ctx.fillText('© 2018 Diego Santos, Mario Sérgio e Marco Teles • ebible.org/porbr2018',540,1283);
}
function sendCard(share){
 let a=$('art'),msg=$('msg');a.toBlob(async blob=>{
 if(!blob){msg.textContent='Falha ao criar a imagem.';return}
 try{if(share&&navigator.share&&window.File){
 let f=new File([blob],'Jornada.png',{type:'image/png'});
 if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],text:ref(state.pos)+' • Bíblia Livre © 2018 Diego Santos, Mario Sérgio e Marco Teles • https://ebible.org/porbr2018/copyright.htm'});return}
 }}catch(e){if(e.name==='AbortError')return}
 let el=document.createElement('a');el.href=URL.createObjectURL(blob);el.download='Jornada.png';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),3000);
 msg.textContent=share?'Use o PNG baixado para compartilhar.':'Download solicitado.'
 },'image/png')
}

let edition=cleanEdition({books:{},images:{},prayers:{}});
function applyEdition(x){edition=x;original.forEach((v,i)=>P[i]=x.prayers[i]||v);people.forEach((a,i)=>a[2]=x.images[i]||portraits[i])}
try{applyEdition(cleanEdition(JSON.parse(localStorage.getItem('jb-edicao-v1'))))}catch{}
style();if(location.hash==='#harpa')hymnBook();else go(location.hash==='#biblioteca'?'books':location.hash==='#estudos'?'study':'home');
getEdition().then(x=>{let changed=JSON.stringify(edition)!==JSON.stringify(x);applyEdition(x);if(changed&&$('donation18')&&$('pop').open)supportBox(previewPeriod);if(changed&&screenKey==='home'&&!reading)go('home');localStorage.setItem('jb-edicao-v1',JSON.stringify(x))}).catch(()=>{});
const oldOrigin='https://netgamestraining.github.io',newOrigin='https://jornadabiblicamundial.github.io';
const legacy=location.origin===oldOrigin;
const nextHash=/^#(ler=\d{1,2}-\d{1,3}-\d{1,3}|apoio(-manha|-tarde|-noite)?|biblioteca|estudos|harpa)$/.test(location.hash)?location.hash:'';
const destination=newOrigin+'/'+nextHash;
let receiver,sentSnapshot,sentRaw;
function dialogMove(html){
 const box=$('pop');
 if(box.open)box.close();
 box.innerHTML='<small>Jornada Bíblica Mundial</small>'+html;
 box.showModal()
}
function transfer(){
 if(!legacy){
 dialogMove(`<h2>Minha leitura</h2><p>Para recuperar sua leitura, abra o endereço antigo no aparelho e navegador que usava antes.</p><a class="full" href="${oldOrigin}/Jornada-Biblica/#transferir">Recuperar do site antigo →</a><p>Se já baixou Minha-Jornada.json, escolha o arquivo abaixo. Ele contém dados pessoais. Guarde-o em local privado.</p><button class="primary full" onclick="$('moveFile').click()">Importar arquivo</button><input hidden type=file id=moveFile accept=".json" onchange="restore(this.files[0])"><button class=full onclick="backup()">Baixar cópia atual</button><button class=full onclick="closePop()">Voltar</button>`);return
 }
 dialogMove(`<h2>Sua Bíblia mudou de endereço</h2><p>Continue em <b>jornadabiblicamundial.github.io</b> com sua leitura, favoritos, notas, diário e hinos salvos.</p><p>Ao tocar em transferir, uma nova aba receberá uma cópia neste navegador. Confirme a importação lá. O original fica neste aparelho.</p><button class="primary full" id=sendMove>Transferir minha leitura →</button><p role=status id=moveInfo></p><details><summary>Prefiro usar um arquivo</summary><p>Baixe Minha-Jornada.json e importe no novo site. O arquivo contém anotações pessoais em texto simples. Guarde-o em local privado.</p><button class=full onclick="backup()">Baixar cópia</button><a href="${newOrigin}/#importar">Abrir importação →</a></details><button class=full onclick="closePop()">Continuar aqui por enquanto</button>`);
 $('sendMove').onclick=()=>{
 try{sentRaw=localStorage.getItem('jornada-pages-/Jornada-Biblica/')}catch{}
 receiver=window.open(newOrigin+'/#receber','_blank');
 $('moveInfo').textContent=receiver?'Confirme na nova aba. Se ela não abrir corretamente, use a opção de arquivo.':'A nova aba foi bloqueada. Use a opção de arquivo abaixo.'
 }
}
function migrationStart(){
 if(legacy){
 addEventListener('message',e=>{
 if(!receiver||e.origin!==newOrigin||e.source!==receiver)return;
 if(e.data==='jb-ready'){sentSnapshot=JSON.stringify(state);receiver.postMessage({type:'jb-copy',payload:sentSnapshot},newOrigin)}
 if(e.data==='jb-saved'){
 receiver=null;
 try{if(sentSnapshot===JSON.stringify(state)&&sentRaw===localStorage.getItem('jornada-pages-/Jornada-Biblica/'))localStorage.setItem('jb-moved-v1','yes')}catch{}
 if($('moveInfo'))$('moveInfo').textContent='Leitura copiada. Na próxima visita, você irá ao novo endereço.';
 }
 });
 if(!navigator.onLine&&location.hash!=='#transferir')return;
 try{
 const raw=localStorage.getItem('jornada-pages-'+new URL('.',location.href).pathname);
 if(location.hash!=='#transferir'&&(!raw||localStorage.getItem('jb-moved-v1')==='yes')){
 location.replace(destination);return
 }
 }catch{}
 transfer()
 }else if(location.hash==='#receber'&&opener){
 const sourceWindow=opener;
 const receive=e=>{
 if(e.source!==sourceWindow||e.origin!==oldOrigin||e.data?.type!=='jb-copy'||typeof e.data.payload!=='string')return;
 removeEventListener('message',receive);
 restore(new Blob([e.data.payload]),sourceWindow)
 };
 addEventListener('message',receive);
 transfer();
 sourceWindow.postMessage('jb-ready',oldOrigin)
 }else if(['#receber','#importar'].includes(location.hash))transfer()
}
function incoming(){
const m=location.hash.match(/^#ler=(\d{1,2})-(\d{1,3})-(\d{1,3})$/);
if(!m)return;
let k=+m[1]-1,c=+m[2]-1,i=V[k]?.[c]?.findIndex(v=>v[0]===m[3]);
if(i>=0)read(k,c,i)
}
window.addEventListener('hashchange',()=>{if(location.hash==='#harpa')hymnBook();else if(location.hash==='#estudos')go('study');else if(location.hash==='#biblioteca')go('books');else incoming()});
if(legacy){migrationStart()}else{incoming();launchGift();migrationStart()}
