document.querySelectorAll('.js-mail').forEach(a=>{const m=a.dataset.u+'@'+a.dataset.d;a.href='mailto:'+m;a.textContent=m;});
const list=document.getElementById('pub-list');
if(list){const q=document.getElementById('pub-search'),chips=[...document.querySelectorAll('.chip')],empty=document.getElementById('pub-empty');let f='all';
const run=()=>{const s=q.value.trim().toLowerCase();let n=0;list.querySelectorAll('.pub').forEach(li=>{const show=(f==='all'||li.dataset.areas.split(' ').includes(f))&&(!s||li.dataset.text.includes(s));li.hidden=!show;if(show)n++;});empty.hidden=n>0;};
q.addEventListener('input',run);chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>x.classList.remove('active'));c.classList.add('active');f=c.dataset.filter;run();}));}
