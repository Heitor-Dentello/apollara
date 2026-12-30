// Números que sobem quando entram na tela. O valor final já está no HTML: sem JavaScript, nada some.
const fmt=n=>n.toLocaleString('pt-BR');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);
    const el=e.target,fim=+el.dataset.ate,dur=fim<20?2200:1500;let t0;
    const passo=t=>{t0??=t;const x=Math.min(1,(t-t0)/dur);el.textContent=fmt(Math.round(fim*(1-(1-x)**2)));if(x<1)requestAnimationFrame(passo)};
    requestAnimationFrame(passo)}),{threshold:.6});
  document.querySelectorAll('[data-ate]').forEach(el=>{el.style.minWidth=el.offsetWidth+'px';o.observe(el)});
}
