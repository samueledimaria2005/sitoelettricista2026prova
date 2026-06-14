const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>{nav.classList.toggle('scrolled',window.scrollY>60);},{passive:true});
const hb=document.getElementById('hamburger'),mm=document.getElementById('mobile-menu'),mc=document.getElementById('mob-close');
hb.addEventListener('click',()=>{mm.classList.add('open');document.body.style.overflow='hidden';});
mc.addEventListener('click',()=>{mm.classList.remove('open');document.body.style.overflow='';});
mm.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mm.classList.remove('open');document.body.style.overflow='';}));
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});},{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();window.scrollTo({top:t.offsetTop-nav.offsetHeight-16,behavior:'smooth'});});});
const f=document.getElementById('contact-form');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.btn-submit');b.innerHTML='<i class="fas fa-check"></i> Richiesta inviata!';b.disabled=true;b.style.background='#4caf50';b.style.color='#fff';});}