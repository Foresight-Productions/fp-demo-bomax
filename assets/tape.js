/* One tape. It runs out sideways through the opening, an inch for a year, and lets go.
   After that it runs down the edge of the page in true CSS inches. */
(()=>{const D=document,$=s=>D.querySelector(s),root=D.documentElement;
const rule=$('.rule'),run=$('.run');let len=0;
if(rule){const build=()=>{len=run.offsetHeight;const n=Math.floor(len/96);let h='';for(let i=1;i<=n;i++)h+=`<b${i%12?'':' class="ft"'} style="top:${i*96}px">${i}</b>`;rule.firstElementChild.innerHTML=h;const f=Math.floor(n/12),r=n%12,o=$('#len');if(o)o.textContent=`${f} feet${r?` ${r} inch${r>1?'es':''}`:''}`};build();let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(build,250)});D.fonts?.ready.then(build);addEventListener('load',build)}
if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion:reduce)').matches){root.classList.remove('cine');return}
gsap.registerPlugin(ScrollTrigger);root.classList.add('cine');
const st=$('#tape .stick'),skies=[...D.querySelectorAll('.sky img')],sky=skies[1],world=$('.world'),said=$('.said'),bl=$('.blade'),bi=$('.blade>div'),hook=$('.hook'),box=$('.sky'),end=$('.c2'),dusk=$('.dusk'),lead=$('.lead');
let W,U,L,IW,IH,V={p:0,in:0,go:0},down=false;
const size=()=>{W=st.clientWidth;U=bi.offsetWidth/16;L=16*U;IW=sky.offsetWidth};
const ease=x=>x<.5?2*x*x:1-2*(1-x)*(1-x);
const draw=()=>{const t0=Math.min(W*.4,2.2*U),q=Math.min(1,V.p/.8),out=(t0+(L-t0)*q)*V.in,tip=out*(1-V.go)-14*V.go,cam=Math.max(0,tip-W*(W<700?.86:.8));
 world.style.transform=`translate3d(${-cam}px,0,0)`;bl.style.transform=`translate3d(${tip-L}px,0,0)`;bi.style.transform=`translate3d(${L-tip}px,0,0)`;hook.style.transform=`translate3d(${tip}px,0,0)`;
 dusk.style.opacity=1-V.go;for(const e of [said,lead]){e.style.opacity=Math.max(0,1-V.go*4);e.style.visibility=V.go>.3?'hidden':'visible'}
 const max=IW-W,goal=Math.max(0,Math.min(max,IW*.555-W*.5));skies.forEach(e=>e.style.transform=`translate3d(${-goal*ease(q)}px,0,0)`)};
const go=d=>{if(d===down)return;down=d;gsap.to(V,{go:d?1:0,duration:d?.55:.7,ease:d?'power2.in':'power2.out',onUpdate:draw,overwrite:'auto'});end.classList.toggle('on',d);if(d)gsap.timeline({delay:.53}).to(box,{y:-9,duration:.07}).to(box,{y:5,duration:.1}).to(box,{y:0,duration:.14})};
size();draw();root.classList.add('run-on');
gsap.to(V,{in:1,duration:1.15,delay:.15,ease:'power3.out',onUpdate:draw});
gsap.to(V,{p:1,ease:'none',scrollTrigger:{trigger:'#tape',start:'top top',end:'bottom bottom',scrub:.35,onRefresh:()=>{size();draw()}},onUpdate:()=>{draw();go(V.p>.86)}});
/* the edge */
const tip=$('.rule .tip');let busy=false,cur=0;const edge=y=>{cur=y;rule.firstElementChild.style.clipPath=`inset(0 0 ${Math.max(0,len-y)}px 0)`;tip.style.transform=`translate3d(0,${y}px,0)`};
const where=()=>Math.max(0,Math.min(len,innerHeight*.72-run.getBoundingClientRect().top));
const tick=()=>{if(!busy)edge(where())};ScrollTrigger.create({trigger:run,start:'top bottom',end:'bottom top',onUpdate:tick,onRefresh:tick});tick();
$('#letgo')?.addEventListener('click',e=>{e.preventDefault();busy=true;const o={y:cur};gsap.to(o,{y:0,duration:.6,ease:'power2.in',onUpdate:()=>edge(o.y),onComplete(){scrollTo({top:0,behavior:'instant'});busy=false;tick()}})});
})();
