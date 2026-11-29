const g=document.getElementById('glow');
addEventListener('pointermove',e=>{g.style.setProperty('--x',e.clientX+'px');g.style.setProperty('--y',e.clientY+'px')});
const o=document.querySelector('.o');
if(o){const w=['Stories','Brands','Worlds','Movements'];let i=0;
 const type=(t,n=0)=>{o.textContent=t.slice(0,n);if(n<t.length)setTimeout(()=>type(t,n+1),70);else setTimeout(()=>{i=(i+1)%w.length;type(w[i])},1800)};type(w[0])}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const n=+e.target.dataset.n;let c=0;const s=Math.max(1,Math.ceil(n/40));
 const t=setInterval(()=>{c=Math.min(n,c+s);e.target.textContent=c+(e.target.dataset.p||'');if(c>=n)clearInterval(t)},35)}));
document.querySelectorAll('[data-n]').forEach(e=>io.observe(e));

const pt=document.getElementById('pt');
if(pt&&matchMedia('(pointer:fine)').matches){const im=pt.querySelector('img'),s=pt.querySelectorAll('.sh');
 addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
  im.style.transform=`rotateY(${x*9}deg) rotateX(${-y*9}deg)`;s.forEach((n,k)=>n.style.translate=`${x*(k?-26:26)}px ${y*(k?-26:26)}px`)})}
