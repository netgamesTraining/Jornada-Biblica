let searchSongs;
let songQuery='',onlyStars=false,shownSongs=[],shownCount=0;
function hymnBook(stars=false){
 onlyStars=stars;
 if(stars)songQuery='';
 page('study',btn('‹ Estudos',"go('study')")+'<section class="hymnTop"><small>HINÁRIO　／　640 HINOS</small><h1>Harpa Cristã</h1><div>Para cantar em família ou na congregação</div></section><input id="songQ" type="search" aria-label="Pesquisar hinos" placeholder="Número, título ou trecho da letra" oninput="songQuery=this.value;findSong()"><div class="tools" id="songTabs"></div><div id="songResults"></div>');
 $('songQ').value=songQuery;findSong()
}
function findSong(){
 searchSongs??=hymns.map(([name,chorus,lines],i)=>norm([i+1,name,chorus,...lines.map(a=>a[1])].join(' ')));
 const q=norm(songQuery).replace(/\s+/g,' ');
 $('songTabs').innerHTML=btn(onlyStars?'Todos os hinos':'★ Favoritos','hymnBook('+(!onlyStars)+')')+(hymns[state.lastSong]?btn('Retomar nº '+(state.lastSong+1),'openSong('+state.lastSong+')'):'');
 shownSongs=searchSongs.map((_,i)=>i).filter(i=>(!onlyStars||state.hymnStars?.[i])&&(/^\d+$/.test(q)?i+1===Number(q):searchSongs[i].replace(/\s+/g,' ').includes(q)));
 $('songResults').innerHTML=shownSongs.length?'<p class="muted">'+shownSongs.length+' resultado(s)</p>':'<article>'+(onlyStars?'Marque a estrela em um hino para guardá-lo aqui.':'Confira o número ou procure outra palavra.')+'</article>';shownCount=0;moreSongs()
}
function moreSongs(){
 $('moreSongs')?.remove();
 let part=shownSongs.slice(shownCount,shownCount+32);shownCount+=part.length;
 $('songResults').insertAdjacentHTML('beforeend',part.map(i=>card((state.hymnStars?.[i]?'★ ':'')+'Hino '+(i+1),hymns[i][0],'openSong('+i+')')).join('')+(shownCount<shownSongs.length?'<button id="moreSongs" class="full" onclick="moreSongs()">Mostrar mais hinos</button>':''))
}
function starSong(i){state.hymnStars??={};if(state.hymnStars[i])delete state.hymnStars[i];else state.hymnStars[i]=true;store();$('starSong').textContent=state.hymnStars[i]?'★ Favorito':'☆ Favoritar'}
function openSong(i){
 const [title,chorus,verses]=hymns[i];state.lastSong=i;store();
 const coro=chorus?'<div class="studybox"><b>CORO</b><p>'+esc(chorus)+'</p></div>':'';
 page('study','<div class="row">'+btn('‹ Harpa','hymnBook(onlyStars)')+'<button id="starSong" onclick="starSong('+i+')">'+(state.hymnStars?.[i]?'★ Favorito':'☆ Favoritar')+'</button></div><article class="song"><small>HARPA CRISTÃ　•　'+(i+1)+'</small><h1>'+esc(title)+'</h1><div class="tools">'+btn('A−','resize(-2)')+btn('A+','resize(2)')+'</div><div class="reader">'+verses.map(([no,line],j)=>'<section><small>'+esc(no)+'</small><p>'+esc(line)+'</p></section>'+(j===0?coro:'')).join('')+'</div></article><div class="row">'+(i?btn('‹ Anterior','openSong('+(i-1)+')'):'')+btn('Índice','hymnBook(onlyStars)')+(i<639?btn('Próximo ›','openSong('+(i+1)+')'):'')+'</div>')
}
const oldCovenant=i=>i<5||(i>=8&&i<54);
const figures=[0,4,18,23,46,51,71,99];
const order=Array.from({length:100},(_,i)=>figures.indexOf(i)>=0?figures.indexOf(i):8+i-figures.filter(n=>n<i).length);
function sibling(i,d){return order[(order.indexOf(i)+d+100)%100]}
function coverView(i){
 const name=B[i]?.name||['Capa','Contracapa','Galileia • Paisagem','Galileia • Mapa'][i-66];
 page('study','<div class="row">'+(i<66?btn('‹ '+name,'chapters('+i+')'):btn('‹ Estudos',"go('study')"))+btn('Galeria de capas','covers()')+'</div><div class="fullcover"><img alt="'+esc(name)+'" src="acervo/c'+i+'.jpg"></div><div class="row">'+(i?btn('‹ Anterior','coverView('+(i-1)+')'):'')+(i<66?btn('Ler livro','read('+i+',0)'):'')+(i<69?btn('Próxima ›','coverView('+(i+1)+')'):'')+'</div>')
}
function covers(){
 page('study',btn('‹ Estudos',"go('study')")+'<h1>Aberturas ilustradas</h1><div class="gallery covers">'+[66,...B.map((_,i)=>i),67].map(i=>'<button onclick="coverView('+i+')"><img src="acervo/c'+i+'.jpg" loading="lazy" alt="">'+esc(B[i]?.name||(i===66?'Capa':'Contracapa'))+'</button>').join('')+'</div>')
}
function atlasMenu(){
 page('study',btn('‹ Estudos',"go('study')")+'<h1>Atlas ilustrado</h1><p>Selecione um mapa e toque na imagem para ampliar. As ilustrações são esquemáticas e não estão em escala.</p><div class="gallery atlasgrid">'+M.map(([t,a,b],i)=>'<button onclick="atlas('+i+')"><span><img loading="lazy" alt="" src="'+a+'"><img loading="lazy" alt="" src="'+b+'"></span>'+esc(t)+'</button>').join('')+'</div>'+card('Página especial','A Galileia no tempo de Jesus','coverView(68)'))
}
function studyHome(){
 page('study','<small>Jornada Bíblica　／　Revisão 10</small><h1>Estudos e recursos</h1><button class="hymnTop full" onclick="hymnBook()"><small>640 HINOS　•　LETRAS E COROS</small><strong>Harpa Cristã　›</strong></button><div class="columns">'+card('100 retratos e estudos','Personagens','gallery()')+card('15 mapas','Atlas ilustrado','atlasMenu()')+card('De Gênesis a Apocalipse','Capas e aberturas','covers()')+card('Antigo e Novo Testamentos','Índice temático','topics()')+card('A a Z','Dicionário bíblico','dict()')+card('12 marcos','Linha do tempo','chronology()')+card('150 situações e 5 planos','Leitura e memória','memory()')+card('Minha caminhada','Diário espiritual','journal()')+card('Mateus 6,9–13','Pai Nosso','prayerLord()')+card(high.length+' passagens','Versículos para meditar','meditate()')+card('Como usar a edição','Guia de leitura e cores','readingHelp()')+card('Retratos, mapas e capas','Ilustrações offline','localCollection()')+card('Arquivo do aparelho','Edição original A5','pdfGuide()')+'</div>')
}
function readingHelp(){
 page('study',btn('‹ Estudos',"go('study')")+'<h1>Como ler esta Bíblia</h1><article><h2>História e contexto</h2><p>Escolha um livro na biblioteca. Abra a introdução e o guia de estudo antes de tocar no número do capítulo.</p><h2><mark>Versículos para meditar</mark></h2><p>O verde assinala uma seleção editorial. Toque em um versículo para guardar sua própria anotação.</p><h2 class="red">Palavras de Jesus</h2><p>O vermelho identifica falas atribuídas a Jesus em passagens selecionadas. As citações dentro do discurso podem acompanhar a mesma cor.</p><h2>Estudo e oração</h2><p>O botão Estudo abre a nota do capítulo. Ao fim de cada livro, há três orações. Esses textos complementam a leitura bíblica.</p><h2>Meu caderno</h2><p>Em Salvos, escolha uma folha e escreva. As anotações ficam neste aparelho. Exporte uma cópia antes de trocar de celular ou limpar o navegador.</p></article>')
}
function topics(){
 const refs=[[45,12,0],[39,5,24],[46,0,2],[5,0,0],[44,7,17],[57,10,0],[18,99,0],[32,5,5],[42,10,16],[41,10,0],[39,17,20],[58,0,1]];
 page('study',btn('‹ Estudos',"go('study')")+'<h1>Índice temático</h1>'+topicsList.map(([n,d],i)=>card(n,d,'read('+refs[i]+')')).join(''))
}
function dictionaryIntro(){
 return '<details><summary>12 definições rápidas</summary>'+shortDict.map(([n,t])=>'<p><b>'+esc(n)+'</b> · '+esc(t)+'</p>').join('')+'</details><details><summary>Índice por assunto</summary>'+Object.entries(wordGroups).map(([k,words])=>words.length?'<h3>'+esc(k)+'</h3><div class="tools">'+words.map(w=>btn(esc(w),'chooseWord('+D.findIndex(a=>a[0]===w)+')')).join('')+'</div>':'<p>'+esc(k)+'</p>').join('')+'</details>'
}
function chooseWord(i){let q=D[i][0];$('wordQ').value=q;filterDict(q);$('entries').scrollIntoView()}
const notePads=['Minhas anotações','Pedidos de oração','Meu plano de leitura','Reflexões da leitura','Motivos de gratidão','Anotações pessoais'].map((t,i)=>[i<3?'Abertura':'Encerramento',t,['Data e referência','Minhas palavras']]);
notePads.push(['Caderno pessoal','Passagens para revisitar',Array.from({length:8},(_,i)=>'Passagem '+(i+1)+' · Livro, versículo e motivo para voltar')]);
function updateStorage(){
 if(!('serviceWorker' in navigator)||!navigator.serviceWorker.controller)return;
 const host=$('storage17');if(!host)return;
 host.textContent='Verificando ilustrações…';
 const channel=new MessageChannel();
 channel.port1.onmessage=e=>{host.textContent=e.data;channel.port1.close()};
 navigator.serviceWorker.controller.postMessage('library17',[channel.port2])
}
function localCollection(){
 page('study',btn('‹ Estudos',"go('study')")+'<h1>Ilustrações offline</h1><article><p>Os textos, estudos e hinos são preparados automaticamente. Para levar também os retratos, mapas e capas, baixe o acervo neste aparelho com internet.</p><p class="offline17" id="storage17" role="status">Abra o aplicativo com internet para ativar esta opção.</p>'+btn('Salvar ilustrações · cerca de 23 MB','downloadLibrary()')+'</article>');
 updateStorage()
}
function downloadLibrary(){
 if(!navigator.serviceWorker?.controller){toast('Reabra o aplicativo com internet');return}
 const host=$('storage17'),channel=new MessageChannel();
 channel.port1.onmessage=e=>{host.textContent=e.data.text;if(e.data.done)channel.port1.close()};
 host.textContent='Preparando o acervo…';navigator.serviceWorker.controller.postMessage('download17',[channel.port2])
}

