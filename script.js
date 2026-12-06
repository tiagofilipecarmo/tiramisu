// ===== Todos os clips, títulos e legendas abaixo são EXEMPLOS =====
const SRC='exemplo.mp4';
const CLIPS=[
 {id:1,cat:'Gameplay',date:'2025-12-12'},{id:2,cat:'Momentos',date:'2025-12-11'},{id:3,cat:'Fails',date:'2025-12-10'},
 {id:4,cat:'Gameplay',date:'2025-12-05'},{id:5,cat:'Momentos',date:'2025-11-28'},{id:6,cat:'Fails',date:'2025-11-20'}
].map(c=>({...c,title:'Título de exemplo '+c.id,desc:'Legenda de exemplo para o clip '+c.id+'.',tags:['Tag de exemplo'],src:SRC}));
const fmt=d=>new Date(d+'T00:00').toLocaleDateString('pt-PT',{day:'numeric',month:'short',year:'numeric'});
const page=document.body.dataset.page;
const links=[['index.html','Home','home'],['clips.html','Clips','clips'],['enviar.html','Enviar','enviar'],['sobre.html','Sobre','sobre']];
document.body.insertAdjacentHTML('afterbegin',`<header class="nav"><div class="wrap"><a class="brand" href="index.html">TIRAMISU</a><nav><ul>${links.map(l=>`<li><a class="link ${l[2]===page?'on':''}" href="${l[0]}">${l[1]}</a></li>`).join('')}</ul></nav></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="footer"><div class="wrap"><h3>TIRAMISU</h3><ul>${links.map(l=>`<li><a href="${l[0]}">${l[1]}</a></li>`).join('')}</ul><small>© 2025 TIRAMISU. Todos os títulos, legendas e vídeos deste site são exemplos.</small></div></footer><dialog id="player"><button class="x" aria-label="Fechar">✕</button><video controls playsinline></video><div class="info"><h3></h3><p></p><div></div></div></dialog>`);

const card=c=>`<article class="card" tabindex="0" data-id="${c.id}"><div class="thumb"><video muted loop playsinline preload="metadata" src="${c.src}#t=0.5"></video></div><div class="meta"><h3>${c.title}</h3><p>${c.desc}</p></div><div class="foot"><span>${c.cat}</span><time>${fmt(c.date)}</time></div></article>`;
const dlg=document.getElementById('player'),dv=dlg.querySelector('video');
function open(c){dv.src=c.src;dlg.querySelector('h3').textContent=c.title;dlg.querySelector('p').textContent=c.desc;dlg.querySelector('.info div').innerHTML=[c.cat,...c.tags,fmt(c.date)].map(t=>`<span class="tag">${t}</span>`).join('');dlg.showModal();dv.play().catch(()=>{});}
dlg.querySelector('.x').onclick=()=>dlg.close();
dlg.addEventListener('close',()=>{dv.pause();dv.removeAttribute('src')});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
function bind(box){box.querySelectorAll('.card').forEach(el=>{const c=CLIPS.find(x=>x.id==el.dataset.id),v=el.querySelector('video');
 el.onmouseenter=()=>v.play().catch(()=>{});el.onmouseleave=()=>{v.pause();v.currentTime=.5};
 el.onclick=()=>open(c);el.onkeydown=e=>{if(e.key==='Enter')open(c)}})}
const byDate=[...CLIPS].sort((a,b)=>b.date.localeCompare(a.date));

