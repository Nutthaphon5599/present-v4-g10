const revealEls=document.querySelectorAll('.reveal');
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
revealEls.forEach(el=>revealObserver.observe(el));

const progressBar=document.getElementById('progressBar');
window.addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;progressBar.style.width=(scrollY/h*100)+'%'});

document.addEventListener('mousemove',e=>{const g=document.querySelector('.cursor-glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});

const sections=[...document.querySelectorAll('main>.section')];
let current=0;
const label=document.getElementById('sectionLabel');
function updateCurrent(){let nearest=0,best=Infinity;sections.forEach((s,i)=>{const d=Math.abs(s.getBoundingClientRect().top);if(d<best){best=d;nearest=i}});current=nearest;label.textContent=`${current+1} / ${sections.length}`}
window.addEventListener('scroll',updateCurrent,{passive:true});
function go(delta){current=Math.max(0,Math.min(sections.length-1,current+delta));sections[current].scrollIntoView({behavior:'smooth'});label.textContent=`${current+1} / ${sections.length}`}
document.getElementById('prevSection').onclick=()=>go(-1);document.getElementById('nextSection').onclick=()=>go(1);

async function enterPresentation(){document.body.classList.add('presentation');try{await document.documentElement.requestFullscreen()}catch(e){}updateCurrent()}
async function exitPresentation(){document.body.classList.remove('presentation');if(document.fullscreenElement)await document.exitFullscreen()}
document.getElementById('presentBtn').onclick=enterPresentation;document.getElementById('fullScreenHero').onclick=enterPresentation;document.getElementById('exitPresent').onclick=exitPresentation;
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('presentation')});
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='PageDown')go(1);if(e.key==='ArrowLeft'||e.key==='PageUp')go(-1);if(e.key==='Escape'&&document.body.classList.contains('presentation'))exitPresentation()});

const towerImage=document.querySelector('.tower-image img');
document.querySelectorAll('.tower-item').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tower-item').forEach(x=>x.classList.remove('active'));btn.classList.add('active');towerImage.style.opacity=.25;setTimeout(()=>{towerImage.src=btn.dataset.img;towerImage.style.opacity=1},180)}));

const dialog=document.getElementById('lightbox'),lightImg=document.getElementById('lightboxImg'),cap=document.getElementById('lightboxCaption');
document.querySelectorAll('[data-lightbox]').forEach(img=>img.addEventListener('click',()=>{lightImg.src=img.src;cap.textContent=img.alt;dialog.showModal()}));
document.getElementById('lightboxClose').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
