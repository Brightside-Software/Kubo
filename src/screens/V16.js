// Généré depuis la maquette : template, styles et logique
export default {
  template: "\n<div class=\"r\" onMouseMove=\"{{move}}\"><section class=\"l\"><canvas id=\"space\" aria-hidden=\"true\" style=\"position:absolute;inset:0;width:100%;height:100%;display:block\"></canvas><img src=\"/img/kubo-white.png\" alt=\"Kubo\"><h1>Bienvenue dans votre futur espace.</h1></section>\n<main><h2>Continuer vers Kubo</h2><div class=\"m\" style=\"margin-bottom:10px\">Connexion ou première visite, tout se fait ici.</div>\n<button><img src=\"/img/google.webp\" alt=\"\">Continuer avec Google</button>\n<button style=\"background:#fff;color:#000;border-color:#fff\"><img src=\"/img/discord.webp\" alt=\"\">Continuer avec Discord</button>\n<div class=\"m\" style=\"text-align:center;font-size:13px;line-height:1.6;margin-top:8px\">En continuant, vous acceptez les <a href=\"#\">CGU</a> et la <a href=\"#\">politique de confidentialité</a>.</div></main></div>",
  css: "body{margin:0}.r{display:grid;grid-template-columns:1fr 1fr;height:100vh;background:#000;color:#ededed;font:14px Inter,sans-serif}\n.l{border-right:1px solid #1f1f1f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;text-align:center;padding:40px}\n.l img{width:190px;height:190px;animation:float 6s ease-in-out infinite}h1{font-size:34px;line-height:1.25;letter-spacing:-.03em;margin:0;max-width:420px}\nmain{width:360px;margin:auto;display:flex;flex-direction:column;gap:14px;animation:in .5s ease-out}h2{font-size:30px;margin:0;letter-spacing:-.02em}.m{color:#888}\nbutton{min-height:50px;border-radius:10px;border:1px solid #333;background:#000;color:#ededed;font:600 14px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}button img{width:20px;height:20px}a{color:#ededed}\n.l{position:relative;overflow:hidden}.l::before{content:\"\";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle 340px at var(--x,-999px) var(--y,-999px),#ffffff2b,#ffffff0d 45%,transparent 70%)}.l>img,.l>h1{position:relative;z-index:1}@keyframes float{50%{transform:translateY(-14px)}}@keyframes in{from{opacity:0;transform:translateY(14px)}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}",
  fonts: ["https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"],
  create(DCLogic) {
class Component extends DCLogic{
componentDidMount(){const slow=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?0.35:1;let last=0;
const loop=t=>{const c=document.getElementById('space');if(c&&c.clientWidth){const dt=Math.min(50,t-last||16)/1000*slow;this.draw(c,dt)}last=t;this.raf=requestAnimationFrame(loop)};this.raf=requestAnimationFrame(loop)}
componentWillUnmount(){cancelAnimationFrame(this.raf)}
zone(c){const l=c.parentElement,i=l.querySelector('img'),h=l.querySelector('h1');return{x0:Math.min(i.offsetLeft,h.offsetLeft)-6,x1:Math.max(i.offsetLeft+i.offsetWidth,h.offsetLeft+h.offsetWidth)+6,y0:i.offsetTop-24,y1:h.offsetTop+h.offsetHeight+16}}
init(W,H){const R=Math.random;this.stars=Array.from({length:150},()=>({x:R()*W,y:R()*H,r:R()<.9?R()*.9+.3:1.8,p:R()*6,v:2+R()*6}));
this.cubes=[[80,80,54],[W-90,100,34],[70,H-90,46],[W-100,H-100,66],[42,H/2,28],[W-44,H/2-70,32],[W/2,56,24],[W/2+40,H-60,30]].map(([x,y,s])=>({x,y,s,r:s*.9,vx:(R()<.5?-1:1)*(18+R()*26),vy:(R()<.5?-1:1)*(18+R()*26),a:[R()*6,R()*6,R()*6],w:[.2+R()*.5,.3+R()*.6,R()*.3]}))}
step(q,dt,W,H,z){q.x+=q.vx*dt;q.y+=q.vy*dt;const r=q.r;
if(q.x<r){q.x=r;q.vx=Math.abs(q.vx)}if(q.x>W-r){q.x=W-r;q.vx=-Math.abs(q.vx)}if(q.y<r){q.y=r;q.vy=Math.abs(q.vy)}if(q.y>H-r){q.y=H-r;q.vy=-Math.abs(q.vy)}
if(q.x+r>z.x0&&q.x-r<z.x1&&q.y+r>z.y0&&q.y-r<z.y1){const d=[[q.x+r-z.x0,'l'],[z.x1-q.x+r,'r'],[q.y+r-z.y0,'t'],[z.y1-q.y+r,'b']].filter(([,k])=>k==='l'?z.x0>=2*r:k==='r'?W-z.x1>=2*r:k==='t'?z.y0>=2*r:H-z.y1>=2*r).sort((m,n)=>m[0]-n[0])[0];
if(!d)return;const k=d[1];if(k==='l'){q.x=z.x0-r;q.vx=-Math.abs(q.vx)}else if(k==='r'){q.x=z.x1+r;q.vx=Math.abs(q.vx)}else if(k==='t'){q.y=z.y0-r;q.vy=-Math.abs(q.vy)}else{q.y=z.y1+r;q.vy=Math.abs(q.vy)}}}
cube(g,q){const h=q.s/2,[a,b,d]=q.a,V=[];for(let i=0;i<8;i++){let x=i&1?h:-h,y=i&2?h:-h,z=i&4?h:-h;
[y,z]=[y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];[x,z]=[x*Math.cos(b)+z*Math.sin(b),-x*Math.sin(b)+z*Math.cos(b)];[x,y]=[x*Math.cos(d)-y*Math.sin(d),x*Math.sin(d)+y*Math.cos(d)];
const k=420/(420-z);V.push([q.x+x*k,q.y+y*k,x,y,z])}
[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]].map(f=>{const n=[2,3,4].map(j=>f.reduce((s,i)=>s+V[i][j],0)/4/h);return{f,n}}).sort((m,o)=>m.n[2]-o.n[2]).forEach(({f,n})=>{if(n[2]<-.05)return;
const l=Math.max(0,-.45*n[0]-.65*n[1]+.6*n[2]),c=Math.round(38+200*l);g.fillStyle=`rgb(${c},${c},${c})`;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;g.beginPath();f.forEach((i,j)=>g[j?'lineTo':'moveTo'](V[i][0],V[i][1]));g.closePath();g.fill();g.stroke()})}
draw(c,dt){const W=c.clientWidth,H=c.clientHeight,k=window.devicePixelRatio||1;if(c.width!==Math.round(W*k)){c.width=Math.round(W*k);c.height=Math.round(H*k);this.init(W,H)}if(!this.cubes)this.init(W,H);
const g=c.getContext('2d'),z=this.zone(c);g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);
for(const s of this.stars){s.x=(s.x+s.v*dt)%W;s.p+=dt*1.6;g.globalAlpha=.35+.6*Math.abs(Math.sin(s.p));g.fillStyle='#fff';g.fillRect(s.x,s.y,s.r,s.r)}g.globalAlpha=1;
for(const q of this.cubes){this.step(q,dt,W,H,z);for(let i=0;i<3;i++)q.a[i]+=q.w[i]*dt;this.cube(g,q)}}
renderVals(){return{move:ev=>{const el=ev.currentTarget.querySelector('.l'),r=el.getBoundingClientRect(),k=el.offsetWidth/r.width;el.style.setProperty('--x',(ev.clientX-r.left)*k+'px');el.style.setProperty('--y',(ev.clientY-r.top)*k+'px')}}}}
return Component;
  },
};
