function donationPeriod(hour=new Date().getHours()){
 return hour<5||hour>=18?'night':hour<12?'dawn':'classic'
}
const donationPaths={
 close:'M6 6l12 12M6 18L18 6',
 copy:'M9 6V4a2 2 0 012-2h8a2 2 0 012 2v11a2 2 0 01-2 2h-1M5 7h9a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2Z',
 safe:'M12 2l9 4v6q-1 6-9 10-8-4-9-10V6Zm-4 10 3 3 5-6',
 share:'M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2'
}
const giftIcon=name=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+donationPaths[name]+'"/></svg>';
const olive18=end=>'<svg aria-hidden="true" class="ornament '+end+'" viewBox="0 0 64 64" fill="currentColor"><path fill="none" stroke="currentColor" d="M3 59Q4 18 52 4M5 48Q9 14 7 11"/><path d="M7 39Q-2 30 4 21Q10 27 7 39M12 32Q11 16 16 13Q21 22 12 32M22 20Q19 10 26 4Q30 12 22 20M29 14Q34 3 43 4Q40 10 29 14M43 7Q51 0 61 3Q52 9 43 7M27 17Q39 10 45 18Q34 21 27 17M16 27Q28 19 31 26Q22 31 16 27M8 42Q12 30 21 34Q17 42 8 42"/></svg>';
let supportTimer,previewPeriod;
function updatePeriod(){
 clearTimeout(supportTimer);
 const panel=$('donation18');if(!panel||!$('pop').open)return;
 panel.className='donation '+(previewPeriod||donationPeriod());
 if(!previewPeriod)supportTimer=setTimeout(updatePeriod,60100-Date.now()%60000)
}
function supportBox(preview=''){
 const pop=$('pop');
 previewPeriod=['dawn','classic','night'].includes(preview)?preview:'';
 const words=edition.support||'Que a Palavra de Deus ilumine seus passos e fortaleça sua fé. Sua contribuição voluntária via Pix ajuda a manter a Jornada Bíblica gratuita para todos.';
 const copy=words.replace(/([.!?])\s+(?=Se a Jornada|Sua contribuição)/i,'$1\n\n');
 pop.innerHTML=`<div id="donation18" class="donation ${previewPeriod||donationPeriod()}">
 ${olive18('')}${olive18('end')}<button type="button" aria-label="Fechar" class="dismiss" onclick="closePop()">${giftIcon('close')}</button>
 <small>Jornada Bíblica</small><div class="art" aria-hidden="true"></div>
 <h2 id="donationTitle">Apoie esta obra</h2>
 ${copy.split(/\n\n+/).map(s=>'<p>'+esc(s)+'</p>').join('')}
 ${edition.pix?`<div class="pixrow"><svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor"><path d="M8 7l5-5q3-3 6 0l5 5h-3l-5 5-5-5ZM8 25l5 5q3 3 6 0l5-5h-3l-5-5-5 5ZM6 9h4l5 5q1 1 2 0l5-5h4l5 5q2 2 0 4l-5 5h-4l-5-5q-1-1-2 0l-5 5H6l-5-5q-2-2 0-4Z"/></svg><div><b>Chave Pix</b><details id="pixDetail"><summary><i aria-hidden="true">•••• ••••</i><span class="showKey">Ver chave</span><span class="hideKey">Ocultar chave</span></summary><code>${esc(edition.pix)}</code></details></div></div>
 <button class="copy18" onclick="copyPix()">${giftIcon('copy')} Copiar chave Pix</button>`:'<p>As doações via Pix ainda não estão disponíveis.</p>'}
 <div role="status" id="supportStatus"></div>
 ${edition.pix?'<div class="safe">'+giftIcon('safe')+' Confira o destinatário antes de confirmar.</div>':''}
 <button onclick="shareBible()">${giftIcon('share')} Compartilhar Bíblia</button></div>`;
 pop.classList.add('support18');pop.setAttribute('aria-labelledby','donationTitle');
 if(!pop.open){pop.showModal();pop.addEventListener('close',()=>{clearTimeout(supportTimer);pop.classList.remove('support18');pop.removeAttribute('aria-labelledby');previewPeriod='';if(location.hash.startsWith('#apoio'))history.replaceState(null,'',location.pathname+location.search)},{once:true})}
 pop.scrollTop=0;updatePeriod()
}
async function copyPix(){
 const code=$('pixDetail')?.querySelector('code')?.textContent,notice=$('supportStatus');
 if(!code||code!==edition.pix)return;
 try{await navigator.clipboard.writeText(code);notice.textContent='Chave Pix copiada!'}
 catch{$('pixDetail').open=true;notice.textContent='Selecione a chave acima e toque em Copiar.'}
}
document.addEventListener('visibilitychange',updatePeriod);
window.addEventListener('focus',updatePeriod);
function launchGift(){
 const mode={'#apoio':'','#apoio-manha':'dawn','#apoio-tarde':'classic','#apoio-noite':'night'}[location.hash];
 if(mode!==undefined)supportBox(mode)
}
window.addEventListener('hashchange',launchGift);