if(page==='home'){
 const l=document.getElementById('latest');l.innerHTML=byDate.slice(0,3).map(card).join('');bind(l);
 document.getElementById('s-clips').textContent=CLIPS.length;
 document.getElementById('s-cats').textContent=new Set(CLIPS.map(c=>c.cat)).size;
 document.getElementById('s-last').textContent=fmt(byDate[0].date);
}
if(page==='clips'){
 const $=id=>document.getElementById(id);const q=$('q'),from=$('from'),to=$('to'),sort=$('sort'),box=$('grid'),cnt=$('count'),empty=$('empty'),tabs=$('tabs');
 let cat='Tudo';
 tabs.innerHTML=['Tudo',...new Set(CLIPS.map(c=>c.cat))].map((c,i)=>`<button class="tab ${i?'':'on'}">${c}</button>`).join('');
 function render(){
  const t=q.value.trim().toLowerCase();
  const r=CLIPS.filter(c=>(cat==='Tudo'||c.cat===cat)&&(!from.value||c.date>=from.value)&&(!to.value||c.date<=to.value)&&(!t||(c.title+c.desc+c.tags.join(' ')).toLowerCase().includes(t)));
  r.sort((a,b)=>sort.value==='old'?a.date.localeCompare(b.date):sort.value==='az'?a.title.localeCompare(b.title,'pt',{numeric:true}):b.date.localeCompare(a.date));
  box.innerHTML=r.map(card).join('');bind(box);
  cnt.textContent=(r.length===1?'1 clip':r.length+' clips')+' (títulos e legendas de exemplo)';empty.hidden=r.length>0;
 }
 tabs.onclick=e=>{if(!e.target.matches('.tab'))return;cat=e.target.textContent;tabs.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b===e.target));render()};
 [q,from,to,sort].forEach(el=>el.addEventListener('input',render));
 $('reset').onclick=()=>{q.value=from.value=to.value='';sort.value='new';cat='Tudo';tabs.querySelectorAll('.tab').forEach((b,i)=>b.classList.toggle('on',!i));render()};
 render();
}
if(page==='enviar'){
 const $=id=>document.getElementById(id);const form=$('form'),file=$('file'),drop=$('drop'),bar=$('bar'),msg=$('msg'),list=$('list');
 const KEY='tiramisu_envios_simulados';
 const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}};
 const save=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}};
 const show=(t,k)=>{msg.hidden=false;msg.className='msg '+(k||'');msg.textContent=t};
 const mb=b=>(b/1048576).toFixed(1)+' MB';
 function renderList(){const a=load();$('listbox').hidden=!a.length;list.innerHTML=a.map(e=>`<tr><td>${e.title}</td><td>${e.cat}</td><td>${e.author}</td><td>${e.file} (${e.size})</td><td>${e.status}</td></tr>`).join('')}
 function pick(){const f=file.files[0];drop.querySelector('span').textContent=f?f.name+' ('+mb(f.size)+')':'Formatos de vídeo, até 200 MB'}
 drop.onclick=()=>file.click();drop.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();file.click()}};
 file.onchange=pick;
 ['dragenter','dragover'].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.add('over')}));
 ['dragleave','drop'].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.remove('over')}));
 drop.addEventListener('drop',e=>{if(e.dataTransfer.files.length){file.files=e.dataTransfer.files;pick()}});
 form.onsubmit=async e=>{e.preventDefault();
  const f=file.files[0];
  if(!f)return show('Escolhe um ficheiro de vídeo antes de enviar.','err');
  if(!f.type.startsWith('video/'))return show('O ficheiro tem de ser um vídeo.','err');
  if(f.size>200*1048576)return show('O vídeo tem mais de 200 MB. Escolhe um mais pequeno.','err');
  const d=new FormData(form);
  // SIMULAÇÃO: aqui ligarias à base de dados real, por exemplo:
  // await fetch('https://O-TEU-SERVIDOR/api/clips',{method:'POST',body:d});
  show('A enviar...');bar.hidden=false;
  for(let p=0;p<=100;p+=5){bar.firstElementChild.style.width=p+'%';await new Promise(r=>setTimeout(r,70))}
  const a=load();a.unshift({title:d.get('title'),cat:d.get('cat'),author:d.get('author'),file:f.name,size:mb(f.size),status:'Pendente'});save(a);
  form.reset();pick();bar.hidden=true;bar.firstElementChild.style.width='0';renderList();
  show('Clip enviado (simulação). Fica pendente de aprovação.','ok');
 };
 renderList();
}
