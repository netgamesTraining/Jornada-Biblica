const source='https://raw.githubusercontent.com/netgamesTraining/Jornada-Biblica/main/edicao.json';
const original=P.slice(),portraits=people.map(x=>x[2]);
function cleanEdition(o){
 if(!o||!o.books||!o.prayers||!o.images)throw Error('Formato de edição inválido');
 const out={books:{},prayers:{},images:{}};
 const str=(v,n)=>{if(typeof v!=='string'||v.length>n)throw Error('Confira o tamanho dos textos.');return v.trim()};
 for(let [k,n] of Object.entries({title:60,notice:500,pix:100,support:250}))out[k]=str(o[k]??'',n);
 for(let [k,v] of Object.entries(o.books))if(B[+k]&&String(+k)===k)out.books[k]=str(v,3000);
 for(let [k,v] of Object.entries(o.prayers))if(original[+k]&&String(+k)===k){
 if(!Array.isArray(v)||v.length<3)throw Error('Oração inválida');
 let a=v.map((s,i)=>str(s,i<2?180:6000));if(a.some(s=>!s)||a.slice(2).join('\n').length>6000)throw Error('Revise os campos da oração.');out.prayers[k]=a}
 for(let [k,v] of Object.entries(o.images))if((k==='cover'||(people[+k]&&String(+k)===k))&&v){
 if(!/^https:\/\/[a-z0-9.-]+\/[a-z0-9_./%-]+\.(jpg|webp|jpeg|png)$/i.test(v))throw Error('Use um endereço HTTPS direto de imagem JPG, PNG ou WebP.');out.images[k]=str(v,500)}
 return out
}
async function getEdition(){let r=await fetch(source+'?t='+Date.now(),{cache:'no-store',referrerPolicy:'no-referrer'});if(!r.ok)throw Error('Edição indisponível');return cleanEdition(await r.json())}
