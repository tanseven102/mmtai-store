const pauseBtn=document.querySelector('#pause'),cards=[...v.children],screenFx=document.querySelector('canvas'),ctx=screenFx.getContext('2d')
let sparks=[],last=-1,at=0,side=0
function stopShow(flag){stopped=flag;pauseBtn.textContent=flag?T.tiep:T.dung;if(flag){sparks=[];ctx.clearRect(0,0,screenFx.width,screenFx.height)}}
stopShow(stopped)
pauseBtn.onclick=()=>stopShow(!stopped)
for(const [id,n] of [['prev',1],['next',-1]])document.getElementById(id).onclick=()=>{stopShow(true);g=(Math.round(g/40)+n)*40;ve()}
function sizeFx(){screenFx.width=screenFx.clientWidth;screenFx.height=screenFx.clientHeight}
sizeFx();addEventListener('resize',sizeFx)
function burst(x,y){
const color=['#ffd888','#ff91a7','#afffff'][side++%3]
for(let i=0;i<64;i++){let angle=i*2.4,speed=(.35+Math.random()*.65)*Math.min(125,screenFx.width*.15);sparks.push({x,y,color,dx:Math.cos(angle)*speed,dy:Math.sin(angle)*speed,start:performance.now()})}}
function drawFx(now){
if(last!==cu){last=cu;cards.forEach((b,i)=>b.className=i===cu?'active':i===(cu+1)%count?'right':i===(cu+count-1)%count?'left':'')}
if(!stopped){
let w=screenFx.width,h=screenFx.height
if(now>at){burst(w*(side%2?.91:.09),h*(.14+Math.random()*.18));at=now+1100}
ctx.clearRect(0,0,w,h)
sparks=sparks.filter(p=>{
let f=(now-p.start)/1800;if(f>=1)return false
let r=1-(1-f)**3,q=1-(1-f+.048)**3
ctx.strokeStyle=p.color;ctx.globalAlpha=(1-f)*.9;ctx.lineWidth=2.6;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(p.x+q*p.dx,p.y+q*p.dy+65*f*f);ctx.lineTo(p.x+r*p.dx,p.y+r*p.dy+65*f*f+1);ctx.stroke();return true})}
requestAnimationFrame(drawFx)}
requestAnimationFrame(drawFx)
