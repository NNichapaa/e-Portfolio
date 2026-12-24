const toggle=document.getElementById('navToggle');const menu=document.getElementById('navMenu');
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.appear').forEach(el=>observer.observe(el));
document.querySelectorAll('.filters button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');const f=btn.dataset.filter;document.querySelectorAll('.certificate').forEach(card=>card.hidden=f!=='all'&&card.dataset.type!==f);}));
const viewer=document.getElementById('viewer'),viewerImg=document.getElementById('viewerImg'),caption=document.getElementById('viewerCaption');
function closeViewer(){viewer.classList.remove('open');viewer.setAttribute('aria-hidden','true');viewerImg.src='';document.body.style.overflow='';}
document.querySelectorAll('.cert-image').forEach(btn=>btn.addEventListener('click',()=>{viewerImg.src=btn.dataset.src;viewerImg.alt=btn.dataset.title;caption.textContent=btn.dataset.title;viewer.classList.add('open');viewer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}));
document.getElementById('viewerClose').addEventListener('click',closeViewer);
viewer.addEventListener('click',e=>{if(e.target===viewer)closeViewer();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeViewer();});
