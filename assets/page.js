(()=>{const D=document,$=s=>D.querySelector(s),A=s=>[...D.querySelectorAll(s)];
const t=$('.nav-toggle'),l=$('#links');if(t){const set=o=>{l.classList.toggle('open',o);t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close the menu':'Open the menu')};t.onclick=()=>set(!l.classList.contains('open'));l.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&l.classList.contains('open')){set(false);t.focus()}})}
const bar=$('#bar');if(bar){const f=$('#ask');const s=()=>{const r=f.getBoundingClientRect();bar.classList.toggle('on',scrollY>innerHeight*.35&&!(r.top<innerHeight*.9&&r.bottom>0))};addEventListener('scroll',s,{passive:true});addEventListener('resize',s);s()}
const list=$('#list');if(!list)return;
const picks=[],msg=$('#job'),ln=$('#ln'),wd=$('#wd');let last='';
const num=x=>{const v=parseFloat(x.value);return v>0&&v<10000?v:0};
const say=()=>{const a=num(ln),b=num(wd),z=a&&b?` The biggest one is about ${a} by ${b} feet, ${Math.round(a*b).toLocaleString('en-US')} square feet.`:a||b?` The biggest one is about ${a||b} feet long.`:'';if(!picks.length)return z?'Hi Bo, I have a job for you.'+z:'';const p=picks.map(x=>x.toLowerCase());return `Hi Bo, I have ${p.length===1?'one thing':p.length+' things'} for you: ${p.length>1?p.slice(0,-1).join(', ')+' and '+p.at(-1):p[0]}.${z}`};
const put=()=>{const n=say(),v=msg.value;if(!v.trim())msg.value=n;else if(last&&v.startsWith(last))msg.value=n+v.slice(last.length);else if(!last&&n)msg.value=n+'\n'+v;else if(v.startsWith(last)===false){return}last=n};
const show=()=>{const n=say();$('#say').textContent=n||'Nothing yet. Tap a job, big or small.';$('#count').textContent=picks.length?picks.length:'0';$('#mail').href='mailto:bomaxcontracting@gmail.com?subject='+encodeURIComponent('Work at my place')+'&body='+encodeURIComponent(n);put()};
const tog=(b,x)=>{const i=picks.indexOf(x);i<0?picks.push(x):picks.splice(i,1);b.setAttribute('aria-pressed',i<0);show()};
A('#list .w').forEach(b=>b.onclick=()=>tog(b,b.dataset.j||b.textContent));
const add=()=>{const v=$('#own').value.trim().replace(/\s+/g,' ').slice(0,80);if(!v)return;const b=D.createElement('button');b.type='button';b.className='w';b.textContent=v;$('#mine').append(b);b.onclick=()=>tog(b,v);tog(b,v);$('#own').value=''};
$('#add').onclick=add;$('#own').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();add()}});
[ln,wd].forEach(x=>x.addEventListener('input',show));
const w=new URLSearchParams(location.search).get('job');if(w)A('#list .w').filter(b=>(b.dataset.j||b.textContent).toLowerCase()===w.toLowerCase()).forEach(b=>b.click());
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a preview, so the form is not connected yet. Call (509) 762-2606.'});show();
})();
