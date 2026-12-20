const el=id=>document.getElementById(id),key='jb-admin-draft1',json=x=>JSON.stringify(x,null,2),msg=t=>el('status').textContent=t;
let tab=0,book=0,pr=0,img='cover',base='',draft=cleanEdition({books:{},prayers:{},images:{}});
const names=['Início e avisos','Livros','Orações','Imagens','Apoio Pix'];
el('counts').textContent=B.length+' livros　·　'+V.flat().length+' capítulos　·　'+P.length+' orações　·　'+people.length+' retratos';
function save(){try{localStorage.setItem(key,JSON.stringify({base,draft}));msg('Rascunho salvo neste navegador • ainda sem publicar')}catch{msg('Sem espaço local. Baixe uma cópia agora.')}preview()}
function preview(){
 let a=draft.prayers[book*3+pr]||P[book*3+pr],src=draft.images.cover||C,h=draft.title||'Bíblia Sagrada',t=draft.notice,c='Página inicial';
 if(tab===1){h=B[book].name;t=draft.books[book]||'Introdução opcional';c=B[book].count+' capítulos'}
 if(tab===2){h=a[0];t=a.slice(2).join('\n\n');c=a[1]}
 if(tab===3&&img!=='cover'){src=draft.images[img]||portraits[img];h=people[img][0];c='Retrato';t=''}
 if(tab===4){h='Apoie esta obra';t=draft.support||'Contribuição voluntária via Pix.';c=draft.pix||'Pix indisponível até informar uma chave'}
 el('head').textContent=h;el('sample').textContent=t;el('caption').textContent=c;el('pic').hidden=[1,2,4].includes(tab);
 if(src.startsWith('acervo/'))src='../'+src; if(!el('pic').hidden&&el('pic').getAttribute('src')!==src&&(/^https:\/\//.test(src)||src.startsWith('data:image/')||src.startsWith('../acervo/')))el('pic').src=src
}
function add(tag,title){let l=document.createElement('label'),e=document.createElement(tag);l.textContent=title;l.append(e);el('form').append(l);return e}
function field(title,value,n,cb,rows=0){let e=add(rows?'textarea':'input',title);if(rows)e.rows=rows;e.maxLength=n;e.value=value||'';e.oninput=()=>{cb(e.value);save()}}
function select(title,list,i,cb){let e=add('select',title);list.forEach(x=>e.add(new Option(x)));e.selectedIndex=i;e.onchange=()=>{cb(e.selectedIndex);render()}}
function render(){
 el('tabs').replaceChildren();names.forEach((n,i)=>{let b=document.createElement('button');b.textContent=n;b.className=i===tab?'on':'';b.onclick=()=>{tab=i;render()};el('tabs').append(b)});
 el('form').innerHTML='<h2>'+names[tab]+'</h2>';
 if(tab===0){field('Título da capa inicial',draft.title,60,x=>draft.title=x);field('Aviso para os leitores',draft.notice,500,x=>draft.notice=x,5)}
 if(tab===1||tab===2)select('Livro',B.map(b=>b.name),book,i=>book=i);
 if(tab===1){el('form').append('A introdução aparece acima dos capítulos. O texto bíblico permanece intacto.');field('Introdução ao livro',draft.books[book],3000,x=>draft.books[book]=x,9)}
 if(tab===2){select('Oração',['Primeira','Segunda','Terceira'],pr,i=>pr=i);let k=book*3+pr,a=[...(draft.prayers[k]||P[k])];for(let i=0;i<3;i++)field(['Título','Referência','Oração • um parágrafo por linha'][i],i===2?a.slice(2).join('\n'):a[i],i===2?6000:180,x=>{if(i===2)a.splice(2,a.length,...x.split('\n').filter(v=>v.trim()));else a[i]=x;draft.prayers[k]=a},i===2?9:0)}
 if(tab===3){select('Imagem',['Capa',...people.map(a=>a[0])],img==='cover'?0:+img+1,i=>img=i?String(i-1):'cover');field('Endereço HTTPS da imagem',draft.images[img],500,x=>draft.images[img]=x);el('form').append('Use JPG, PNG ou WebP. Deixe vazio para restaurar a imagem original. Imagens externas podem exigir internet.')}
 if(tab===4){el('form').append('A chave será pública, inclusive no histórico do GitHub. Prefira uma chave aleatória. Deixe em branco para desativar o Pix e manter o botão de apoio.');field('Chave Pix',draft.pix,100,x=>draft.pix=x);field('Mensagem de apoio',draft.support,250,x=>draft.support=x,5)}
 preview()
}
function checked(){try{return json(cleanEdition(draft))}catch(e){msg(e.message);throw e}}
el('download').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([checked()],{type:'application/json'}));a.download='edicao.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
el('restore').onclick=()=>el('file').click();
el('file').onchange=async e=>{try{let f=e.target.files[0];if(!f||f.size>3000000)throw Error();let d=cleanEdition(JSON.parse(await f.text()));if(confirm('Substituir o rascunho pela cópia?')){draft=d;render();save()}}catch{msg('Cópia inválida. Confira o arquivo.')}e.target.value=''};
el('reset').onclick=()=>{if(confirm('Apagar o rascunho local e recarregar a edição?')){localStorage.removeItem(key);location.reload()}};
el('publish').onclick=async()=>{
 let s=checked();if(!base)return msg('Recarregue a página com internet antes de publicar.');
 try{let live=json(await getEdition());if(s===live)return msg('Esta edição já está publicada.');if(live!==base)return msg('A edição mudou. Baixe uma cópia e recarregue a edição atual antes de refazer as mudanças.')}catch{return msg('Não foi possível verificar a versão online. Tente novamente.')}
 el('review').innerHTML='<p>1. Copie o conteúdo abaixo.</p><textarea readonly rows=5 aria-label="Edição JSON"></textarea><button id=copy>Copiar edição</button><p>2. No GitHub, entre na conta autorizada. Selecione todo o texto de edicao.json e cole a cópia no lugar.</p><p>3. Confira as alterações e confirme em <b>Commit changes</b> na branch main. Aguarde alguns minutos e reabra a Bíblia.</p><a class=link target=_blank rel=noopener href="https://github.com/netgamesTraining/Jornada-Biblica/edit/main/edicao.json">Editar no GitHub ↗</a>';
 let area=el('review').querySelector('textarea');area.value=s;el('copy').onclick=async()=>{area.select();try{await navigator.clipboard.writeText(s);el('copy').textContent='Copiado'}catch{el('copy').textContent='Copie a seleção manualmente'}};el('box').showModal()
};
(async()=>{let live='';try{live=json(await getEdition());base=live;draft=JSON.parse(live)}catch{}
 msg(live?'Edição online carregada':'Sem conexão com a edição. Publicação indisponível.');
 try{let old=JSON.parse(localStorage.getItem(key));if(old&&json(old.draft)!==live){draft=old.draft;base=old.base||live;msg('Rascunho local recuperado')}else if(old)localStorage.removeItem(key)}catch{}
 render();el('publish').disabled=!live
})()
