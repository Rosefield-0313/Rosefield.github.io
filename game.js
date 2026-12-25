document.getElementById('restart').onclick=()=>{if(confirm('처음부터 다시 시작할까요?'))location.reload()}

// 여섯 방 원고. 따옴표 안에 쓰고, 페이지마다 쉼표로 구분하세요.
// 예시 ["첫 페이지", "두 번째 페이지"]
const rooms=[
{title:"식탁",text:[],guide:"그날은 다들 피곤했어."},
{title:"전화기",text:[],guide:"네가 잘못 들었겠지."},
{title:"의자",text:[],guide:"가만히 있었으면 금방 끝났잖니."},
{title:"시계",text:[],guide:"기다리는 법도 배워야지."},
{title:"공책",text:[],guide:"다 널 위해서였어. 그걸 아직도 모르니?"},
{title:"거울",text:[],guide:"넌 꼭 기억하고 싶은 것만 기억하더라."}
]
const $=s=>document.querySelector(s),c=$('canvas').getContext('2d'),a=$('article'),L=$('#loc')
let state='intro',x=135,y=157,t=0,start=0,last=0,walk=false,dir=0,keys={},seen=0,queue=[],done,seed,idx=0,near=-1
let shadow=false
const R=(X,Y,w,h,col)=>{c.fillStyle=shadow?(col===W?"#aaa":col==="#0e0b14cc"?"#080808cc":col==="#bea990"?"#666":"#090909"):col;c.fillRect(Math.floor(X),Math.floor(Y),w,h)},B='#09080e',D='#211924',P='#49313a',W='#cdbb96',red='#903846',rand=n=>(seed=seed*16807%2147483647)%n
function oval(x,y,w,h,col){
for(let j=-h;j<=h;j++){let d=Math.round(w*Math.sqrt(1-j*j/h/h));R(x-d,y+j,d*2+1,1,col)}}
function path(d,color){c.fillStyle=color;c.fill(new Path2D(d))}
function disc(x,y,w,h,col){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=col;c.fill()}
const hood=[
'         566655',
'       564443345',
'      64333222235',
'     5432221111235',
'    543211122211245',
'   5432123455432124',
'   43213532223452135',
'  543135210001235124',
'  4321521000000124235',
'  4313410000000015224',
' 53213200000000013224',
' 532121000000000012235',
' 432111000000000112235',
' 432111100000001112235',
' 532211110000011121234',
' 432321111101111231234',
' 543234211111112431235',
'  5432345321123432235',
'   54322334554322235',
'    543322232222345',
'     345433223344',
'       23455443']
function guide(x,y,sit){
let walking=state==='road'||(state==='approach'||state==='unseal')&&walk,beat=walking?Math.sin(t*5.8):0,step=Math.round(beat*2),lift=Math.round(Math.abs(beat)),p=['#000','#0b0b0b','#1d1d1d','#323232','#505050','#737373','#aaa','#ddd']
c.save();c.translate(Math.round(x),Math.round(y))
for(let j of [-1,1]){
let u=j*4+step*j
R(u-2,-8,5,7,p[2]);R(u-2,-3,6,3,p[3]);R(u-2,-1,6,1,p[5])}
c.translate(0,lift+(sit?17:0))
for(let j=0;j<(sit?15:32);j++){
let w=8+Math.floor(j*.15)+(sit?Math.floor(j*.4):0)
for(let i=-w;i<=w;i++){
let a=i/w,fold=Math.round(a*9+Math.sin(j*.14+a)*1.2)
let k=Math.abs(i)===w?4:Math.abs(i)===w-1?2:fold===-5||fold===2?3:fold===-4||fold===3?1:2
R(i,-36+j+(j>27?Math.round(Math.sin(i*1.24+beat)):0),1,1,p[k])}}
for(let side of [-1,1]){
c.save();c.scale(side,1)
let swing=side*step
for(let j=0;j<20;j++){
let u=7+Math.floor(j*.22+swing*j/15)
R(u,-39+j,6,1,p[2]);R(u+5,-39+j,1,1,p[j<7?5:4]);R(u+1,-39+j,1,1,p[1])
if(j>15)R(u,-39+j,6,1,p[j===16?4:1])}
let hand=12+Math.floor(swing*19/15)
R(hand,-19,3,4,p[5]);R(hand+1,-19,1,5,p[7]);R(hand-1,-18,1,2,p[6]);R(hand+2,-16,1,2,p[4])
for(let j=0;j<11;j++){let u=j+1
R(u,-28-j,1,3,p[1]);R(u,-29-j,1,1,p[4]);R(u,-32-Math.floor(j*.6),1,1,p[3])}
c.restore()}
R(-1,-32,3,3,p[5]);R(0,-32,1,4,p[7]);R(0,-26,1,10,p[3])
for(let j=0;j<hood.length;j++)for(let i=0;i<hood[j].length;i++)if(hood[j][i]!==' ')R(i-11+(walking?1:0),j-56,1,1,p[+hood[j][i]])
c.restore()}
const cast=new Image();cast.src='./assets/images/cast.png'
const textures=[]
function stairs(q){
R(0,0,320,224,'#000')
let wait=q;q=Math.max(0,q-2.45)
q/=1.6
let f=q/.93,k=Math.floor(f),p=f-k,z0=k+ease(p),eye=.97-.18*(k+ease((p-.27)/.55))+.026*Math.sin(2*Math.PI*p),sway=.044*Math.cos(Math.PI*z0),pitch=.83+.036*Math.sin(Math.PI*ease((wait-.65)/1.4))+.016*Math.sin(6.283*p),sn=Math.sin(pitch),cs=Math.cos(pitch)
function point(x,y,z){
let d=(z-z0)*.29,h=eye-y,w=d*cs+h*sn
return [160+182*(x-sway)/w,112+182*(h*cs-d*sn)/w,w]}
function ink(l){return 'rgb('+[l,l,l].join(',')+')'}
function line(a,b,w,col){c.beginPath();c.moveTo(...a.slice(0,2));c.lineTo(...b.slice(0,2));c.lineWidth=w;c.strokeStyle=ink(col);c.stroke()}
c.save();c.translate(160,112);c.rotate(.013*Math.sin(z0*Math.PI));c.translate(-160,-112)
for(let i=k+34;i>=k;i--){
let h=-i*.18,A=point(-.72,h,i),E=point(.72,h,i),F=point(-.72,h,i+1),G=point(.72,h,i+1),l=Math.min(1,1.55*Math.exp(-.21*(i-z0)))
let id=i%6
if(!textures[id]){
let b=document.createElement('canvas');b.width=768;b.height=126;let ctx=b.getContext('2d'),im=ctx.createImageData(768,126)
for(let j=0;j<im.data.length;j+=4){let n=52+rand(44);im.data.set([n,n,n,255],j)}
ctx.putImageData(im,0,0)
for(let j=0;j<3500;j++){ctx.fillStyle=rand(2)?'#0003':'#fff1';ctx.fillRect(rand(768),rand(126),rand(13),rand(4))}
let shade=ctx.createLinearGradient(0,0,0,126)
for(let [v,col] of [[0,'#ddd6'],[.04,'#0002'],[.3,'#0001'],[.97,'#0009'],[1,'#000e']])shade.addColorStop(v,col)
ctx.fillStyle=shade;ctx.fillRect(0,0,768,126);textures[id]=b}
c.save();c.beginPath();for(let a of [A,E,G,F])c.lineTo(a[0],a[1]);c.closePath();c.clip()
c.fillStyle='black';c.fillRect(0,0,320,224);c.globalAlpha=l
c.drawImage(textures[id],A[0],F[1],E[0]-A[0],A[1]-F[1]+1);c.restore()
line(F,G,1/F[2],165*l)
for(let s of [-1,1]){
let u=s*.68,b=point(u,h,i),a=point(u,h-.18,i+1)
line(b,a,5/b[2],30*l)
if(i<=k&&z0-k>.35)continue
for(let height of [.49,.88]){
let v=point(u,h+height,i),w=point(u,h+height-.18,i+1)
if(i%2===0){line(b,v,6/v[2],40*l);line(point(u-.008,h,i),point(u-.008,h+height,i),1/v[2],169*l)}
for(let [r,L] of [[10,30],[6,69],[2,195]])line(v,w,r/v[2],L*l)}}
}
c.restore()
R(0,0,320,224,'rgba(0,0,0,'+Math.max(1-ease(wait),ease((q-11.1)/1.1))+')')
if(q>12.3){scene('dark','지하실　→')}}
function hall(){
let still=state==='still'
R(0,0,320,224,'#000')
near=-1
for(let i=0;i<7;i++){
let u=i===6?160:i%2?304:16,v=i===6?44:219-Math.floor(i/2)*85,active=i===seen
R(u-15,v-43,30,43,active?'#fff':'#676767')
R(u-13,v-41,26,41,i<seen?'#100e1b':['#88717f','#667286','#956f71','#716170','#597877','#806c5f','#b69c85'][i])
if(i>=seen)for(let j of [0,18]){R(u-10,v-38+j,20,15,'#0005');R(u-9,v-37+j,18,13,'#fff2')}
R(u-13,v,26,2,active?'#ddd':'#111');R(u+8,v-20,2,2,W)
if(gap(u-15,v-43,u+15,v)<18)near=i
if(active&&i<6){c.save();c.translate(u+(i%2?-29:29),v);c.scale(.71,.71);guide(0,0,false);c.restore()}}
if(seen===6)guide(181,119,true)
c.save();c.translate(x,y);c.scale(.72,.72);doll(0,0,false,still);c.restore()
if(!still&&!done)L.textContent='규환지옥　'+seen+' / 6'+(near>=0?'　Z':'')}
const spots=[[56,110,'싱크대'],[170,86,'사진'],[434,86,'지하실 문'],[60,306,'손'],[405,275,'기계'],[241,220,'책'],[330,101,'괘종시계'],[120,245,'수화기'],[462,161,'서랍'],[23,110,'술병']]
let tv=false,pausedClock=false,drawer=false,origin
let focusId=-1
const zones=[[40,66,106,108],[151,22,190,83],[416,32,452,83],[5,296,65,320],[370,216,440,275],[195,178,287,219],[310,8,350,94],[90,200,150,245],[434,118,506,160],[5,59,39,108]]
function gap(l,u,r,b){return Math.hypot(Math.max(l-x,0,x-r),Math.max(u-y,0,y-b))}
function closest(){
let best=-1,d=27
zones.forEach((bounds,i)=>{let n=gap(...bounds);if(n<d){best=i;d=n}})
return best}
let match=null
function beginPairs(){
keys={}
const deck=[5,6,7,1,5,6,7,1]
for(let i=7;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
match={deck,open:[],found:new Set(),cursor:0,tries:0,until:0}
show('','pairs')
a.innerHTML='<div id="status"></div><button id="returnHome">나가기 ×</button><div id="hint"></div>'
$('#returnHome').onclick=e=>{e.stopPropagation();exitPairs()}
pairStatus()}
function exitPairs(){match=null;keys={};show();L.textContent='집'}
function pairStatus(){
let m=match,won=m.found.size===8
$('#status').textContent=won?'네 쌍을 모두 찾았다.':'그림 맞추기　'+m.found.size/2+' / 4'
$('#hint').textContent=won?m.tries+'번 만에 완성　·　터치 또는 Z로 돌아가기':'같은 그림 두 장을 골라 봐.　터치 / 방향키 + Z'
}
function chooseCard(i){
let m=match
if(!m)return
if(m.found.size===8)return exitPairs()
if(m.until||m.found.has(i)||m.open.includes(i))return
m.cursor=i;m.open.push(i)
if(m.open.length===2){
m.tries++
let [l,r]=m.open
if(m.deck[l]===m.deck[r]){m.found.add(l);m.found.add(r);m.open=[]}
else m.until=t+.92
pairStatus()}}
function pairKey(k){
if(k==='escape'||k==='x')return exitPairs()
if(['z','enter',' '].includes(k))return chooseCard(match.cursor)
let delta={a:-1,arrowleft:-1,d:1,arrowright:1,w:-4,arrowup:-4,s:4,arrowdown:4}[k]
if(delta)match.cursor=(match.cursor+delta+8)%8}
function pairTap(e){
if(match.found.size===8)return exitPairs()
let rect=c.canvas.getBoundingClientRect(),u=(e.clientX-rect.left)*320/rect.width,v=(e.clientY-rect.top)*224/rect.height
if(u>=32&&u<288&&v>=37&&v<185)chooseCard(Math.floor((u-32)/64)+4*Math.floor((v-37)/74))}
function drawPairs(){
let m=match
if(m.until&&t>=m.until){m.open=[];m.until=0}
L.textContent='카드놀이　'+m.tries+'회'
R(0,0,320,224,'#09070bd4')
R(25,32,270,158,'#756251');R(26,33,268,156,'#162623')
for(let i=0;i<8;i++){
let u=37+i%4*64,v=41+Math.floor(i/4)*74,found=m.found.has(i),up=found||m.open.includes(i)
R(u+2,v+3,54,65,'#07070b')
R(u-1,v-1,56,67,i===m.cursor?'#ffdfa0':found?'#89b093':'#725b51')
R(u,v,54,65,up?'#cbb693':'#552030')
if(up){
R(u+2,v+2,50,61,'#382932');R(u+3,v+3,48,59,'#e6d6b3')
c.save();c.translate(u+2,v+13);c.scale(.5,.5);closeView(m.deck[i],true);c.restore()
c.fillStyle='#432432';c.font='7px monospace';c.textAlign='center'
c.fillText(spots[m.deck[i]][2],u+27,v+55);c.textAlign='start'
if(found){R(u+23,v+4,8,2,'#467356');R(u+25,v+3,4,4,'#467356')}
}else{
R(u+3,v+3,48,59,'#b5856c');R(u+4,v+4,46,57,'#391826')
for(let j=0;j<9;j++)for(let k=0;k<7;k++)R(u+7+k*6,v+7+j*6,2,2,(j+k)%2?'#763b40':'#522634')
for(let j=-13;j<=13;j++){let w=13-Math.abs(j);R(u+27-w,v+32+j,w*2+1,1,'#bc8a6b');if(w>1)R(u+29-w,v+32+j,w*2-3,1,'#481c2d')}
oval(u+27,v+32,6,3,W);oval(u+27,v+32,2,3,B)}
}}

function closeView(i,mini=false){
seed=500+i
c.save();if(!mini){R(0,0,320,224,'#06050a61');c.translate(60,5);c.scale(2,2)}
const dark='#211922',m='#776257',hi='#e5d2ab',f='#ad8d67',k='#0e0b12',g='#557472',z='#a4b4a0'
function box(x,y,w,h,col,edge=k){R(x-1,y-1,w+2,h+2,edge);R(x,y,w,h,col)}
function fleck(x,y,w,h,n){for(let j=0;j<n;j++)R(x+rand(w),y+rand(h),1+rand(2),1,rand(2)?'#fff1':'#0003')}
oval(50,63,39,3,'#000')
if(i===0){
box(9,32,82,26,m);R(9,32,82,3,W);R(10,51,80,7,P)
box(15,35,70,15,'#393b3c');R(18,38,64,10,'#222326');R(21,46,55,2,'#59574d')
box(27,13,6,20,'#798080');box(28,11,24,6,'#798080')
R(29,13,21,1,hi);R(29,15,1,16,W);box(47,16,6,4,m)
oval(50,44,6,2,k);for(let j=0;j<3;j++)R(47+3*j,43,1,2,m)
let v=t*19%26;R(49,20+Math.min(v,21),2,3,z);if(v>21){oval(50,43,Math.floor(v-18),2,z);oval(50,43,Math.floor(v-19),1,k)}
fleck(10,34,79,22,150)
}else if(i===1){
box(25,4,50,59,'#583928',m);box(28,7,44,53,f);box(31,10,38,47,'#827162')
oval(50,26,11,14,dark);oval(50,29,9,11,'#bea281')
R(41,20,19,6,dark);R(42,26,16,4,'#463238');R(49,30,2,4,m);R(47,36,6,1,P)
R(46,39,8,5,m);oval(50,51,17,9,D);R(32,52,36,5,D);R(33,57,35,3,f)
for(let j=0;j<6;j++)R(44+j,42+j,12-j*2,1,W)
fleck(31,11,36,45,190);for(let j=0;j<35;j++)R(33+j,54-j,1,2,'#ffffff30')
}else if(i===2||i>=10){
box(29,4,42,61,P,m);box(33,7,34,58,'#000')
if(i!==2&&i!==16){box(34,8,32,57,'#57453f');for(let j of [12,38])box(38,j,24,22,P,m);oval(61,34,3,3,W);R(60,33,2,1,hi);fleck(35,8,30,54,80)}
else for(let j=0;j<6;j++)R(33+j*2,64-j*3,34-j*4,1,'#44323a')
}else if(i===3){
for(let j=0;j<44;j++)oval(18+rand(61),42+rand(14),rand(6)+1,1,'#481622')
box(6,30,29,19,P);R(29,29,6,22,dark);R(34,32,21,15,'#ad9989');oval(52,38,12,10,'#c0b3a0')
for(let j=0;j<4;j++){let w=[22,29,25,18][j],v=29+j*5;R(56,v,w,4,'#958678');R(56,v,w-2,2,'#d6ceb9');R(66,v,2,3,P)}
for(let j=0;j<12;j++)R(44+j,30-j,7,5,'#bfb29b')
fleck(34,32,25,14,35)
}else if(i===4){
box(12,11,76,47,m);box(16,15,56,38,'#152522');box(19,18,50,32,'#304333')
for(let j=0;j<6;j++){let u=21+j*8;box(u,21,5,8,P);box(u,32+j%3*3,5,8,hi);R(u+2,35+j%3*3,1,3,j%2?red:k)}
for(let j=0;j<16;j++)R(19,18+j*2,50,1,'#0002')
for(let v of [21,32]){oval(80,v,4,4,k);R(80,v-3,1,4,W)}
for(let j=0;j<5;j++)R(76,40+j*2,9,1,k);R(22,58,56,4,P)
}else if(i===5){
box(10,16,80,44,'#702738');R(13,17,74,40,m)
for(let side of [-1,1])for(let j=0;j<36;j++){
let u=side<0?49-j:50+j,v=16-Math.round(3*Math.sin(j/12))
R(u,v,1,39,j<3?f:W);R(u,v,1,1,hi)}
for(let j=0;j<12;j++)for(let side of [16,54])R(side,22+j*2,rand(10)+19,1,m)
R(49,42,2,20,red);fleck(15,17,70,34,90)
}else if(i===6){
box(32,6,36,58,'#61402c');box(29,4,42,4,m);box(29,61,42,4,m)
box(36,32,28,27,dark);let shift=pausedClock?0:Math.sin(t*3)*7
for(let j=0;j<20;j++)R(50+j*shift/20,33+j,1,1,f)
oval(50+shift,52,5,5,f);oval(49+shift,51,3,3,hi)
oval(50,21,15,15,k);oval(50,21,13,13,W)
for(let j=0;j<12;j++)R(50+11*Math.cos(j*Math.PI/6),21+11*Math.sin(j*Math.PI/6),1,2,k)
R(50,12,1,10,k);R(43,21,8,1,k)
}else if(i===7){
for(let j=0;j<55;j++)R(8+j,21+j*.73+Math.sin(j*2)*2,3,3,P)
box(23,24,54,30,'#53202b');R(24,48,52,6,'#301621')
box(16,13,68,7,'#782f40');for(let u of [15,70]){box(u,16,15,11,'#742737');R(u,25,15,3,k)}
R(22,14,56,1,'#bf716b');oval(50,36,14,12,'#ac9277');oval(50,36,6,5,P)
for(let j=0;j<10;j++)oval(50+10*Math.cos(j*.62),36+8*Math.sin(j*.62),2,2,k)
fleck(18,13,62,15,125)
}else if(i===8){
box(18,9,64,46,m)
for(let j=0;j<3;j++){let v=12+14*j+(drawer&&j===2?10:0);box(20,v,60,12,'#694436');R(21,v,58,1,f);box(44,v+4,12,3,f)}
if(drawer){R(20,39,60,10,k);R(46,40,8,7,W);R(41,45,13,3,W)}
}else if(i===9){
for(let j=0;j<32;j++){let v=17+Math.abs(j%14-7)*3+Math.floor(j/7)%2*4;R(25+j,v,1,42-v+17,j<6||j>28?g:'#203533');R(25+j,v,1,2,z)}
R(28,40,26,13,f);R(29,42,24,9,W);oval(41,46,5,4,'#753634');R(26,57,30,2,g)
for(let j=0;j<24;j++){R(60+j,48-j*.54,2,9,g);R(60+j,48-j*.54,2,1,z)}
for(let j=0;j<13;j++){let u=15+rand(70),v=56+rand(8);R(u,v,4,1,z);R(u+1,v-2,1,2,g)}
}
c.restore()}
function inspect(){
let i=closest();focusId=i
if(i===2){origin=[x,y];say(['지하실 문'],()=>scene('enter','지하실 문'));return}
if(i===4)tv=true
if(i===6)pausedClock=!pausedClock
if(i===8)drawer=!drawer
say([
['물방울이 떨어진다.','손을 아무리 뻗어도 닿지 않는다.'],
['그 사람.'],[],
['구석에 손 하나가 놓여 있다.','창백하고 마른 손이다. 손가락 마디마다 핏자국이 검게 말라붙었다.'],
['그 사람이 즐겨하던 카드놀이다.'],
['제목은 도구라 마구라.','이렇게 읽힌다. "태아야, 태아야 왜 이리 동요하느냐. 어미의 마음을 알고 나니, 두려운 게냐?"'],
[pausedClock?'추를 붙잡았다. 시간이 멈췄다.':'추를 살짝 밀었다. 다시 움직인다.'],
['마지막으로 온 전화가 언제인지 기억이 나지를 않는다.','먼지가 빼곡히 쌓여있다.'],
[drawer?'서랍 속에는 한 짝뿐인 작은 양말이 있다.':'서랍을 밀어 넣었다.'],
['알싸한 향이 코 끝을 맴돈다.']
][i]||['방 오른쪽 위에 문이 열려 있다.'],i===4?beginPairs:()=>{})}
function home(q){
let entering=state==='enter'
if(entering){let f=ease(q/1.1);x=origin[0]+(434-origin[0])*f;y=origin[1]+(89-origin[1])*f-34*ease((q-1.1)/1.2);walk=true;dir=3}
let cx=Math.round(Math.min(192,Math.max(0,x-160))),cy=Math.round(Math.min(112,Math.max(0,y-112)))
c.save();c.translate(-cx,-cy)
for(let j=0;j<2;j++){c.save();c.translate(j*320,0);floor();c.restore()}
R(0,224,512,112,'#30212a')
for(let j=224;j<336;j+=9){R(0,j,512,1,B);for(let i=rand(60);i<512;i+=60)R(i,j,1,9,D)}
for(let j=0;j<580;j++){let u=rand(512),v=85+rand(251);if(u<72||u>450||v>284||j%7===0)R(u,v,rand(14),rand(6),[B,P,'#635347','#49423b'][rand(4)])}
path('M25 49 L86 49 L233 253 L78 223Z','#eddbba14')
for(let i=0;i<8;i++){R(18,82+i*17,472,2,'#09081218')}
R(82,124,109,69,'#562b35');R(85,127,103,63,'#905445');R(87,129,99,59,'#492632')
for(let i=0;i<14;i++)for(let j=0;j<8;j++)if((i+j)%2===0)R(90+i*7,131+j*7,3,3,'#714035')
for(let i=0;i<85;i++)R(82+rand(107),124+rand(68),rand(11),1,'#22101c77')
for(let i=0;i<9;i++){let u=207+i*10;R(u,23+rand(8),7,13,'#93775f');R(u+2,32,3,5,D)}
R(22,12,67,51,B);R(25,15,61,45,'#66625d');R(52,15,3,46,D);R(23,36,65,3,D)
for(let j=0;j<8;j++)R(16+j*3,9,4,51+rand(12),j%2?P:'#60323b')
R(5,68,101,39,B);R(6,68,99,10,'#766254')
for(let j=0;j<3;j++){R(10+j*31,81,28,22,P);R(20+j*31,84,7,2,B)}
R(41,69,31,5,D);R(47,55,3,15,B);R(47,54,12,3,B);R(56,58+t*17%12,2,2,W)
for(let j=0;j<13;j++){let h=4+Math.abs(j%6-3)*2;R(11+j,72-h,1,h,'#20332d');R(11+j,72-h,1,1,'#a5bdb0')}
R(12,68,11,3,'#ab9264');R(16,68,3,3,red)
for(let j=0;j<9;j++){R(27+j,66-j*.5,1,5,'#243a32');R(27+j,66-j*.5,1,1,'#abc5ac')}
for(let j=0;j<5;j++)R(25+j*2,72+j%2,2,1,'#93a689')
R(151,16,39,44,B);R(154,19,33,38,'#746254');R(157,22,27,30,D)
oval(170,33,7,9,B);oval(170,35,5,6,'#aa896e');R(165,29,11,4,B)
R(166,34,9,2,'#513332');R(169,38,3,1,P);R(168,40,5,4,'#88644e')
oval(170,47,11,4,'#17131c');R(159,47,23,5,'#17131c');R(169,44,2,5,'#846852')
R(312,8,36,86,B);R(316,11,28,79,P);oval(330,30,12,12,W);R(330,22,1,9,B);R(323,30,8,1,B)
let a1=pausedClock?0:Math.sin(t*3)*6
for(let j=0;j<30;j++)R(330+a1*j/30,46+j,1,1,W)
oval(330+a1,77,4,5,W)
door(434,81,true)
R(438,122,68,37,B);for(let j=0;j<3;j++){let v=124+j*11+(j===2&&drawer?6:0);R(440,v,63,10,P);R(467,v+3,9,2,W)}
R(376,218,58,55,B);R(379,221,52,33,'#68504b');R(382,224,39,26,'#191920');R(425,229,3,3,red)
if(tv){R(383,225,37,24,'#203a31')
for(let i=0;i<5;i++){let u=385+i*7;R(u,227,5,7,'#6a3847');R(u,236+i%3*2,5,7,W);R(u+2,238+i%3*2,1,2,i%2?red:B)}}
else R(401,237,2,1,W)
R(201,184,81,33,B);R(201,181,81,23,'#63443c');R(229,186,24,12,W);R(240,186,1,12,P)
for(let j=0;j<5;j++)R(243,188+2*j,rand(8)+1,1,D)
R(95,210,50,34,P);R(107,201,25,14,B);R(104,199,31,5,'#722f39');oval(119,209,5,4,W)
for(let j=0;j<50;j++)R(104-j,202+j*.5+Math.sin(j)*2,2,2,B)
for(let j=0;j<45;j++)R(20+rand(44),304+rand(12),rand(10),3,'#531e28')
R(0,304,36,13,D);R(31,306,19,7,'#baa994');for(let j=0;j<4;j++){R(48,304+j*3,15-Math.abs(j-1)*3,2,'#d7c7ae');R(54,304+j*3,2,2,'#82383a')}
for(let i=0;i<21;i++)R(46+rand(50)-26+Math.sin(t*7+i)*6,277+rand(39)+Math.cos(t*6+i)*5,2,2,B)
if(entering){c.beginPath();c.rect(0,38,512,310);c.clip();c.globalAlpha=1-ease((q-1.4)/.95)}
doll(x,y,false,q<2&&!entering);c.restore()
if(entering){R(0,0,320,224,'rgba(0,0,0,'+ease((q-1.7)/1.1)+')');if(q>2.9)scene('stairs','지하실');return}
let j=closest();L.textContent=j<0?'집':spots[j][2]+'　Z'}
const extraCellar=417
let distance=0,glance=-5,glimpse=-1
function pen(d,col,w=.55){c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d))}
function relicEye(x,y,r){
c.save();c.translate(x,y);c.scale(r,r*Math.max(.05,Math.min(1,Math.abs(Math.sin(t*1.4+x))*12)))
path('M0 -9 Q-8 -1 0 9 Q8 -1 0 -9','#eee')
disc(.6,0,2.2,2.7,'black');disc(1,-1,.55,.55,'white');c.restore()}
const deerFrames=new Map()
let hidePixels
function paintedDeer(cycle,fast){
if(!cast.naturalWidth)return
let frame=Math.floor((cycle%1)*36),key=frame+(fast?0:36)
if(!deerFrames.has(key)){
let out=document.createElement('canvas');out.width=460;out.height=410
let ctx=out.getContext('2d')
if(!hidePixels){
let tmp=document.createElement('canvas');tmp.width=330;tmp.height=342
let tc=tmp.getContext('2d');tc.drawImage(cast,1041,512,495,512,0,0,330,342)
hidePixels=tc.getImageData(0,0,330,342).data}
let im=ctx.createImageData(460,410),p=im.data
let f=frame/36,a=f*2*Math.PI,energy=fast?1:.18
let hips=energy*4*Math.sin(a),chest=energy*4*Math.sin(a-1.1)
let nod=energy*.105*Math.sin(a-1.85)+.038*Math.cos(a),sn=Math.sin(nod),cs=Math.cos(nod)
let legs=[.06,.23,.57,.73].map((off,i)=>{
let phase=(f+off)%1,plant=fast?.43:.69,v=Math.max(0,(phase-plant)/(1-plant))
return {reach:energy*(phase<plant?1-2*phase/plant:2*ease(v)-1)*(fast?22:12),lift:energy*Math.sin(v*Math.PI)**2*17}})
for(let j=0;j<342;j++){
let y=171+j/2,taper=ease((y-270)/58),knee=Math.sin(ease((y-270)/59)*Math.PI)
for(let h=0;h<330;h++){
let pos=(j*330+h)*4
if(hidePixels[pos+3]<16)continue
let x=347+h/2,neck=ease((x-407)/51)*ease((267-y)/38),spine=ease((x-382)/65)
let dx=neck*((x-450)*(cs-1)-(y-237)*sn),dy=hips+(chest-hips)*spine+neck*((x-450)*sn+(y-237)*(cs-1))
if(y>270){
let boundary=y<293?395-(y-275)*.56:385+(y-293)*.09
let i=x<boundary?0:x<414?1:x<440?2:3
let {reach,lift}=legs[i]
if(x<370&&y<295&&x<378-(y-270)*.44){dx+=Math.sin(a+.5)*(y-270)*.19}
else{
dx+=reach*taper+(i<2?1:-1)*knee*lift*.59
dy=dy*(1-taper)-lift*taper}}
let u=Math.round(65+h+dx*2),v=Math.round(35+j+dy*2)
if(u<0||v<0||u>=459||v>=409)continue
let dest=(v*460+u)*4
for(let k=0;k<4;k++){
let target=dest+(k&1)*4+(k>>1)*1840
if(k&&p[target+3]>hidePixels[pos+3])continue
p[target]=hidePixels[pos];p[target+1]=hidePixels[pos+1];p[target+2]=hidePixels[pos+2];p[target+3]=hidePixels[pos+3]}}}
ctx.putImageData(im,0,0);deerFrames.set(key,out)}
c.save();c.filter='brightness(1.42) contrast(1.08)'
c.drawImage(deerFrames.get(key),-41.4,-36.9,82.8,73.8);c.restore()}
const lids=[]
function lidFrame(n){
if(lids[n])return lids[n]
let el=document.createElement('canvas');el.width=425;el.height=510
let g=el.getContext('2d');g.drawImage(cast,30,513,425,510,0,0,425,510)
let img=g.getImageData(0,0,425,510),src=img.data.slice(),p=n/18
for(let j=-48;j<=48;j++)for(let i=-18;i<=18;i++){
let idx=((92+j)*425+236+i)*4,v=i/18,arc=4-8*v*v,h=46*(1-Math.abs(v)**1.55)
if(Math.abs(j)>h+4)continue
let gap=h*(1-p),offset=j-arc*p
if(Math.abs(offset)<gap)continue
let sample=idx+4*((i<0?-1:1)*(19+Math.abs(i)%6)-i)
let edge=Math.abs(offset)-gap,light=edge<1.3?-20:edge<3&&offset>0?42:0
for(let k=0;k<3;k++)img.data[idx+k]=src[sample+k]+light
}
g.putImageData(img,0,0);return lids[n]=el}

function spirit(i){
const q=t-start,fast=state==='dark'||state==='hunt'&&(q<10.5||q>36.4),pi=Math.PI
const cycle=state==='hunt'?2.55*Math.min(10.5,q)+.44*Math.max(0,q-10.5)+2.52*Math.max(0,q-36.4):t*1.95
let beat=cycle*2*pi,breathing=Math.sin(t*3.4+i),power=fast?1:.24
c.save();c.lineCap='round';c.lineJoin='round'
function strand(ax,ay,bx,by,r,end,lit=true){
let a=Math.atan2(by-ay,bx-ax),d=Math.hypot(by-ay,bx-ax)
c.save();c.translate(ax,ay);c.rotate(a)
path('M0 '+(-r)+' L'+d+' '+(-end)+' L'+d+' '+end+' L0 '+r+'Z',lit?'#191919':'#101010')
disc(0,0,r,r,lit?'#212121':'#121212')
pen('M0 '+(-r)+'L'+d+' '+(-end),lit?'#969696':'#555',.56)
pen('M0 '+(r*.52)+'L'+d+' 0','#000',.78);c.restore()}
function eye(x,y,r){
c.save();c.translate(x,y);let b=Math.min(1,Math.abs(Math.sin(t*1.21+i))*19);c.scale(r,r*b)
disc(0,0,2.85,3.2,'#eee');disc(.7*Math.sin(t*1.7),0,1.45,1.9,'#050505');disc(.6,-.7,.44,.44,'white');c.restore()}
function step(offset){
let f=(cycle+offset)%1,l=fast?.38:.68,v=Math.max(0,(f-l)/(1-l))
return [f<l?1-2*f/l:2*ease(v)-1,Math.sin(v*pi)]}
if(i===0){
let wind=fast?1:.48
c.translate(0,2*Math.sin(t*3.2))
for(let j=0;j<85;j++){let u=Math.sin(j*71)*15,h=26+Math.cos(j*47)*10,lag=Math.sin(t*5+j*.16)*6
pen('M0 -29 Q'+u+' -20 '+u+' -6 Q'+(u+lag)+' 14 '+(u*.6-19*wind+lag)+' '+h,j%5?'#141414':'#626262',.46)}
if(cast.naturalWidth){
let lid=0
if(state==='battle'){
let f=fight,p=ease((t-(f.action??-1)-.08)/.32)
lid=(f.before?1-p:0)+(f.closed?p:0)}
c.drawImage(lid?lidFrame(Math.round(lid*18)):cast,lid?0:30,lid?0:513,425,510,-28,-35,57,70)}
for(let j=0;j<28;j++){
let u=Math.cos(12*j)*11,v=Math.sin(t*4+j*.71)
pen('M'+u+' 0 Q'+(u+6*v)+' 13 '+(u-10*wind)+' 23 T'+(u-19*wind+6*v)+' '+(27+9*Math.cos(j*13)),j%3?'#1d1d1d':'#777',.42)}
}else if(i===1){
let body=power*1.7*Math.sin(beat*2)+breathing
for(let k=0;k<4;k++)for(let side of [-1,1]){
let [dx,up]=step(k*.56+(side>0?.49:0)),ax=side*(6-k*.5),ay=body-9+k*3
let fx=side*(30-k*5)+dx*6*power,fy=12+k*3-up*9*power
let kx=side*(20-k*3)+dx*3*power,ky=ay-13+3*k-up*4*power
let joint=fx-side*3,mid=ky+(fy-ky)*.53
strand(ax,ay,kx,ky,2.5,1.35,k>0);strand(kx,ky,joint,mid,1.7,1.1);strand(joint,mid,fx,fy,1.1,.14)}
c.translate(0,body);c.rotate(.065*Math.sin(beat))
disc(-2,-6,11,12+breathing*.6,'#171717')
if(cast.naturalWidth)c.drawImage(cast,662,579,202,300,-11,-19,22,32)
eye(.35,-3.6,1)
}else{
paintedDeer(cycle,fast)}
c.restore()}
function crossing(){
let f=(t-glance)/2.08
if(glimpse<0||f<0||f>=1)return
let i=glimpse,reverse=i!==1,progress=.12*f+.88*ease(f)
let x=reverse?345-390*progress:-26+365*progress
let depth=Math.sin(Math.PI*f),size=.51+.34*depth
c.save();c.translate(x,58+depth*30+Math.sin(f*8)*6);c.scale(reverse?-size:size,size)
c.globalAlpha=Math.min(1,depth*3);spirit(i);c.restore()}
function alarm(q){
forest(distance,1)
let reveal=ease(q/.82),back=ease((q-1.55)/.45)+ease((q-2.2)/.47)
c.save();c.translate(85+39*reveal,88+43*reveal+Math.sin(t*3)*2);c.globalAlpha=reveal;spirit(0);c.restore()
dir=q<.92?2:q<3.03?1:2;walk=(q>1.55&&q<2.67)||q>=3.03
let panic=q>=.92&&q<1.53
doll(158+back*15+(panic?Math.sin(q*46)*1.6:0),158-(panic?Math.sin((q-.92)*5)*4:0))
if(q>=3.22)scene('hunt','검은 숲')}
function forest(d,alpha,peek=false){
let scroll=Math.floor(d)
R(0,0,320,224,'#000')
for(let layer=0;layer<3;layer++){
if(layer===1&&peek)crossing()
let pitch=[24,43,52][layer],offset=scroll*[.64,.89,1.19][layer]
for(let i=-1;i<320/pitch+2;i++){
let j=i+Math.floor(offset/pitch);seed=1+Math.floor(Math.abs(Math.sin(53*j+7))*50000)
let u=i*pitch-offset%pitch+rand(23),v=[71,101,233][layer]+rand(16)
c.save();c.translate(Math.round(u),v);if(layer===2)c.scale(1,.61);let side=rand(2)?1:-1
function limb(x,y,a,n,r,order){
for(let k=0;k<n;k++){
x+=Math.sin(a);y-=Math.cos(a);a+=(rand(13)-6)*.009
let w=Math.max(1,Math.round(r*(1-k/n*.78)))
R(x-w,y,w*2,2,'#131313');R(x-w,y,1,1,layer===1?'#858585':layer===2?'#666':'#444')
if(w>1)R(x+w-2,y,1,1,'#414141')
if(w>2)R(x-w+2,y,1,2,rand(3)?'#272727':'#555')
if(order&&k===Math.floor(n*.44)){limb(x,y,a-.77,Math.floor(n*.66),w*.55,order-1);limb(x,y,a+.82,Math.floor(n*.6),w*.69,order-1)}
}}
limb(0,0,.12*side,layer?86:60,layer?6:3,2)
for(let k=0;k<14;k++){let z=rand(31)-15;R(z,2-Math.floor((15-Math.abs(z))*.25),4,1,'#444')}
c.restore()}}
}
let lampsOut=-1
function bulb(powerX){
let index=Math.round((powerX+distance-91)/139)
if(index>6)return 0
if(index===6&&lampsOut>=0){
let a=t-lampsOut
return a<.27?1:a<.55?.09:a<.8?.75:a<1.12?.04:a<1.3?.41:0}
let phase=(t+index*.83)%4.8
return phase<.14?.16:phase>.29&&phase<.49?.38:.94+.05*Math.sin(t*8+index)
}
function firstForest(age,step,dt){
let q=age-2.36
if(q<0){repaint=null;return}
let light=ease(q/1.05)
distance=Math.max(767,distance+step*dt*52*(running()?1.8:1))
let ahead=(distance-767)/93.6
if(glimpse<2&&(q>=5.15+2.45*(glimpse+1)||ahead>=.85+1.3*(glimpse+1))&&(glimpse<0||t-glance>=2.1)){glimpse++;glance=t}
forest(distance,1,true)
walk=!!step
let looking=!step&&q<4.7&&glimpse<0
if(looking)dir=q<1.4?2:q<2.2?3:q<3.12?1:q<3.65?0:q<4.42?3:2
else if(step)dir=step<0?1:2
c.save();c.translate(158,158);if(looking)c.rotate(.105*Math.sin(Math.PI*ease((q-1.35)/.9))-.09*Math.sin(Math.PI*ease((q-3.42)/1.05)));doll(0,0);c.restore()
if(looking&&q>1.7&&q<4.25)caption('……?',159,114,9)
R(0,0,320,224,'rgba(0,0,0,'+(1-light)+')')
L.textContent='검은 숲　→'
if(distance>880+extraCellar&&glimpse===2&&t-glance>2.08)scene('alarm','검은 숲')
}
function cellar(dt){
let age=lampsOut<0?-1:t-lampsOut
let step=Number(!!(keys.d||keys.arrowright||keys.w||keys.arrowup))-Number(!!(keys.a||keys.arrowleft||keys.s||keys.arrowdown))
if(age>=1.9){firstForest(age,step,dt);return}
if(age<0){distance=Math.max(0,Math.min(767,distance+step*dt*52*(running()?1.8:1)));if(distance>=767){lampsOut=t}}else step=0
R(0,0,320,224,'#191919')
for(let i=0;i<13;i++)for(let j=0;j<8;j++)R(j*52-distance%52-(i%2)*26,i*10,51,9,rand(2)?'#353535':'#414141')
for(let h of [17,27]){R(0,h,320,7,'#111');R(0,h+1,320,1,'#999')}
for(let j=0;j<5;j++){let u=j*139-distance%139;R(u,10,10,123,'#161616');R(u+2,10,2,123,'#777')
for(let k=0;k<3;k++){R(u+16,116-k*27,57,6,'#151515');R(u+17,93-k*27,26,22,'#575757');R(u+29,93-k*27,4,22,'#888')}
}
for(let j=0;j<7;j++)R(0,131+j*15,320,1,'#444')

for(let j=0;j<6;j++){
let u=Math.floor(j*139-distance%139);seed=512+j+Math.floor(distance/139)
for(let k=0;k<3;k++){let y=116-k*27
R(u+17,y,55,1,'#888');R(u+19,y-20,21,1,'#999');R(u+20,y-9,9,5,'#aaa')
for(let i=0;i<5;i++){let xx=u+47+i*4,h=8+rand(12)
R(xx,y-h,3,h,'#191919');R(xx+1,y-h,1,h-1,'#616161');R(xx,y-h+4,3,2,'#999')}
R(u+70,y-21,2,26,'#888')}
for(let y of [17,27]){R(u+6,y,10,7,'#333');R(u+6,y+1,10,1,'#aaa');R(u+81,y-1,4,9,'#101010')}
c.save();c.globalAlpha=bulb(u+91);for(let i=0;i<300;i++){let xx=u+rand(139),yy=rand(224);R(xx,yy,rand(5),1,rand(2)?'#ffffff17':'#0003')}
for(let i=0;i<36;i++)R(u+76+rand(30),139+rand(35),rand(7),1,'#ffffff29');c.restore()}
for(let [place,n] of [[343,0],[482,1],[621,2]]){
let u=place-Math.floor(distance)
if(u< -80||u>320)continue
R(u-6,40,78,91,'#242424')
if(n===0){for(let i=0;i<3;i++){let v=u+i*22;R(v,44,21,86,'#101010');R(v+2,46,17,82,'#454545');for(let j=0;j<4;j++)R(v+5,53+j*3,10,1,'#111');R(v+14,83,2,7,'#aaa')}}
if(n===1){R(u,44,65,87,'#060606');for(let j=0;j<9;j++){R(u+2+j*7,45,3,86,'#333');R(u+2+j*7,45,1,86,'#777')}R(u,76,65,4,'#444')}
if(n===2){for(let i=0;i<3;i++){let v=u+i*21;R(v,38,12,92,'#111');R(v+3,38,6,92,'#555');R(v+4,38,1,92,'#bbb');for(let j of [51,113])R(v-2,j,16,5,'#777');oval(v+5,72+i*11,9,9,'#999');oval(v+5,72+i*11,7,7,'#151515');R(v+4,65+i*11,3,15,'#999')}}
}
for(let i=0;i<=6;i++){
let u=91+139*i-Math.floor(distance)
if(u< -48||u>368)continue
R(u-1,0,2,46,'#111');R(u-3,42,7,5,'#151515');R(u-2,43,4,1,'#777')
disc(u,49,3,5,'#444')
c.save();c.globalAlpha=bulb(u)
path('M'+u+' 49l47 102h-94Z','#ffffff12')
let glow=c.createRadialGradient(u,49,0,u,49,47)
glow.addColorStop(0,'#ffffffdd');glow.addColorStop(.18,'#ffffff38');glow.addColorStop(1,'#ffffff00')
c.fillStyle=glow;c.fillRect(u-47,2,94,94)
disc(u,49,3,4,'#fff');c.restore()}
walk=!!step;dir=step<0?1:2
let px=100+Math.min(58,distance/4)
doll(px,158)
let dim=age<0?.26*(1-bulb(158)):Math.max(.76*(1-bulb(158)),ease((age-1.3)/.6))
R(0,0,320,224,'rgba(0,0,0,'+dim+')')
L.textContent=age<0?'지하실　→':'지하실'}
function basement(q,dt){
let scroll=distance+112*Math.min(q,10)+4.3*Math.min(q,10)**2+38*ease((q-10)/.55)
c.save()
let rush=(1-ease((q-9.5)/.8))*ease(q/2)
let zoom=1+rush*(.09+.025*Math.sin(q*4))+.23*ease((q-11)/5)-.23*ease((q-16)/1.5)
c.translate(165,145);c.scale(zoom,zoom);c.translate(-165,-145)
forest(scroll,1)
let fall=ease((q-10)/.48),run=1-fall,bob=Math.abs(Math.sin(q*(10+.26*Math.min(q,10)))),u=158+run*(30*Math.exp(-q)+22*Math.sin(q*.91))+fall*12
dir=0;walk=q<10
function beast(i){
let close=ease((q-10.2-i*.3)/5),flee=Math.max(0,q-36.4-i*.23)
let x=[73,34,-10][i]-180*(1-ease(q/2.6))+run*22*Math.sin(q*1.8+i)+close*[31,31,116][i]-260*flee*flee
let burst=Math.exp(-(((q-[8.85,4.3,6.9][i])/.78)**2))
let advance=burst*(1-ease((q-9.45)/.55))
x+=(u-[24,32,40][i]-x)*advance
let y=[85,143,177][i]+(i===0?Math.sin(q*3+i)*5:0)-20*Math.sin(Math.min(flee,1)*Math.PI)
y+=(153-y)*advance
c.save();c.translate(i===0?124+(x-124)*ease(q/2.6):x,i===0?131+(y-144)*ease(q/2.6):y-13);c.scale(1+advance*.15,1+advance*.15);if(flee>.25)c.scale(-1,1)
spirit(i);c.restore()}
beast(0);beast(1);beast(2)
if(q>=15.6){
let h=ease((q-15.6)/1.1),lift=ease((q-16.5)/.7)-ease((q-26.7)/.8)
c.save();let cross=ease((q-16.15)/1.12);c.globalAlpha=ease((q-15.6)/.55);c.translate(u+14-49*cross,145+13*h-7*Math.sin(cross*Math.PI));guide(0,0,false)
c.restore()}
c.save();c.translate(u,158-run*bob*4.2+fall*3);c.rotate(run*.17+fall*1.17-.95*ease((q-11)/1.3));dir=q>11?1:2;doll(0,0,false,q>10.6);c.restore()
L.textContent=q>10&&q<12?'발목이 꺾였다.':'검은 숲'
c.restore()
if(!done){
if(q>=39)say(["「태아야. 태아야. 일어나거라. 이제부터는 나를 따라오너라.」"],()=>scene('road','규환으로 가는 길'))
else if(q>=17&&q<36.4)show(["「사라지거라, 파편들아!」","「삿된 짐승의 무리들이 아가리를 벌려 제 주인을 물려고 드니, 그 보좌가 어찌 이를 지켜만 보겠느냐.」","「주인의 앞에 서지 말라. 너희들의 주인의 앞에 서지 말라. 그의 길을 누가 감히 막느냐.」","「너희는 곧 너희를 낳은 골짜기로 돌아가라. 너희는 곧장 돌아가리라, 부정된 부정한 기억들아!」"][q<19.8?0:q<25.7?1:q<31?2:3],'box oath')
else show()}}
function ease(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
const nike=new Image();nike.src='./assets/images/nike.jpg'
const face=new Image();face.src='./assets/images/face.png'
function glass(v){
c.save()
if(v===2){c.translate(-39,-23);c.rotate(1.45)}
let w=[29,18,21,33][v],top=[56,93,76,40][v]
for(let i=-w;i<=w;i++){
let f=(i+w)/(2*w),h=top+[26,9,19,4,29,11,33][Math.floor(f*6)]*(1-(f*6%1))+[9,19,4,29,11,33,6][Math.floor(f*6)]*(f*6%1)
if(v===1||v===2)h=Math.min(h,Math.abs(i)<8?140:top-14-Math.abs(i)*.83)
let tone=Math.abs(i)>w-2?'#aaa':i===-w+5||i===w-8?'#ccc':i<0?'#535353':'#292929'
R(i,-h,1,Math.ceil(h),tone);R(i,-h,1,2,'#eee')}
R(-w+1,-5,w*2-1,2,'#888')
if(v!==3){R(2-w,-top*.63,w*2-3,top*.36,'#aaa');oval(0,-top*.46,8,8,'#444');R(-w+3,-top*.32,w*2-6,1,'#555')}
for(let j=0;j<14;j++)R(-4+Math.sin(j*.4)*3,-top+j*2,1,3,'#ddd')
c.restore()
for(let k=0;k<5;k++){let u=rand(106)-53,h=rand(13)+4;for(let j=0;j<h;j++)R(u+j*.4,-h+j,1+Math.floor(j*.38),1,j%4?'#666':'#aaa')}
if(v===0||v===3){c.save();c.translate(w+12,0);c.rotate(.94);R(-7,-45,14,44,'#555');R(-9,-45,18,4,'#bbb');R(-5,-40,2,34,'#ddd');c.restore()}}
function monument(x,n,m=1,y=150,variant=0){
c.save();c.translate(x,y);c.scale(m,m)
let stone='#b2a79b',shade='#716370',light='#e4dac4';if(n===0)stone='#626262',shade='#282828',light='#939393'
if(n===0){
for(let i=0;i<132;i++){
let u=18-45*Math.sin(i*.016),w=24+6*Math.sin(Math.PI*Math.min(1,i/18))+Math.min(0,i-4)
R(u-w,i-132,w*2,1,stone);R(u-w+2,i-132,13,1,light);R(u+w-7,i-132,7,1,shade)
if(i%19===0)R(u-w,i-132,w*2,1,'#4c394859')
if(i%24<14)R(u+4,i-132,3,1,P)}
}else if(n===1){glass(variant)
}else if(n===4){if(face.naturalWidth){let w=145*face.naturalWidth/face.naturalHeight;c.drawImage(face,-w/2,-145,w,145)}
}else if(n===2){
if(nike.naturalWidth){c.globalCompositeOperation='screen';c.imageSmoothingQuality="high";c.globalAlpha*=.93;c.drawImage(nike,-54,-144,108,144)}
}else{
for(let j of [-1,1])for(let i=0;i<93;i++)R(j*i*.68,-72-i,9,2,B)
for(let i=0;i<158;i++){let u=Math.sin(i*.036)*5,w=10+i*.055;R(u-w,i-158,w*2,1,B);R(u-w,i-158,2,1,shade);if(i%7<2)R(u+(i%3? -w:0),i-158,rand(15)+2,1,light)}
for(let j=0;j<5;j++){let v=-18-j*29,u=Math.sin((158+v)*.036)*5,h=Math.ceil(5*Math.min(1,Math.abs(Math.sin(t*1.3+j))*6))
oval(u,v,9,h,W);oval(u+Math.max(-5,Math.min(5,(126-x)/14)),v,3,h,B)}
}c.restore()}
function crossingDoor(u,v,p){
c.save();c.translate(u,v)
R(-28,0,56,3,'#151515');R(-20,-71,40,72,'#888');R(-19,-70,38,70,'#191919')
R(-16,-67,32,67,'#000');R(-21,-73,42,3,'#ddd');R(-17,-68,34,1,'#ccc')
for(let i=0;i<3;i++)R(-18+i*17,0,9,1,'#ddd')
c.save();c.translate(16,-67);c.transform(1-p*.89,-p*.22,0,1,0,0)
R(-32,0,32,67,'#606060')
for(let i of [4,34]){R(-29,i,26,27,'#333');R(-28,i+1,24,25,'#888');R(-27,i+2,23,24,'#515151')}
for(let i=0;i<35;i++)R(-31+(i*13)%30,(i*23)%55,1,3+i%9,'#ffffff13')
R(-32,0,1,67,'#ddd');disc(-27,32,2,2,'#eee');c.restore()
R(-16,0,32,1,'#aaa');c.restore()}
function threshold(q){
let asking=state==='question',opening=state==='unseal',travel=state==='approach'
let elapsed=travel?Math.min(7,q):7
let slide=elapsed<6?elapsed:6+(elapsed-6)*(1-(elapsed-6)*.5)
let doorX=542-Math.floor(slide*50),reach=opening?ease(q/.64):0,turn=opening?ease((q-.65)/1.55):0
road(10.4+slide*50/62,true,true)
crossingDoor(doorX,137,turn)
let gx=184+reach*11+turn*47
walk=travel&&q<6.91||opening&&(q<.64||q>.7&&q<2.2)
guide(gx,132,false)
if(opening&&q<2.45){
let hand=gx+14+reach*3+turn*14
pen('M'+gx+' 110 L'+hand+' '+(104+turn*6),'#252525',5)
disc(hand,104+turn*6,2,2,'#ddd')}
let go=opening?ease((q-2.6)/2):0
walk=travel&&q<6.91||go>0&&go<1
dir=go>.92?3:2;doll(139+go*78,135)
if(travel&&q>=7){
scene('question','문 앞')
say(["인도자　「정말 들어가겠느냐?」","인도자　「애써 잊은 기억들을...」","인도자　「...」","인도자　「...하아.」"],()=>scene('unseal','문 앞'))}
if(opening){
let fade=ease((q-4.35)/.85)
R(0,0,320,224,'rgba(0,0,0,'+fade+')')
if(q>=5.4){scene('hall','규환지옥　0 / 6');x=160;y=187;dir=3}}
}
function road(q,reunited=false,empty=false){
let elapsed=q;if(!reunited)q=q*22/63;let scroll=Math.floor(q*62)
R(0,0,320,224,'#000')
let objects=[
[70,3,.74,143],[195,1,.6,137,0],[362,2,.97,152],[502,0,.62,112],
[707,4,1.04,151],[857,3,.58,134],[1050,1,.91,144,1],[1160,0,1.08,154],
[1344,2,.59,131],[1510,4,.72,139],[562,1,.53,208,2],[1193,1,.74,203,3]]
function row(front){for(let [u,n,m,y,v] of objects){
if((y>180)!==front)continue
let pos=u-scroll*(front?1.22:y<125?.76:1)
if(pos<-110||pos>430)continue
c.save();seed=458+u
if(front)c.globalAlpha=.28+.72*ease((Math.abs(pos-143)-26)/51)
monument(pos,n,m,y,v);c.restore()}}
row(false)
if(!empty){walk=!reunited;dir=2;doll(reunited?139:124,reunited?135:175);guide(reunited?184:157,reunited?132:175,false)}
row(true);
if(q<.8||q>21)R(0,0,320,224,'rgba(0,0,0,'+Math.max(0,1-q/.8,q-21)+')')
if(!reunited){
let line=elapsed<1?'':["「이 나락에서는 잊힌 것들이 뿌리내린다. 네가 흘리고 간 기억의 파편들이.」","「저 길가에 선 것들도 한때는 작은 기억의 파편이었지.」","「그래. 작았다. 깊게 뿌리박혔다 한들, 작은 기억 하나로 네 이드가 뒤바뀔리는 없었어.」","「하지만 언젠가부터 그 뿌리가 거대한 양분을 먹고 자라기 시작하더니...」","「결국 제 왕국을 세우고 말았다. 얽히고설킨, 너의 이드 속에 왕국을.」","「너는 분명 잃어버린 기억을 되찾기 위해 이 험한 땅으로 내려왔다.」","「잃어버린 기억은 곧 양분. 네가 찾는 거대한 양분은 나락의 맨 끝에 있어.」","「그 길을 따르는 것은 험난할진데... 그럼에도 아직 그 아래로 가고싶은거냐?」","「...」","「그렇다면 내 손이 닿는 곳까지만 오너라.」","「이곳은 네 땅이지만, 너를 반기지는 않으니.」"][[7.21,12.11,19.26,25.35,31.32,37.06,43.38,49.82,52.62,56.7,61.02].findIndex(end=>elapsed<end)]
show(line||'',line?'journey':'')
if(q>=22)garden(true)}}
const clips={
  punch: './assets/audio/punch.wav',
  boss0: './assets/audio/boss0.wav',
  boss1: './assets/audio/boss1.wav',
  boss2: './assets/audio/boss2.wav',
  run: './assets/audio/run.wav',
  hit: './assets/audio/hit.wav',
  score: './assets/audio/score.wav',
  birds: './assets/audio/birds.wav',
  chase: './assets/audio/chase.wav',
  breath: './assets/audio/breath.wav',
  hum: './assets/audio/hum.wav'
}
let engine,master,muted=false,mixReady
const channels={}
let levels={all:100,score:75,hum:75}
for(let [id,name] of [['all','전체 음량'],['score','기본 배경음'],['hum','침묵 · 울림']]){
try{let v=localStorage.getItem('abyss.vol.'+id);if(v!==null&&Number.isFinite(+v))levels[id]=Math.min(100,Math.max(0,+v))}catch{}
let row=document.createElement('label')
row.innerHTML=name+'<input type="range" min="0" max="100" value="'+levels[id]+'"><output>'+levels[id]+'%</output>'
let input=row.querySelector('input')
input.oninput=()=>{levels[id]=+input.value;row.querySelector('output').value=input.value+'%'
try{localStorage.setItem('abyss.vol.'+id,input.value)}catch{}
if(master&&id==='all')master.gain.setTargetAtTime(muted?0:levels.all/100,engine.currentTime,.025)}
input.onpointerup=()=>input.blur()
$('#mixPanel').append(row)}
$('#levels').onclick=()=>{let panel=$('#mixPanel');panel.hidden=!panel.hidden;$('#levels').setAttribute('aria-expanded',String(!panel.hidden))}
function enableAudio(){
if(!engine){
engine=new AudioContext()
master=engine.createGain();master.gain.value=muted?0:levels.all/100;master.connect(engine.destination)
mixReady=Promise.all(Object.entries(clips).map(async ([name,src])=>{
const response=await fetch(src)
if(!response.ok)throw new Error(src+' HTTP '+response.status)
const buffer=await engine.decodeAudioData(await response.arrayBuffer())
const volume=engine.createGain();volume.gain.value=0;volume.connect(master)
channels[name]={buffer,volume,node:null,target:0}
}).map(task=>task.catch(error=>console.error("오디오 로딩 실패",error))))
}
if(engine.state==='suspended')engine.resume().catch(()=>{})
}
function track(name,level,fade,offset=0){
const ch=channels[name];if(!ch)return
let now=engine.currentTime,g=ch.volume.gain
if(level>0&&!ch.node){
if(offset>ch.buffer.duration)return
let n=engine.createBufferSource()
n.buffer=ch.buffer;n.loop=name.startsWith('boss')||['score','birds','hum'].includes(name)
if(name==='chase'){n.loop=true;n.loopStart=.4;n.loopEnd=6.35}
n.connect(ch.volume);n.start(0,offset);ch.node=n
}
if(level!==ch.target){
g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(level,now+fade)
ch.target=level;ch.stopAt=level===0?now+fade:Infinity
}
if(ch.node&&!level&&now>=ch.stopAt){ch.node.stop();ch.node.disconnect();ch.node=null}
}
function mix(q){
if(!engine)return
const hunting=state==='hunt',rest=state==='still',home=state==='home',stairs=state==='stairs'
const hint=state==='dark'&&glimpse>=0,alarm=state==='alarm',arrival=15.6
let bg=state==='intro'||state==='title'||rest||state==='end'||alarm||hunting&&q<arrival+.36?0:home?.245:stairs?.21:hunting?.18:hint?.19:.33
let duel=state==='battle'&&!fight.result
for(let i=0;i<3;i++)track('boss'+i,duel&&branch===i?.46:0,duel?.52:.85)
track('score',duel?0:bg*1.4*levels.score/75,duel?.55:rest?.12:alarm?.5:hunting?.78:1.4)
track('birds',home?13:0,home?1.6:1.1)
track('chase',hint?[.063,.091,.124][glimpse]:alarm?.39:0,alarm?.4:hint?1.1:.22)
track('run',hunting&&q<arrival?(q<9.9?.252:q<13.1?.335:.39):0,q>=arrival?.028:q<1?.15:1.15,Math.max(0,q))
track('hit',hunting&&q>=arrival&&q<arrival+.43?.62:0,.015)
track('breath',stairs&&q>2.45&&q<21.35?8:0,.55,Math.max(0,q-2.45))
track('hum',rest?.45*levels.hum/75:0,.18)
}
$('#mute').onclick=()=>{
muted=!muted;enableAudio();master.gain.setTargetAtTime(muted?0:levels.all/100,engine.currentTime,.015)
$('#mute').textContent=muted?'소리 끔':'소리 켬'}
function leaveStill(){scene('hall','규환지옥　6 / 6')}
function show(s='',cl=''){a.className=cl;a.textContent=s}
function scene(s,name){state=s;start=t;show();L.textContent=name;keys={}}
function say(lines,next){queue=lines.slice();done=next;page()}
function page(){if(queue.length)show(queue.shift(),'box');else{focusId=-1;show();let f=done;done=null;f()}}
let repaint=null
function doll(X,Y,g=false,sit=false){
if(g)return guide(X,Y,sit)
let sprint=running()||(state==='hunt'&&t-start<10),facing=dir,phase=walk&&!sit?[0,1,0,-1][Math.floor(t*(sprint?13:6))%4]:0,side=facing===1||facing===2,back=facing===3,M=c.getTransform()
function kid(){
c.save();c.setTransform(M);if(state==='road')c.globalAlpha=Math.max(0,Math.min(1,(t-start)/.8,63-(t-start)));c.translate(Math.round(X),Math.round(Y));if(facing===1)c.scale(-1,1)
let black='#180f21',hair='#352033',glint='#754258',skin='#ffcfaa',wine='#ad3443'
for(let j of [-1,1]){
let u=side?phase*j*(sprint?4:2)-2:j*3-2,v=phase*j>0&&!side?2:0
R(u,-8-v,4,8,black);R(u+1,-6-v,2,4,skin);R(u,-2-v,side?5:4,1,wine)}
c.translate(0,sit?5:phase?(sprint?1:.35):0)
R(-6,-16,12,11,black);R(-5,-15,10,8,wine);R(-4,-14,8,8,'#e8c496');R(-5,-8,10,2,'#844150')
R(-3,-14,6,2,'#fcdeba');R(-2,-12,4,2,wine);R(0,-10,1,3,'#cd7853')
for(let j of [-1,1]){let u=side?-2+j*phase*3:j*6-2
R(u,-14,4,7,black);R(u+1,-13,2,4,'#ecba92');R(u+1,-9,2,1,skin)}
let rows=['     1111111    ','   11222222211  ','  1222333222221 ',' 122332222223221',' 123222222222221','1222322223222231','1222222222222221','1222122212221221','1221422141214421','1221441444144421','1221454444445421','1221444444444421','1221466444446621','1222144444444121','1222211111111221','12221       1221','12221       1221','1221         121','121          121','11            11']
let colors=[null,black,hair,glint,skin,black,'#d47e74']
rows.forEach((r,j)=>[...r].forEach((n,i)=>{
if(j>=8&&side&&i>13)return
if(j>=7&&back&&i>1&&i<15)n=j<13?(i%4===0?'1':'2'):j===13&&i%3?'2':' '
if(side&&j>6&&i<=8)n=i%4===1?'1':'2'
if(side&&j>=8&&j<13&&i>=12)n=j===10&&i===12?'5':'4'
if(n!==' ')R(i-8,j-29,1,1,colors[n])}))
if(side){R(6,-19,1,3,skin);R(4,-19,1,2,black)}
if(!back&&!side){R(-3,-19,1,2,black);R(4,-19,1,2,black)}
c.restore()}
if(['home','title','enter'].includes(state))kid();else repaint=kid}
function door(X,Y,open=false){
R(X-18,Y-49,36,50,B);R(X-16,Y-47,32,46,P);R(X-14,Y-45,28,45,open?'#000':'#281c26')
if(!open){for(let j of [0,18])R(X-10,Y-40+j,20,15,D);R(X+9,Y-22,3,3,W)}
else for(let i=0;i<5;i++)R(X-14+i*2,Y-i*3,28-i*4,1,'#1a121c')}
function floor(){
R(0,0,320,224,'#423337')
for(let i=0;i<40;i++){R(i*8,0,1,90,P);R(i*8,0,2,rand(84),'#352832')}
R(0,80,320,144,'#30212a')
for(let i=80;i<224;i+=9){R(0,i,320,1,'#19151e');for(let j=rand(60);j<320;j+=60)R(j,i,1,9,D)}
for(let i=0;i<1900;i++)R(rand(320),rand(224),rand(6)+1,1,rand(2)?'#10091844':'#b18b6720')
R(0,75,320,6,B)}
function memory(){
floor()
for(let j=0;j<3;j++){let u=52+j*89;R(u,5,38,61,B);R(u+3,8,32,55,'#756659');R(u+18,6,2,58,D);R(u,32,38,3,D);path('M'+u+' 64l38 0 40 125 -75 0Z','#ffffff10')}
disc(160,135,48,7,'#0006')
R(0,0,320,224,'#10091899')
let u=160
if(idx===0||idx===4){R(114,100,92,13,P);R(120,113,6,26,B);R(193,113,6,26,B);R(148,96,24,6,W);R(159,96,1,6,P)}
if(idx===1){R(145,109,30,13,P);R(142,103,36,5,B);R(151,111,17,6,W);for(let j=0;j<64;j++)R(142-j,106+Math.sin(j)*2,2,2,B)}
if(idx===2){R(146,84,28,35,P);R(143,114,34,6,'#745045');for(let j of [146,170])R(j,120,4,17,P)}
if(idx===3){R(144,37,32,32,B);R(147,40,26,26,W);R(159,43,2,12,B);R(160,53,8,2,B)}
if(idx===5){R(139,52,42,78,P);R(143,56,34,70,'#53505a');doll(160,119,true)}
doll(160,156)}
// 정원
const paths=['눈을 감지 않는 방','실전화','갈라진 껍질'],foes=['첫 짐승 · 시선','둘째 짐승 · 실타래','셋째 짐승 · 팔리스'],cleared=new Set()
const lanes=[56,160,264],wires=[2,0,1],mirrors=[4,5,6],targets=[1,2,3]
const openTime=1.95,blinkCycle=openTime+1.43
let mirrorReady=0,spottedUntil=0,exposed=0,lastMirror=-1,roundNo=0,lineStart=0
const layouts=[[2,0,1],[1,2,0],[2,1,0]]
function rewindLine(){misses++;connected=0;roundNo=Math.max(0,roundNo-1);keys={};say(['뚝. 선이 끊겼다.'],()=>{lineStart=t;keys={}})}
let branch=-1,misses=0,locked=0,connected=0,hits=0,struck=-10,blinkStart=0
function caption(txt,u,v,size=9,color='#ddd'){
c.save();c.font='bold '+size+'px monospace';c.fillStyle=color;c.textAlign='center';c.fillText(txt,u,v);c.restore()}
function threads(){
R(0,0,320,224,'#030303')
for(let j=0;j<170;j++){let u=rand(320),v=(rand(224)+t*(1+j%4))%224;R(u,v,1,1,j%3?'#333':'#777')}}
function ring(u,v,w,h,ink){c.beginPath();c.ellipse(u,v,w,h,0,0,Math.PI*2);c.strokeStyle=ink;c.lineWidth=.7;c.stroke()}
function watching(u,v,r,open){
let h=Math.max(.5,r*.55*open)
disc(u,v,r,h,'#ccc')
if(h>1){disc(u+Math.max(-r*.5,Math.min(r*.5,(x-u)/16)),v,r*.31,h,'#111')}
ring(u,v,r+2,h+1,'#777')}
function garden(first=false){
scene('garden','정원');x=first?480:gates[branch];y=first?1008:147;dir=first?3:0;locked=0
if(first)say(["「이곳은 정원.」","「삿되고 삿된 기억들의 안식처다.」","「네가 바라는 곳까지 당도하고 싶다면, 먼저 이 곳을 지나야해.」","「다만 여기서부터는 네 두 발로 직접 걸어야 한다.」","「내 도움이 또다시 있다면, 그것들은 길을 내주지 않을거야.」","「그것이 내가, 우리가, 네가, 합의한 법칙이니까.」"],()=>{keys={}})}
function gardenMove(dt){
if(done||t<locked)return
let a1=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft)),b1=Number(!!(keys.s||keys.arrowdown))-Number(!!(keys.w||keys.arrowup))
if(!a1&&!b1)return
let ox=x,oy=y
let speed=dt*(running()?132:78)/Math.hypot(a1,b1)
walk=true;dir=a1<0?1:a1>0?2:b1<0?3:0
if(state==='garden'){
let nx=x+a1*speed,ny=y+b1*speed
if(inGarden(nx,y))x=nx
if(inGarden(x,ny))y=ny
return}
x=Math.min(298,Math.max(22,x+a1*speed));y=Math.min(188,Math.max(state==='garden'?89:state==='watch'?119:state==='line'?147:162,y+b1*speed))
if(state==='watch'&&eyePhase()<openTime){
exposed+=Math.hypot(x-ox,y-oy)
if(exposed>7){
if(lastMirror>=0&&mirrors[lastMirror]===targets[lastMirror])mirrors[lastMirror]=(mirrors[lastMirror]+7)%8
misses++;spottedUntil=locked=t+.55;keys={};x=160;y=184;blinkStart=t-openTime+.7;exposed=0
}}}
function selected(row){return lanes.findIndex(u=>Math.hypot(x-u,y-row)<34)}
const gates=[382,480,578],ponds=[[345,829,73,38],[618,627,82,46],[327,318,89,40],[778,402,73,47],[165,706,59,42]]
let park=null,barriers=[]
function inGarden(u,v){
return u>=60&&u<=900&&v>=126&&v<=1035&&!barriers.some(([l,b,w,h])=>u>l&&u<l+w&&v>b&&v<b+h)&&!ponds.some(([a,b,w,h])=>((u-a)/(w+3))**2+((v-b)/(h+3))**2<1)}
function bakePark(){
let canvas=document.createElement('canvas');canvas.width=960;canvas.height=1080
let ctx=canvas.getContext('2d'),n=583
const rand=k=>(n=n*16807%2147483647)%k
function dot(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)}
function line(x,y,X,Y,col,w=1){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
function ellipse(x,y,w,h,col){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill()}
function sprig(u,v,k){for(let i=-1;i<=1;i++)line(u,v,u+i*(2+rand(4)),v-2-rand(4),k)}
function pine(u,v,h){
let w=h*.19;dot(u-3,v-h,6,h,'#0b0b0b');dot(u-2,v-h,1,h,'#777')
for(let j=0;j<18;j++){let a=u+rand(6)-3;dot(a,v-rand(h),1,rand(17),'#333')}
for(let k=4;k>=0;k--){
let b=v-h+k*h*.11
for(let j=0;j<35;j++){let l=(rand(200)-100)*w*(.55+k*.12)/100
line(u,b+rand(12),u+l,b+Math.abs(l)*1.6+rand(9),['#070707','#141414','#080808','#292929','#555'][rand(5)],1+rand(2))}}}
function bare(u,v){
barriers.push([u-8,v-6,16,9])
ellipse(u,v,15,3,'#111')
function limb(a,b,r,l,h){
let z=a+Math.sin(r)*l,e=b-Math.cos(r)*l
line(a,b,z,e,'#090909',h+1);line(a-h*.35,b,z-h*.24,e,'#777',.7)
if(h>1){limb(z,e,r-.25-rand(40)/70,l*.68,h*.56);limb(z,e,r+.3+rand(33)/80,l*.71,h*.59)}}
limb(u,v,(rand(10)-5)/36,22+rand(10),7)
for(let i=0;i<10;i++)line(u,v-9,u+rand(20)-10,v+rand(4),'#121212',2)}
function hedge(x,y,w,h){
barriers.push([x-2,y-4,w+4,h+7])
dot(x,y-11,w,h+13,'#090909')
for(let i=0;i<w*h*.27;i++){
let u=x+rand(w),v=y+rand(h)-11
ellipse(u,v,rand(4)+2,3,'#131313');sprig(u,v,rand(5)?'#333':'#777')
if(!rand(10)){dot(u-1,v,3,1,'#aaa');dot(u,v-1,1,3,'#ddd')}}
for(let i=0;i<w;i+=3)sprig(x+i,y-8,rand(2)?'#bbb':'#676767')}
function rail(x,y,w){
for(let j=0;j<2;j++)line(x,y-4-j*6,x+w,y-4-j*6,'#090909',2)
for(let u=x;u<=x+w;u+=23){dot(u-2,y-15,5,16,'#111');dot(u-2,y-16,5,1,'#888')}}
function seat(x,y){
barriers.push([x-3,y-12,54,17])
for(let j of [4,40])dot(x+j,y-20,3,23,'#111')
for(let j of [19,14,8,5]){dot(x,y-j,48,4,'#111');dot(x,y-j,48,1,'#929292')}}
dot(0,0,960,1080,'#292929')
for(let i=0;i<9200;i++)sprig(rand(960),rand(1080),rand(3)?'#1a1a1a':'#3a3a3a')
for(let v of [202,474,747,961])for(let u=66;u<900;u+=4)dot(u,v-12+rand(4),4,25,'#383838')
for(let u of [225,480,713])for(let v=120;v<1040;v+=4)dot(u-17+rand(5),v,32,4,'#393939')
for(let j=0;j<170000;j++)dot(rand(960),rand(1080),1+rand(3),1,rand(2)?'#fff1':'#0002')
for(let v=155;v<1035;v+=13)ellipse(475+rand(10),v,2,1,'#888')
for(let v=180;v<1040;v+=22){pine(25+rand(23),v,85+rand(35));pine(915+rand(22),v,88+rand(43))}
for(let [u,v,w,h] of ponds){
ellipse(u,v,w+2,h+2,'#666');ellipse(u,v,w,h,'#080808')
for(let j=0;j<210;j++){let a=rand(628)/100,b=.7+rand(36)/100;dot(u+w*Math.cos(a)*b,v+h*Math.sin(a)*b,rand(6),1,rand(2)?'#111':'#555')}
for(let j=0;j<37;j++)sprig(u+rand(w)-w/2,v+h-3+rand(7),'#777')}
for(let v of [244,507,786]){
for(let u of [91,755]){hedge(u,v,116,22);hedge(u,v+(v===507?102:83),116,20);bare(u+56,v+64)}
}
for(let v of [240,536,780]){hedge(431,v,14,108);hedge(516,v,14,108)}
for(let v of [166,422,716,931])for(let u of [287,402,555,663])bare(u,v)
for(let [u,v] of [[255,392],[564,518],[360,900],[558,975],[789,669],[94,382]])seat(u,v)
for(let u of [66,526])rail(u,1044,368)
dot(0,0,960,124,'#141414')
for(let i=0;i<780;i++){let u=rand(960),v=10+Math.sin(u/39)*14+Math.sin(u/68)*11;line(u,v,u-36,100,'#444',1)}
for(let j=0;j<2;j++)for(let u=0;u<960;u+=10+rand(12))pine(u,102+j*20+rand(8),81+rand(38))
for(let u of [90,270,680,838])hedge(u,153,68,20)
return canvas}
function gardenDoor(){return gates.findIndex(u=>Math.abs(x-u)<33&&y<155)}
function hub(dt){
if(!park)park=bakePark()
gardenMove(dt)
let dx=Math.max(0,Math.min(640,Math.round(x-160))),dy=Math.max(0,Math.min(856,Math.round(y-123)))
c.save();c.translate(-dx,-dy);c.imageSmoothingEnabled=false;c.drawImage(park,0,0)
for(let [u,v,w,h] of ponds)for(let i=0;i<13;i++){
let d=1+Math.sin(t*1.8+i+u)
R(u+Math.cos(i*31)*w*.56+d*4,v+Math.sin(i*7)*h*.63,2+Math.floor(d*4),1,d>1.6?'#aaa':'#444')}
let active=gardenDoor()
for(let i=0;i<3;i++){
let u=gates[i],v=124,spent=cleared.has(i),col=spent?'#777':'#eee'
R(u-26,v-65,52,66,'#070707');R(u-24,v-63,48,63,col);R(u-22,v-61,44,60,'#030303')
R(u-20,v-59,40,1,'#777');R(u-20,v-59,1,55,'#555')
if(i===0)watching(u,92,15,spent?0:Math.min(1,Math.abs(Math.sin(t*.9))*9))
if(i===1){
const anchors=[[-21,-28],[0,-28],[21,-28],[21,-10],[21,9],[21,29],[0,29],[-21,29],[-21,9],[-21,-10]]
for(let j=0;j<anchors.length;j++){
const [a,b]=anchors[j],[d,e]=anchors[(j+1)%anchors.length]
pen('M'+u+' 93 l'+a+' '+b,col,.82)
for(let f of [.18,.37,.57,.77,.99]){
pen('M'+(u+a*f)+' '+(93+b*f)+' Q'+(u+(a+d)*f*.36)+' '+(93+(b+e)*f*.36)+' '+(u+d*f)+' '+(93+e*f),col,.69)}}}
if(i===2){for(let j=0;j<42;j++){
let a=u+8-16*Math.sin(j*.049),w=7+Math.floor(3*Math.sin(Math.min(1,j/7)*Math.PI))
R(a-w,71+j,w*2,1,col);R(a+w-3,71+j,3,1,'#888');if(j%7<4)R(a,71+j,1,1,'#333')}}
R(u+17,111,2,3,col)
if(spent)R(u-21,65,42,58,'#000a')
if(active===i)R(u-24,v,48,2,'#fff')}
if(done)guide(510,965,false)
doll(x,y);c.restore()
L.textContent=active<0?'정원':cleared.has(active)?'정원　·　지나온 문':paths[active]+'　Z'}
function enterBranch(i){
branch=i;misses=0;scene(['watch','line','shell'][i],paths[i]);x=160;y=184;dir=3;locked=0
say([['눈이 감길 때만 걸어라.','거울 세 개를 돌려 화살표가 모두 가운데 눈을 향하게 하라.'],['천장의 Ⅰ, Ⅱ, Ⅲ에서 내려오는 선을 따라가라.','배선이 바뀔 때마다 순서대로 수화기를 들어라. 세 번 연결해야 한다.'],['길에서 보았던...']][i],()=>{blinkStart=t-openTime;exposed=0;mirrorReady=spottedUntil=0;lineStart=t;keys={}})}
function eyePhase(){return (t-blinkStart)%blinkCycle}
function watchRoom(dt){
if(eyePhase()>=openTime)exposed=0
threads();gardenMove(dt)
let phase=eyePhase(),open=phase<openTime,warning=phase>blinkCycle-.44
for(let j=0;j<28+Math.min(15,misses);j++){
let u=rand(310)+5,v=rand(78)+8
if(Math.abs(u-160)<26)continue
watching(u,v,3+rand(6),open?1:0)}
watching(160,43,21,open?1:0)
for(let i=0;i<3;i++){
let u=lanes[i],ok=mirrors[i]===targets[i]
if(ok)pen('M'+u+' 102 L160 43','#aaa',.8)
R(u-6,104,12,17,'#444');R(u-12,119,24,3,'#888')
disc(u,99,14,18,ok?'#bbb':'#333');ring(u,99,15,19,'#aaa')
c.save();c.translate(u,99);c.rotate(ok?Math.atan2(160-u,56):(2-mirrors[i])*Math.PI/4)
path('M0 -10 L-6 -2 H-2 V9 H2 V-2 H6Z',ok?'#111':'white');c.restore()}
doll(x,y)
caption(t<spottedUntil?'들켰다.':open?'멈춰':warning?'곧 눈을 뜬다':'이동 가능',160,16,10)
caption('Z  거울 돌리기　│　가운데 눈을 향해',160,210)}
function receiver(u,v,m=1){
c.save();c.translate(u,v);c.scale(m,m)
R(-21,-5,42,10,'#777');R(-20,-5,40,2,W)
for(let j of [-1,1]){R(j*17-6,-2,12,10,'#555');R(j*17-7,6,14,3,W)}
c.restore()}
function lineRoom(dt){
threads();gardenMove(dt)
let route=layouts[roundNo],limit=(9-roundNo*1.5)*1.5,remain=limit-(t-lineStart)
if(!done&&remain<=0){rewindLine();return}
if(!done)R(12,192,296*Math.max(0,remain/limit),2,'#ddd')
let wall=Math.min(7,misses)*5
for(let j of [0,320-wall])R(j,0,wall,224,'#292929')
for(let i=0;i<3;i++){
let u=lanes[i],v=lanes[route[i]],row=41+i*31
caption(['Ⅰ','Ⅱ','Ⅲ'][i],u,17,12,i===connected?'white':'#888')
let wire='M'+u+' 23'
for(let h=1;h<=5;h++){let next=h===5?v:lanes[(i+h+roundNo)%3];wire+=' L'+next+' '+(23+h*20)}
wire+=' V133'
pen(wire,'black',6);pen(wire,i<connected?'#555':'#ddd',1.5)}
for(let i=0;i<3;i++){receiver(lanes[i],134);if(route.indexOf(i)<connected)caption('✓',lanes[i],118)}
doll(x,y);caption('배선 '+(roundNo+1)+' / 3　│　수화기 '+connected+' / 3',160,210)}
function strikeRoom(dt){
threads()
let elapsed=t-struck,part=state==='emerge'?ease((elapsed-.24)/1.1):0
if(state==='shell')gardenMove(dt)
let swing=Math.sin(Math.PI*ease(elapsed/.45))
c.save();c.translate(160+Math.sin(elapsed*55)*swing*3,148)
for(let sign of [-1,1]){
c.save();c.translate(sign*part*66,part*12);c.rotate(sign*part*.55)
let seam='M0 0 L-9 -21 L2 -39 L-5 -56 L8 -73 L-1 -95 L13 -114 L18 -142'
c.clip(new Path2D(seam+' H'+sign*120+' V5 H0Z'))
monument(8,0,1,0)
if(hits&&elapsed>.16||hits>1){
let level=Math.ceil((hits-(elapsed<.16?1:0))/2)
pen(['','M0 0 L-9 -21 L2 -39 L-5 -56','M0 0 L-9 -21 L2 -39 L-5 -56 L8 -73 L-1 -95 L13 -114',seam][level],'#050505',2)
if(level>1)pen('M-5 -56 L-22 -63 L-28 -80 M2 -39 L14 -34 L25 -47','#111',1)}
c.restore()}
c.restore()
if(state==='emerge'){
let age=elapsed-.24;seed=733
if(age>0)for(let j=0;j<124;j++){
let vx=rand(398)-199,vy=-rand(213),u=160+vx*age,v=107+vy*age+182*age*age,r=1+rand(3)
if(v<183)disc(u,v,r*.6,r,'#aaa')
else if(age<2.65)disc(160+vx*.7,157+rand(29),r*2,1,'#555')}
c.save();c.translate(160,130-part*32);c.scale(part*1.72,part*1.72);if(part>0)spirit(2);c.restore()
if(elapsed>2.8){battle();return}}
let side=x<160?1:-1
c.save();c.translate(x+side*swing*2,y);c.rotate(side*swing*.14);doll(0,0);c.restore()
if(swing>.05){
let contact=side===1?142:178,hand=x+side*(7+7*swing)
R(Math.min(x,hand),y-15,Math.abs(hand-x),4,'#999');R(hand-2,y-16,5,5,'#ddd')
if(elapsed>.13&&elapsed<.34){
let r=2+(elapsed-.13)*57
for(let k=0;k<9;k++){let angle=k*.698
R(contact+Math.cos(angle)*r,143+Math.sin(angle)*r,2,2,'#fff')}}}
if(state==='shell')caption('Z  구조물 조사　│　'+hits+' / 6',160,210)}
const moves=['맞서기','방어하기','기억하기','도망치기']
const charts=[
[[['훤히 다 보여','눈을 뜨면 피해가 90% 감소하고 「어딜 보고 있는 거야」로 반격한다.'],['눈 깜짝할 사이','3턴마다 눈을 감는다. 받는 피해가 3배가 된다.'],['스코포포비아','3턴마다 눈이 하나씩 늘어난다. 매 턴 끝에 눈 하나당 공포 +1. 최대 3개.'],['거짓말쟁이','공포 7 이상이면 명령의 이름이 바뀐다.']],
[['응시','평정 −3, 공포 +1.'],['눈을 피하지 마','방어를 무시하고 평정 −4.'],['똑바로 봐','한 턴 준비한 뒤 평정 −12, 공포 +1.'],['어딜 보고 있는 거야','눈을 뜬 채 맞으면 반격한다. 평정 −6, 공포 +1.'],['너 때문이잖아','현재 공포만큼 평정을 깎고 다음 턴 눈을 감는다.']]],
[[['붉은 실','2턴마다 명령 하나를 봉인한다. 꼭두각시 뒤에는 다른 명령 하나만 2턴간 봉인한다.'],['실 엮기','봉인 하나당 받는 피해 −1.'],['내 말 들어','명령 세 개가 묶이면 커서에 간섭한다.'],['엉킨 실타래','실을 모두 끊으면 다음 한 턴 동안 행동할 수 없고 받는 피해가 2배가 된다.']],
[['실 잣기','명령 하나를 봉인한다.'],['수신 거부','평정 −4. 다음 턴 회복량이 절반이 된다.'],['피로 이어진 실','공포 +2.'],['통제','직전과 같은 명령이면 평정 −8, 공포 +1.'],['실이 맺어준 길','다음 턴 커서가 저절로 움직인다.'],['꼭두각시','묶인 명령 하나당 평정 −4. 기존 실을 걷고 다른 명령 하나를 2턴간 봉인한다.']]],
[[['라 주이상스 팔리크','아무 행동도 하지 않는다. 턴이 끝나면 인내가 1 줄어든다.'],['유열','인내가 0이 되면 즉시 엘렉트라를 쓴다.'],['리비도','여섯 겹의 외피가 몸을 감싸고 있다.']],
[['엘렉트라','현재 평정과 방어에 관계없이 즉시 패배한다.']]],
[[['심기','공격 직전 자세가 바뀐다. 자세를 보고 다음 행동을 고른다.'],['비위','올바르게 대응하면 피해와 공포를 막고 다음 공격이 1.5배 강해진다.'],['이드','체력이 40 이하로 떨어지면 3종에서 5종으로 공격이 늘어난다.'],['역린','같은 명령을 3회 연속 사용하면 평정 −7, 공포 +1.']],
[['짓밟기','발로 땅을 긁는다. 평정 −4, 공포 +1.'],['꿇리기','고개를 숙인다. 평정 −12.'],['휘두르기','뿔을 흔든다. 평정 −3씩 3회.'],['머리 주기','입을 벌린다. 공포 +4.'],['불응기','움직임을 멈춘다. 한 턴 준비 후 평정 −18, 공포 +2.']]]]
let fight,arena
function battle(stage=branch===2?1:0){
scene('battle',foes[branch]);dir=3
fight={stage,hp:[45,50,69][branch],calm:40,fear:0,turn:1,cursor:0,uses:3,cd:0,eyes:0,web:new Map(),bind:0,stun:false,deny:false,interfere:false,last:-1,repeat:0,bonus:false,patience:6,shells:6,run:false,warning:false,route:null,info:null,result:'',hurt:-1,hit:-1,log:['눈을 피했다. 여전히 눈이 마주쳐 있었다.','수화기 너머에서 무언가가 기어 나온다.','팔리스는 가만히 서 있다.'][branch]}
if(stage===2)fight.log='팔리스의 몸이 떨리기 시작한다.'
if(stage===3)return startRush()
chooseIntent();renderFight()}
function chart(){return charts[branch===2?fight.stage+1:branch]}
function cue(f){
if(f.route)return wires[f.route.length]
if(branch!==2||f.stage===3)return -1
if(f.stage===1)return 0
let n=f.warning?1:[0,1,1,2,0][f.move]
return n===2&&!canRemember()?1:n
}
function chooseIntent(){
let f=fight,n=f.turn-1
if(branch===0){
f.closed=f.turn%3===0||f.shut;f.shut=false
f.move=f.closed?-1:f.warning?2:[0,1,-1,2,2,-1,0,4,-1][n%9]
f.hint=f.closed?'눈을 감았다.':f.warning?'눈동자가 떨린다. 공격이 온다.':f.move===2?'눈동자가 흔들린다.':'눈이 떠 있다.'
}else if(branch===1){
f.move=f.stun?-1:[2,0,1,3,4,5,1,2,3,0,4,5][n%12]
f.hint=f.stun?'엉킨 실타래 · 피해 2배':'붉은 실 '+f.web.size+' / 3'+(f.deny?' · 회복 절반':'')+(f.interfere?' · 조작 간섭':'')
}else if(f.stage===1){
f.move=f.patience===1?0:-1;f.hint='인내 '+f.patience+'　 외피 '+f.shells
}else{
f.move=f.warning?4:f.hp>40?[0,1,2,0,2][n%5]:[4,0,1,3,2,0,1,4,3,0][n%10]
f.hint=(f.warning?'공격이 온다!':['땅을 긁는다.','고개를 숙인다.','뿔을 흔든다.','입을 벌린다.','움직임을 멈춘다.'][f.move])+(f.bonus?' · 비위 ×1.5':'')
}
if(branch===2)f.cursor=cue(f)
}
function damage(amount,panic=0,pierce=false){
let f=fight,d=f.guard&&!pierce?Math.round(amount*.3):amount
f.calm=Math.max(0,f.calm-d);f.fear+=panic
if(d)f.hurt=t;f.loss+=d;f.panic+=panic
if(f.fear>=10){f.loss+=8;f.calm=Math.max(0,f.calm-8);f.fear=5;f.log+=' 공포가 무너졌다. 평정 −8.'}}
function bindWeb(duration=Infinity,avoid=-1){
let f=fight
for(let i=0;i<3;i++){let j=[0,1,3][f.bind++%3]
if(j!==avoid&&!f.web.has(j)){f.web.set(j,duration);f.previous=j;break}}}
function electra(age){
c.save()
let gather=ease(age/.85),shock=ease((age-.92)/.32),fade=ease((age-1.26)/1.22)
R(0,0,320,224,'rgba(0,0,0,'+gather*.9+')')
c.translate(160+Math.sin(age*78)*6*(1-fade)*shock,100)
for(let j=0;j<6;j++){
let k=j*Math.PI/3+.7*gather
c.save();c.rotate(k)
let radius=182-118*gather+145*shock
pen('M0 '+radius+' l-7 -21 10 -16 -6 -43 M-7 '+(radius-21)+' l-17 -19 -2 -24 M3 '+(radius-37)+' l18 -16 3 -18','#bbb',1.6)
ring(0,radius,3,7,'#fff');c.restore()}
c.save();let size=1.45+1.45*gather+2*shock;c.scale(size,size);c.globalAlpha=1-shock
paintedDeer(.12*gather,false);c.restore()
if(age>.89){
c.globalAlpha=1-fade
R(-160,-100,320,224,'rgba(230,230,230,'+(.55*(1-shock))+')')
for(let j=0;j<52;j++){c.save();c.rotate(j*2.4);let h=30+150*shock+17*Math.cos(j*77);pen('M0 0 L5 '+h*.3+' L-4 '+h*.54+' L3 '+h,j%3?'#888':'#fff',j%5?.6:2);c.restore()}
for(let j=0;j<5;j++)ring(0,0,shock*(25+30*j),shock*(12+23*j),'#ddd')
burst(0,0,fade,190,135)
c.globalAlpha=1
R(-160,-100,320,224,'rgba(0,0,0,'+fade+')')
if(age>1.43)caption('엘　렉　트　라',0,9,14,'#ddd')}
c.restore()}

function finishFight(win){
let f=fight;f.endAt=t;f.result=win?'win':'lose';f.info=null;f.route=null;f.interfere=false;keys={}
f.log=win?['그것은 더 이상 당신을 바라보지 않는다.','답신 없음. 수화기 너머는 조용하다.','팔리스가 지쳐 주저앉았다.'][branch]:f.stage===1?'「여섯.」 엘렉트라.':'평정이 무너졌다.'
renderFight()}
function canRemember(){let f=fight;return (!f.cd&&f.uses>0)||(branch===1&&f.web.size>0)}
function commit(cmd,wire=null){
let f=fight
if(f.result||f.info||f.stage===3)return
f.lines=null
if(f.web.has(cmd)||cmd===2&&!canRemember()){f.log=cmd===2?'아직 기억할 수 없다.':'거미줄에 묶였다.';renderFight();return}
if(cmd===3&&!f.run){f.run=true;f.log=['어디를 가든 보고 있다.','어디를 가든 연결되어 있다.','어디를 가든 따라온다.'][branch];renderFight();return}
if(cmd===2&&branch===1&&f.web.size&&wire===null){f.route=[];f.cursor=wires[0];f.info=null;f.interfere=false;renderFight();return}
let oldCalm=f.calm,oldFear=f.fear;f.action=t;f.strike=cmd===0;f.block=cmd===1;f.loss=0;f.panic=0;f.before=f.closed;let m=f.move,wasStunned=f.stun,attacked=cmd===0,heal=!f.cd&&f.uses>0
f.anim={id:f.stage===1?-1:m,reply:branch===0&&attacked&&!f.closed,prep:!f.warning}
f.guard=cmd===1;f.interfere=false;f.log='';f.cd=Math.max(0,f.cd-1)
let power=f.fear>=7?3:f.fear>=5?4:5
if(cmd===1){f.fear=Math.max(0,f.fear-1);f.log='두 귀를 막았다. '}
if(cmd===3){damage(0,1);f.log+='길이 막혀 있다. '}
if(cmd===2){
if(heal&&wire!==false){f.calm=Math.min(40,f.calm+(f.deny?4:8));f.fear=Math.max(0,f.fear-3);f.uses--;f.cd=3;f.log='기억을 더듬었다. '}
if(branch===0)f.eyes=Math.max(0,f.eyes-2)
if(wire===true){f.web.clear();f.log+='모든 실을 끊었다. '}
if(wire===false)f.log='연결이 끊겼다. '}
if(attacked){
if(branch===2)impact(.06);f.hit=t
let d=branch===0?f.closed?power*3:Math.max(1,Math.round(power*.1)):branch===1?Math.max(1,power-f.web.size)*(f.stun?2:1):Math.round(power*(f.bonus?1.5:1))
f.bonus=false
if(f.stage===1){f.shells--;f.log='맞서기 · 외피 한 겹이 갈라졌다.'}
else{f.hp=Math.max(0,f.hp-d);f.log='맞서기 '+d+' 피해. '}}
let own=f.log.trim()||moves[cmd]
if(cmd===2&&f.calm>oldCalm)own+='　평정 +'+(f.calm-oldCalm)
if(oldFear>f.fear)own+='　공포 −'+(oldFear-f.fear)
f.log=''
if(f.stage===1&&f.shells===0){f.lines=[own,'팔리스가 고개를 든다.','외피 여섯 겹이 갈라졌다.'];f.stage=2;f.turn=1;f.last=-1;f.repeat=0;f.log='여섯 겹이 갈라졌다. 팔리스가 고개를 든다.';chooseIntent();renderFight();return}
if(f.hp===0){if(branch===2){f.stage=3;startRush()}else finishFight(true);return}
if(branch===0){
if(attacked&&!f.closed){damage(6,1);f.log+='시선이 반격했다. '}
if(!f.closed){
if(m===0)damage(3,1)
if(m===1)damage(4,0,true)
if(m===2){if(f.warning){damage(12,1);f.warning=false}else{f.warning=true;f.log+='공격을 준비한다. '}}
if(m===4){damage(f.fear);f.shut=true}
f.log+=['응시','눈을 피하지 마','똑바로 봐','','너 때문이잖아'][m]+' · '+(f.warning?'시선이 모인다.':'시선이 파고든다.')} 
if(f.closed)f.log='눈을 감고 있다.';if(f.turn%3===0)f.eyes=Math.min(3,f.eyes+1)
damage(0,f.eyes)
}else if(branch===1){
f.deny=false
for(let [j,left] of f.web)if(left===1)f.web.delete(j);else f.web.set(j,left-1)
if(!wasStunned){
if(m===0)bindWeb()
if(m===1){damage(4);f.deny=true}
if(m===2)damage(0,2)
if(m===3&&f.last===cmd)damage(8,1)
if(m===4)f.interfere=true
if(m===5){damage(f.web.size*4);f.web.clear();bindWeb(2,f.previous)}
if(m!==5&&f.turn%2===0)bindWeb()
f.log+=chart()[1][m][0]+' · '+['실을 뽑았다.','회복량이 반으로 줄었다.','실이 손목을 조였다.',f.last===cmd?'몸이 멋대로 움직였다.':'실이 헛돌았다.','커서가 흔들린다.','실을 다시 감았다.'][m]}
f.stun=wire===true
if(wasStunned)f.log='움직이지 못했다.';if(f.stun){f.web.clear();f.interfere=false}
if(f.web.size===3)f.interfere=true
if(f.interfere)f.cursorAt=t+.45
}else if(f.stage===1){
f.patience--;f.log=['','「다섯.」','「넷.」','「셋.」','「둘.」','「하나.」'][f.patience]+' 외피 '+f.shells+'겹이 남았다.'
if(!f.patience){f.anim.id=5;f.calm=0;finishFight(false);return}
}else{
f.repeat=cmd===f.last?f.repeat+1:1
let counter=cmd===[0,1,1,2,0][m]&&!f.warning
if(counter){f.bonus=true;f.log=chart()[1][m][0]+' · 막아냈다.'}
else if(m===4&&!f.warning){f.warning=true;f.log+='다음 턴에 공격이 온다. '}
else{
if(m===0)damage(4,1)
if(m===1)damage(12)
if(m===2)for(let i=0;i<3;i++)damage(3)
if(m===3)damage(0,4)
if(m===4){damage(18,2);f.warning=false}
f.log+=chart()[1][m][0]+'. '}
if(f.repeat===3){damage(7,1);f.log+='역린 발동.';f.repeat=0}}
let effect=branch===0?'주변 눈 '+f.eyes+' / 3':branch===1?f.stun?'엉킨 실타래 · 행동 불가':f.web.size?'봉인　'+[...f.web.keys()].map(j=>moves[j]).join(' · '):'봉인 없음':f.stage===1?'인내 '+f.patience+' · 외피 '+f.shells+'겹':f.bonus?'비위 · 다음 공격 ×1.5':'연속 행동 '+f.repeat+' / 3'
if(f.stage===1)f.log=f.log.split(' 외피')[0]
if(f.loss)f.log+='　평정 −'+f.loss
if(f.panic)f.log+='　공포 +'+f.panic
f.lines=[own,f.log.trim(),effect];if(!f.calm){finishFight(false);return}
f.last=cmd;f.turn++;chooseIntent()
if(branch===2&&f.stage===2&&cmd===2)f.lines[2]+='　다음은 '+chart()[1][f.move][0]
renderFight()}
function enemyMeter(){
let f=fight,max=f.stage===3?74:[45,50,69][branch]
return '<div class="life"><i style="width:'+100*f.hp/max+'%"></i><b>'+f.hp+' / '+max+'</b></div>'}
function renderFight(){
let label=fight.stage===3&&!fight.result?'공격':'조사'
$('nav [data-k=z]').textContent=label
$('footer span').textContent='방향키 / WASD 이동　Shift 달리기　Z '+label
let f=fight
L.textContent=foes[branch]+(f.stage===3?'':'　'+f.turn+'턴')
a.className='duel'
let gauges='<div class="stats">평정　'+f.calm+' / 40　　공포　'+f.fear+' / 10</div>'
if(f.result){
if(t-f.endAt<(f.result==='win'?1.2:f.stage===3?0:f.stage===1?2.65:1.05)){a.innerHTML='';return}
a.innerHTML='<div class="ending">'+f.log+'<button data-b="end">'+(f.result==='win'?'계속':'다시 맞서기')+'　[ Z ]</button></div>';return}
if(f.stage===3){a.innerHTML=enemyMeter();return}
let lists='<button data-b="p">◇ 패시브　Q</button><button data-b="s">◆ 공격　　E</button>'
let names=branch===0&&f.fear>=7?['잘못했어요','죄송해요','모르겠어요','다시는 안 그럴게요']:moves
let options=f.route?['왼쪽','가운데','오른쪽']:names
let controls=options.map((n,j)=>{
let seal=!f.route&&f.web.has(j),cool=!f.route&&j===2&&!canRemember()
let label=seal?'╳ '+n:cool?n+' '+(f.uses?f.cd+'턴':'소진'):n
return '<button class="'+(seal||cool?'sealed ':'')+(cue(f)===j?'guide ':'')+(f.cursor===j?'pick':'')+'" data-b="c'+j+'">'+label+'</button>'}).join('')
a.innerHTML='<div class="foeTitle">'+foes[branch]+enemyMeter()+'</div><div class="skills">'+lists+'</div><div class="intent">'+f.hint+'</div><div class="record">'+(f.route?'수화기를 차례로 든다.　'+f.route.length+' / 3':f.lines?'<div class="turns">'+f.lines.map((line,i)=>'<div><b>'+['아이',foes[branch].split(' · ')[1],'기믹'][i]+'</b>'+line+'</div>').join('')+'</div>':f.log)+'</div>'+gauges+'<div class="choices">'+controls+'</div><button data-b="help" class="help">아이의 행동　X</button><div class="readout" hidden></div>'
if(f.info)showInfo(f.info)}
function showInfo(code){
let f=fight,box=a.querySelector('.readout');if(!box)return
f.info=code;box.hidden=!code
if(!code)return
let help=code==='help',k=+(code==='s')
let rows=help?[
['맞서기','기본 피해 '+(f.fear>=7?3:f.fear>=5?4:5),'공포 5부터 피해 4 · 7부터 피해 3'],
['방어하기','피해 −70%','공포 −1'],
['기억하기','평정 +8 · 공포 −3','남은 횟수 '+f.uses+' / 3　대기 '+f.cd+'턴'],
['도망치기',f.run?'공포 +1':'첫 시도 무료',f.run?'1턴 소모':'턴 소모 없음'],
['평정',f.calm+' / 40','0이 되면 전투 종료'],
['공포',f.fear+' / 10','10에 도달하면 평정 −8 · 공포 5']
]:chart()[k]
box.innerHTML='<b>'+(help?'아이의 행동':(k?'공격':'패시브'))+'</b>'+rows.map(([n,d,v],i)=>'<div class="row '+(help?'child':k&&i===f.move?'activeMove':'')+'"><strong>'+(k&&i===f.move?'!　':'')+n+'</strong><span>'+d+'</span>'+(v?'<span>'+v+'</span>':'')+'</div>').join('')+'<button data-b="close">닫기　[ X ]</button>'}
function battleInput(code){
let f=fight
if(code==='end'&&f.result){
if(t-f.endAt<(f.result==='win'?1.2:f.stage===1?2.65:0))return;if(f.result==='win')passFight();else battle(f.stage)
return}
if(f.result||f.stage===3)return
if(code==='close')return showInfo(null)
if(code==='help'||code==='p'||code==='s')return showInfo(code)
if(f.info)return showInfo(null)
let j=+code[1];f.cursor=j;f.interfere=false
if(f.route){
f.route.push(j)
if(f.route.length<3){f.cursor=wires[f.route.length];return renderFight()}
let right=f.route.every((v,i)=>v===wires[i]);f.route=null;f.cursor=2
commit(2,right)
}else commit(j)}
function battleKey(k){
let f=fight,ok=[' ','enter','z'].includes(k)
if(f.result){if(ok)battleInput('end');return}
if(f.stage===3){if(ok)return punch();keys[k]=true;return}
if(k==='x'||k==='escape'){if(f.route&&!f.info){f.route=null;f.cursor=2;renderFight()}else showInfo(f.info?null:'help');return}
if(k==='q'||k==='e'){
showInfo(k==='q'?'p':'s');return}
if(f.info){if(ok)showInfo(null);return}
if(ok)return battleInput('c'+f.cursor)
let delta={a:-1,arrowleft:-1,w:-1,arrowup:-1,d:1,arrowright:1,s:1,arrowdown:1}[k]
if(delta){let n=f.route?3:4;f.cursor=(f.cursor+n+delta)%n;f.interfere=false;renderFight()}}
function battleTap(e){if(fight.stage===3&&!fight.result)return punch()
let btn=e.target.closest('[data-b]')
if(btn)battleInput(btn.dataset.b)
else if(fight.info)showInfo(null)
else if(fight.result)battleInput('end')}
function inReach(){return Math.hypot(x-arena.px,y-11-arena.py)<=36}
function impact(delay=0){
let ch=channels.punch;if(!ch||!engine)return
let n=engine.createBufferSource(),g=engine.createGain()
g.gain.value=.86;n.buffer=ch.buffer;n.connect(g);g.connect(master)
n.onended=()=>{n.disconnect();g.disconnect()};n.start(engine.currentTime+delay,.055)}
function punch(){
let b=arena,f=fight
if(b.mode!=='groggy'||!inReach()||t-b.lastPunch<.32)return
impact();b.lastPunch=t;dir=x<b.px?2:1
f.hp=Math.max(0,f.hp-5)
if(!f.hp)return finishFight(true)
renderFight()}
function startRush(){
let f=fight
f.hp=74;f.stage=3;f.guard=false;f.info=null;keys={};x=160;y=148;dir=3
arena={mode:'break',age:0,count:0,inv:0,lastPunch:-1}
renderFight()}
function telegraph(){
let b=arena
b.mode='warn';b.age=0;b.hit=false
b.sx=[-22,342,x<160?342:-22][b.count];b.sy=[94,135,100][b.count];b.tx=x;b.ty=y-11
b.px=b.sx;b.py=b.sy}
function chargeContact(b,rx,ry,d){
let along=rx*b.dx+ry*b.dy,across=ry*b.dx-rx*b.dy
return Math.hypot(Math.max(0,along,-along-d),across/2)<16
}
function rush(dt){
let b=arena,f=fight
b.age+=dt;b.inv=Math.max(0,b.inv-dt)
if(b.mode==='break'){combatFX(f,t-f.action,false,0);
for(let j=0;j<12;j++){
let u=(j%6)*54,v=134+Math.floor(j/6)*35
c.save();c.translate(u+25+(u-134)*b.age*.35,v+70*b.age*b.age);c.rotate((j%3-1)*b.age);R(-24,-14,49,28,'#666');R(-23,-13,47,26,'#111');c.restore()}
caption('전투창이 부서졌다.',160,73,12)
if(b.age>2.4)telegraph();return}
let dx=+(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),dy=+(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)
let speed=dt*(shiftHeld||keys.shift?132:78)/(Math.hypot(dx,dy)||1)
walk=!!(dx||dy);if(walk)dir=dx<0?1:dx>0?2:dy<0?3:0
x=Math.min(300,Math.max(20,x+dx*speed));y=Math.min(201,Math.max(55,y+dy*speed))
c.strokeStyle='#999';c.lineWidth=1;c.strokeRect(10,26,300,182)
caption('평정 '+f.calm+' / 40',50,15,9)
caption(b.mode==='groggy'?'그로기 '+(3.5-b.age).toFixed(1)+'초':'돌진 '+(b.count+1)+' / 3',267,15,9)
let warning=[1.08,.78,.54][b.count]
if(b.mode==='warn'){
if(b.count===2&&b.age<warning-.4){b.tx=x;b.ty=y-11}
let theta=Math.atan2(b.ty-b.sy,b.tx-b.sx)
b.dx=Math.cos(theta);b.dy=Math.sin(theta)
c.save();c.beginPath();c.rect(11,27,298,180);c.clip()
let ray='M'+b.sx+' '+b.sy+'l'+b.dx*500+' '+b.dy*500
pen(ray,'#ffffff25',64);pen(ray,b.age>warning-.4?'#eee':'#888',1)
c.restore()
R(10,206,300*(1-b.age/warning),2,'#fff')
if(b.age>=warning){b.mode='charge';b.age=0}
}else if(b.mode==='charge'){
let d=[280.8,374.4,468][b.count]*dt
b.px+=b.dx*d;b.py+=b.dy*d
if(!b.hit&&b.inv===0&&chargeContact(b,x-b.px,y-11-b.py,d)){b.hit=true;b.inv=1.2;damage([6,8,10][b.count]);if(!f.calm)return finishFight(false)}
if(b.count===2&&((b.dx>0?b.px>=277:b.px<=43)||b.py<60||b.py>176)){
b.mode='groggy';b.age=0;b.px=Math.max(43,Math.min(277,b.px));b.py=Math.max(60,Math.min(176,b.py))
}else if(b.px< -30||b.px>350||b.py< -28||b.py>250){
b.count++;b.mode='rest';b.age=0}}
else if(b.mode==='groggy'){
if(b.age>=3.5){b.count=0;telegraph()}
else{
let h=t-b.lastPunch,p=ease(h/.3),j=Math.sin(p*Math.PI)
c.save();c.translate(b.px+3*j*Math.sign(b.px-x),b.py+3);c.scale(b.dx<0?-1:1,.63+.02*Math.sin(t*5));c.rotate(.19);paintedDeer(t*.12,false);c.restore()
for(let i=0;i<3;i++){let angle=t*3+i*2.094;R(b.px+Math.sin(angle)*12,b.py-24+Math.cos(angle)*3,2,2,'#eee')}
R(10,206,300*(1-b.age/3.5),2,'white')
caption(inReach()?'Z 공격':'다가가기',b.px,b.py+27,8)
let angle=Math.atan2(b.py-y+11,b.px-x)
doll(x+j*6*Math.cos(angle),y+j*6*Math.sin(angle))
if(h<.32){burst(b.px,b.py,p,26,19);caption('−5',b.px,b.py-15-18*p,10)}
return}}

else if(b.age>.72)telegraph()
if(b.mode!=='rest'){c.save();c.translate(b.mode==='warn'?(b.sx<0?19:301):b.px,b.py);c.scale(b.dx<0?-1:1,1);paintedDeer(t*2.8,true);c.restore()}
if(!b.inv||Math.floor(t*10)%2)doll(x,y);if(t-f.hurt<.4)burst(x,y-10,(t-f.hurt)/.4,22,20)}
function burst(x,y,p,r,n){
c.save();c.translate(x,y);c.globalAlpha=1-p
for(let i=0;i<n;i++){
let angle=i*2.4,d=r*(.25+.75*Math.abs(Math.cos(i*32)))*Math.sqrt(p)
c.save();c.rotate(angle);R(d,p*p*7,1+(1-p)*(i%7),i%3?1:2,i%4?'#ddd':'#777');c.restore()}
c.restore()}
function combatFX(f,u,kill,age){
c.save()
if(f.strike&&u<.45){
let p=ease(u/.45)
c.globalAlpha=1-p
c.translate(160,70);c.rotate(-.68)
path('M-68 0 Q-6 -8 68 0 Q12 -2 -68 0','#fff')
pen('M-46 4L52 2','#bbb',.6);c.restore();c.save()
burst(160,70,p,56,36)}
if(f.block&&u<.68){
let p=ease(u/.68)
c.globalAlpha=1-p*p;c.translate(160,111-10*p);c.scale(.8+p*.4,.8+p*.4)
let d='M0 -18 L20 -11 Q20 9 0 20 Q-20 9 -20 -11Z'
path(d,'#171717dd');pen(d,'#eee',1.2);c.scale(.79,.79);pen(d,'#999',.8)
pen('M-7 0L0 -9L7 0L0 9Z','#fff',1)
c.restore();c.save();burst(160,94,p,39,19)}
if(f.loss&&u>.25&&u<.6&&!kill){
let p=(u-.25)/.35
c.globalAlpha=(1-p)*.7
for(let i=0;i<18;i++){let x=i*19;pen('M'+x+' 140l'+((160-x)*.09)+' '+(-16*(1-p)*(i%4)),'#bbb',.85)}}
if(kill){
let p=ease(age/1.2);burst(160,74,p,99,96)
c.globalAlpha=1-p
for(let i=0;i<95;i++){
let x=160+Math.sin(i*73)*(16+33*p),y=70+Math.cos(i*18)*37-p*85*(i%9)/9
R(x,y,1+i%2,1+i%4,i%3?'#888':'#fff')}}
c.restore()}

function gesture(f,u,overlay){
let a=f.anim
if(!a||u<.09||u>1.05)return
let counter=a.reply&&u<.4,id=counter?3:a.id
if(id<0)return
let p=ease(counter?(u-.09)/.31:(u-(a.reply?.4:.09))/(a.reply?.65:.96)),s=Math.sin(Math.PI*p),w=Math.sin(2*Math.PI*p)*s
if(!overlay){
let [dx,dy,r,sx,sy]=[
[[0,-7,0,.16,.1],[13,-3,.24,-.14,.1],[0,10,0,.27,.24],[0,9,-.14,.28,-.08],[-8,-11,-.21,.08,.17]],
[[0,-12,0,.23,-.12],[-12,0,-.25,-.1,.2],[0,11,0,-.23,.22],[16,-3,.3,.15,0],[0,-9,-.12,.1,.1],[0,-17,0,.31,-.18]],
[[0,-9,-.28,0,.15],[15,8,.37,.15,-.08],[0,0,0,.12,.04],[-5,-9,-.25,.05,.1],[0,7,0,.31,-.25],[0,-14,-.34,.22,.17]]
][branch][id]
if(branch===2&&id===0){dy=0;c.translate(0,-13*w)}
if(branch===2&&id===2)c.rotate(.28*Math.sin(6*Math.PI*p)*s)
if(branch===1&&id===4)c.translate(13*w,0)
if(branch===0&&id===2&&a.prep)s*=-.48
c.translate(dx*s,dy*s);c.rotate(r*s);c.scale(1+sx*s,1+sy*s);return}
c.save();c.beginPath();c.rect(0,17,320,112);c.clip();c.translate(160,70);c.globalAlpha=s
let line=(x,y,X,Y,width=1,col='#eee')=>pen('M'+x+' '+y+'L'+X+' '+Y,col,width)
let loop=(x,y,r,h=r)=>ring(x,y,r,h,'#ddd')
let rays=(n,r,R,angle)=>{for(let i=0;i<n;i++){let k=angle+6.283*i/n;line(r*Math.cos(k),r*Math.sin(k),R*Math.cos(k),R*Math.sin(k),i%2?.5:1.2)}}
let pi=Math.PI
if(branch===0){
switch(id){
case 0:for(let i=0;i<4;i++)loop(4,-30,5+40*p+i*5,3+20*p+i*3);break
case 1:for(let d of [-1,1]){line(130*d*(1-p),-50,0,50,2);line(130*d*(1-p)+4,-50,4,50,.5)}break
case 2:if(a.prep){c.translate(4,-30);rays(16,7,48*(1-p)+8,p)}else{path('M4 -31 L-35 63 H41Z','#ffffff44');line(4,-31,2,63,8*s);line(4,-31,2,63,2,'#333')}break
case 3:c.translate(4,-29);rays(12,6,76*p,p*.3);loop(0,0,23*p);break
case 4:for(let i=0;i<7;i++){let k=i*6.28/7+p;watching(69*Math.cos(k),39*Math.sin(k),9,s)}break
}
}else if(branch===1){
switch(id){
case 0:for(let i=-4;i<=4;i++)pen('M0 -10 Q'+i*23+' '+(-35*w)+' '+i*28+' '+(74*p),'#ddd',.8);break
case 1:for(let i=-1;i<=1;i++)line(-94,i*7,94,i*7,.7);for(let d of [-1,1])line(-28,34*d*s,28,-34*d*s,2);break
case 2:for(let i=0;i<5;i++)loop(0,9+i*9,70-52*p,5+i);break
case 3:for(let d of [-1,1]){let x=d*(66-38*s);line(86*d,-55,x,9);line(x,9,13*d,63);loop(x,9,4)}break
case 4:for(let i=0;i<6;i++)pen('M-115 '+(i*9-25)+' Q-52 '+(95*w)+' 0 0 T115 '+(i*9-25),'#ccc',.8);break
case 5:line(-57,-34,57,-34,3);for(let i=-2;i<=2;i++){let y=22+21*Math.sin(i+p*7);line(i*26,-34,i*29,y);path('M'+i*29+' '+y+'l4 6 -4 6 -4 -6Z','#eee')}break
}
}else{
switch(id){
case 0:if(p>.32){for(let i=0;i<3;i++)loop(16,41,(p-.32)*130+i*9,4+i*3);burst(16,41,p,42,19)}break
case 1:for(let i=0;i<5;i++)line(-12+i*7,-27,38+i*8,62*p,2);break
case 2:for(let i=0;i<3;i++){let z=ease(p*3-i);if(z>0&&z<1)pen('M-77 '+(i*12-20)+' Q0 60 '+(160*z-77)+' -24','#fff',3)}break
case 3:for(let i=0;i<4;i++){c.beginPath();c.arc(26,-19,8+i*9+45*p,-.4,1.46);c.lineWidth=1;c.strokeStyle='#eee';c.stroke()}break
case 4:if(a.prep){for(let i=0;i<3;i++)loop(0,0,24+i*6+55*(1-p))}else{rays(31,12,130*p,p*.06);loop(0,0,80*p)}break
case 5:for(let i=-3;i<=3;i++){let x=i*26*(1-p);line(x,-55,x,60,2)}loop(0,0,51*(1-p));break
}}
c.restore()}

function encounter(q,dt){
let f=fight;threads()
let kill=f.result==='win',age=t-f.endAt;if(f.result&&(kill?age>=1.2:f.stage===3||age>=(f.stage===1?2.65:1.05))){if(!a.children.length)renderFight();if(kill){c.save();c.translate(0,21);if(branch===2)monument(162,0,.94,124);else closeView([1,7][branch]);c.restore()}else caption('평정이 무너졌다.',160,86,13)
return}
if(f.stage===3&&!kill)return rush(dt)
if(f.interfere&&!f.info&&t>=f.cursorAt){f.cursor=(f.cursor+1)%4;f.cursorAt=t+.62;renderFight()}
let u=t-(f.action??-2),kick=f.strike?Math.sin(Math.PI*ease(u/.36)):0,lunge=Math.sin(Math.PI*ease((u-.18)/.36))*(f.loss||f.panic||f.block?1:0)
let shake=f.fear>=3?1:0
c.save();c.translate(85,-6)
if(kill)c.globalAlpha=1-ease(age/1.08)
c.save();c.translate(Math.sin(t*21)*shake,Math.cos(t*24)*shake)
for(let j=0;j<4;j++)ring(75,119,29+j*9,4+j*2,'#333')
if(branch===0)for(let j=0;j<f.eyes;j++)watching([20,124,27][j],[49,44,104][j],10,1)
if(branch===1)for(let j of f.web.keys())for(let k=0;k<4;k++)pen('M76 78 Q'+(26+j*32)+' 85 '+(26+j*32+k*5)+' 137','#777',.6)
c.translate(75+kick*6,76-6*kick+lunge*7);c.rotate(-kick*.12)
let size=1.40+lunge*.14;c.scale(size,size)
if(!kill)gesture(f,u,false);if(kill){c.translate(0,age*18);c.scale(1-ease(age/1.2),1-.5*ease(age/1.2))}
if(branch!==2)spirit(branch)
else{
let m=f.stage===1?-1:u<1.05&&f.anim?f.anim.id:f.move
if(m===1)c.rotate(.21)
if(m===2)c.rotate(.08*Math.sin(t*10))
if(m===0)c.translate(0,Math.sin(t*11)*1.3)
paintedDeer(m<0||m===4?0:t*.48,false)
if(m===3)pen('M19 -10 l5 2','#eee',1.5)}
c.restore();c.restore()
c.restore();if(!kill)gesture(f,u,true);combatFX(f,u,kill,age);if(f.stage===1&&f.result==='lose')electra(age)
if(f.fear>=5){let g=c.createRadialGradient(160,72,40,160,72,160);g.addColorStop(0,'#0000');g.addColorStop(1,'#000b');c.fillStyle=g;c.fillRect(0,0,320,224)}}

function passFight(){
a.style.visibility='';cleared.add(branch)
if(cleared.size<3){garden();return}
scene('reunion','규환으로 가는 길');dir=2
say(["인도자　「잘하였다.」","인도자　「이제야 조금은 말을 듣는구나.」","인도자　「...」","인도자　「네 목적지가 곧이다.」","인도자　「곧 잊혀진 기억들의 무덤이 나타날 것이니, 너는 고통을 되새김질할지어다.」","인도자　「...」","인도자　「조금만 더 걷자꾸나.」"],()=>scene('approach','규환으로 가는 길'))}
function puzzleAction(){
if(state==='battle')return battleKey('z')
if(state==='garden'){let i=gardenDoor();if(i>=0&&!cleared.has(i))enterBranch(i);return}
if(state==='watch'&&t>=locked){
let i=selected(120);if(i<0)return
if(eyePhase()<openTime||t<mirrorReady)return;lastMirror=i;mirrorReady=t+.15;mirrors[i]=(mirrors[i]+1)%8
if(mirrors.every((v,j)=>v===targets[j]))scene('eclipse',foes[0])}
if(state==='line'){
let i=selected(148);if(i<0)return
if(i!==layouts[roundNo][connected])return rewindLine()
const picked=t;connected++
say([["「...」","「당장 튀어 나와!」","「...듣고 있냐?」"][connected-1]],()=>{if(connected===3){if(++roundNo===3)scene('web',foes[1]);else connected=0}if(!connected)lineStart=t;else lineStart+=t-picked;keys={}})}
if(state==='shell'&&t>=locked){
if(Math.hypot(x-160,y-146)>42)return
x=x<160?132:190;y=163
dir=x<160?2:1;struck=t;locked=t+.6;hits++;impact(.14)
if(hits===6)scene('emerge',foes[2])}}

function act(){enableAudio();if(state==='end'){location.reload();return}
if(state==='still'){if(t-start>=10)leaveStill();return}
if(done)return page()
if(['garden','watch','line','shell','battle'].includes(state))return puzzleAction()
if(state==='intro'){if(exitAt===null)exitAt=t;return}
if(state==='home'&&t-start>2)return inspect()
if(state==='hall'){
if(near>=0){focusId=10+near
if(near===seen){say([near===6?'아비지옥':'문을 연다.'],openDoor);return}}
openDoor()}}
function openDoor(){
if(near===6&&seen===6){scene('roof','아비지옥');return}
if(near!==seen||near<0||near===6){say([near<0?'인도자가 서 있는 문을 찾아보자.':near<seen?'이미 본 방이다.':'손잡이가 돌아가지 않는다.'],()=>{});return}
idx=seen;let r=rooms[idx];scene('room',r.title)
say([...(r.text.length?r.text:['〔 '+r.title+' 〕\n……']), '인도자　「'+r.guide+'」'],()=>{
seen++;scene('hall','규환지옥　'+seen+' / 6')
if(seen===6){x=143;y=119;say(["어느 겨울, 두 사람이 내 손을 하나씩 잡고 걸었다.","주머니 속에서 맞잡은 손이 따뜻했다.","「다시 기억해냈는가.」","「꽁꽁 숨겨둔 고통을 쫒아 대체 왜 여기까지 온거지?」","「결국 다시 돌아갈거 아니냐. 그때처럼.」","「첫 태동의 고통을 다시 느끼고 싶었나?」","「아니라면 두번째 상실을?」","「세번째 분노를?」","「네번째 불결을?」","「다섯번째 결심을?」","「여섯번째 쾌락을?」","「말해 봐.」","「말해 봐. 말해 봐. 말해 봐.」","「...」","「나도 지쳤어.」"],()=>{scene('still','규환지옥')})}
})}

let shiftHeld=false
function running(){return (shiftHeld||keys.shift)&&!done&&!match&&['home','dark','hall','garden','watch','line','shell'].includes(state)}
function key(k){if(state==='battle')return battleKey(k);if(match)return pairKey(k);keys[k]=true;if(['z','enter',' '].includes(k))act()}
onkeydown=e=>{if(e.target.type==="range"&&e.key.startsWith("Arrow"))return;shiftHeld=e.shiftKey;if(state==='battle'&&['Enter',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();if(state!=='battle'&&e.target.tagName==='BUTTON'&&e.key==='Enter')return;if(match&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(!e.repeat)key(e.key.toLowerCase())};onkeyup=e=>{shiftHeld=e.shiftKey;keys[e.key.toLowerCase()]=false};onblur=()=>{shiftHeld=false;keys={}}
$('section').onclick=e=>state==='battle'?battleTap(e):match?pairTap(e):act()
document.querySelectorAll('nav button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);key(b.dataset.k)};b.onlostpointercapture=()=>keys[b.dataset.k]=false})
let openingTime,exitAt=null
a.className='quote'
a.innerHTML='<span>태아야, 태아야 왜 이리 동요하느냐<br>어미의 마음을 알고 나니, 두려운 게냐?</span><small>터치하여 시작</small>'
a.style.opacity='0'
function opening(){
if(openingTime===undefined)openingTime=t
let elapsed=t-openingTime
let fade=exitAt===null?1:1-ease((t-exitAt)/.85)
a.style.opacity=String(ease(elapsed/1.45)*fade)
a.lastElementChild.style.opacity=String(ease((elapsed-1.1)/.95))
if(fade===0){a.style.opacity='';scene('home','집')}}
const mono=document.createElement('canvas')
let sky33
function dusk(){
if(!sky33){
sky33=document.createElement('canvas');sky33.width=384;sky33.height=224
let g=sky33.getContext('2d'),grad=g.createLinearGradient(0,0,0,224)
for(let [h,col] of [[0,'#c0d0d2'],[.41,'#e8e7d8'],[.67,'#f9dfbd'],[.77,'#edbda9'],[.86,'#8893a1'],[1,'#43546e']])grad.addColorStop(h,col)
g.fillStyle=grad;g.fillRect(0,0,384,224);seed=113
for(let i=0;i<64;i++){
let x=rand(414)-15,y=139+rand(65),w=9+rand(34)
for(let k=0;k<50;k++){
let dx=rand(w*2)-w,v=y-Math.cos(dx/w*1.55)*(rand(8)+3)
g.fillStyle=y>172?'#495d7925':k<20?'#fff2db26':'#976f8220'
g.fillRect(x+dx,v,rand(12)+1,rand(5)+1)}}
for(let i=0;i<12000;i++){g.fillStyle=rand(2)?'#ffffff0b':'#291c3808';g.fillRect(rand(384),rand(224),rand(4)+1,1)}
}
c.imageSmoothingEnabled=false;c.drawImage(sky33,-Math.floor((t-start)*.8),0)}
function condenser(u,v,fan){
c.save();c.translate(u,v)
R(-1,1,41,34,'#200f1ea0');R(3,29,3,4,'#170e16');R(33,29,3,4,'#170e16')
R(0,0,39,30,'#25171b');R(1,1,37,27,'#70654d');R(2,1,35,1,'#a99a71');R(2,3,34,6,'#786e53');R(37,3,1,24,'#453b30')
R(3,10,32,16,'#5a513e');R(28,4,7,2,'#493c33')
if(fan){
for(let j=10;j>0;j--)disc(14,17,j,j,j%2?'#71684e':'#211d1b')
for(let j=0;j<4;j++){c.save();c.translate(14,17);c.rotate(j*.785);R(-10,0,20,1,'#251d1c');c.restore()}
disc(14,17,2,2,'#201b18')
for(let j=0;j<7;j++)R(26,12+j*2,9,1,'#332e26')
}else for(let j=0;j<8;j++){R(3,11+j*2,27,1,'#302a21');for(let k=0;k<5;k++)R(5+k*6,11+j*2,1,1,'#554e37')}
c.restore()}
let cushionAt=null
function descent(q){
let a=Math.max(0,q-4.3),d=Math.min(60,a),land=a-60
let fly=ease(d/1.4),drift=ease((d-1)/5),approach=ease((d-55)/5)
let squash=land<0?0:Math.sin(Math.min(1,land/.38)*Math.PI)*9+2*ease(land/.5)
let rebound=land<0?0:Math.sin(Math.PI*ease((land-.19)/.46))*5
if(d>0){
c.save();c.globalAlpha=fly
let shade=ease((d-8)/16)-ease((d-43)/13)
R(0,0,320,224,'rgba(20,20,30,'+(.68*shade)+')')
for(let layer=0;layer<3;layer++){
let pitch=65+layer*29,shift=d*(17+layer*24),base=Math.floor(shift/pitch)
for(let n=base-1;n<base+6;n++){
seed=1231+n*31+layer*813
let height=n*pitch-shift,xx=rand(414)-50+10*Math.sin(d*.29+n)
for(let i=0;i<82;i++){
let dx=rand(144)-72,v=Math.floor(height-Math.cos(dx/49)*rand(18))
R(xx+dx,v,rand(24)+4,rand(6)+1,i<40?'#ffffff16':'#3533460b')}}}
for(let i=0;i<84;i++){
let x=(i*127)%320,y=240-((d*(90+i%7*20)+i*71)%256)
R(x,y,1,1+i%6,i%2?'#ffffff70':'#33333348')}
c.restore()}
if(q>=64.02){
c.save();c.translate(188,Math.max(0,-land)*32)
let cx=-28,cy=176+squash
R(-80,198,84,26,'#282828');R(-80,198,84,3,'#888')
for(let i=0;i<6;i++)R(-78+i*14,202,1,22,'#444')
c.save();c.translate(cx,cy);c.scale(1+squash*.006,1-squash/22)
R(-44,6,88,12,'#3a3a3a');R(-42,3,85,17,'#626262');R(-39,0,79,21,'#888')
for(let j=-41;j<=41;j++){
let top=Math.round(4*(j/41)**4+Math.cos(j*.23)*.65)
R(j,top,1,11,'#c7c7c7');R(j,top,1,1,'#eee');R(j,top+10,1,1,'#494949');R(j,top+12,1,1,'#aaa')
if((j+40)%16===0){R(j,top+4,3,1,'#888');R(j,top+5,3,1,'#eee');R(j,top+13,1,5,'#666')}}
c.restore()
if(land>-.32)disc(-28,cy+1,10,2,'#10101070')
c.restore()}
let px=199-85*ease((q-1.65)/2.35)-44*fly+90*drift+Math.sin(d*.67)*6*drift*(1-approach)
let bend=3*Math.sin(Math.PI*ease((q-4)/.3))
let py=142-26*Math.sin(Math.PI*Math.min(1,d/1.45))-22*fly+5*Math.sin(d*1.45)*fly*(1-approach)+56*approach+squash-rebound
dir=q<1.35||d>2?0:1;walk=q>1.65&&q<4
let pause=t-start-4
if(pause>=0&&pause<5){
walk=false
dir=pause<1?1:pause<1.32?0:pause<1.64?2:pause<3.45?3:pause<3.78?2:pause<4.18?0:1
px+=3*(ease((pause-1.3)/.46)-ease((pause-3.45)/.6))
py+=Math.sin(pause*Math.PI/5)*1.15
}
if(d===0)disc(px,143,10,2,'#10101070')
c.save();c.translate(px,py);c.scale(1+bend*.025,1-bend*.04-squash*.012)
c.rotate((-.13*Math.sin(Math.PI*Math.min(1,d/2))+.09*Math.sin(d*.75)*fly)*(1-approach))
if(d>1&&land<0){
for(let side of [-1,1])for(let i=0;i<4;i++){
let len=(14+i*2)*fly*(1-approach)
pen('M'+side*6+' -18 q'+(side*7+Math.sin(d*4+i)*3)+' -4 '+(side*(6+i)+Math.sin(d*3+i)*3)+' '+(-len),'#291d2d',1.3)}}
doll(0,0);c.restore()}
function rooftop(q){
dusk()
let off=Math.floor(260*ease((q-4.64)/2.6)),pan=35+Math.floor(264*ease((q-4.3)/3.6))
c.save();c.translate(58+pan,-off)
R(0,0,198,1310,'#321821');R(3,0,192,1310,'#602931')
for(let j=Math.max(0,Math.floor(off/27)-1);j<Math.floor(off/27)+10;j++)for(let i=0;i<8;i++){
let u=3+i*24,v=j*27
seed=27+j*71+i
R(u,v,23,26,['#59242d','#60272e','#57232b'][rand(3)])
R(u,v,1,26,'#75383c');R(u,v,23,1,'#71323a')
for(let k=0;k<34;k++)R(u+rand(22),v+rand(26),2,1,rand(2)?'#ffffff08':'#10031b11')}
for(let j=0;j<9;j++){
let v=207+j*127
if(v<off-125||v>off+230)continue
let u=j%2?31:114
R(u,v,4,100,'#301720');R(u,v,2,100,'#857450');disc(u+1,v,4,4,'#857450')
condenser(u-37,v+31,true);condenser(u+6,v+31,false)
R(8,v+79,182,6,'#34121d');R(9,v+79,180,1,'#844550')}
if(off<195){
R(80,37,115,11,'#381620');R(80,36,115,4,'#782e3c')
condenser(88,3,true);condenser(142,3,false)
R(4,112,190,65,'#443f5b');R(4,112,190,4,'#2f263b')
seed=713
for(let i=0;i<630;i++)R(6+rand(178),116+rand(59),rand(11)+1,rand(3)+1,rand(2)?'#73648a33':'#251c3322')
R(48,59,68,56,'#221820');R(49,60,66,53,'#897951');R(51,62,62,50,'#07060a');R(82,62,2,50,'#655938');R(101,62,2,50,'#625538')
R(50,112,65,2,'#aa8e6c')
for(let u of [60,67]){R(u,119,5,5,'#2e1b27');R(u,118,5,3,'#91604c');R(u+1,118,3,2,'#392432')}
R(37,65,3,49,'#807554');disc(38,65,4,4,'#665636')
pen('M145 72 L139 113 L146 118','#32514a',3)
condenser(10,92,false);condenser(149,94,true)
for(let i of [126,177]){R(i-3,161,9,3,'#292136');R(i,134,2,28,'#92868b');R(i+1,134,1,28,'#312b38')}
R(126,137,52,2,'#292436');R(126,137,52,1,'#b0a4a2')

for(let u of [4,190])R(u,88,4,u===4?38:91,'#a26a65')
for(let u=7;u<192;u+=8){R(u,161,2,18,'#532936');R(u,161,1,18,'#ad736b')}
R(5,159,188,3,'#713c49');R(5,159,188,1,'#cc9180')
R(3,178,192,5,'#331822');R(3,178,192,2,'#a66461')
}
c.restore();descent(q);if(q>67)R(0,0,320,224,"rgba(0,0,0,"+ease((q-67)/1.5)+")")}
function frame(ms){
let under=!['home','enter','title','intro'].includes(state);repaint=null;document.querySelector('section').classList.toggle('under',under)

t=ms/1000;let dt=Math.min(.05,t-last);last=t;let q=t-start;mix(q);let scale=['stairs','dark','alarm','hunt','road','reunion','approach','question','unseal','battle','emerge','shell'].includes(state)?3:2
if(c.canvas.width!==320*scale){c.canvas.width=320*scale;c.canvas.height=224*scale;c.setTransform(scale,0,0,scale,0,0)}
seed=42;walk=false;R(0,0,320,224,B)
if(!match&&!done&&(state==='home'&&q>2||state==='hall')){
let dx=+(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),dy=+(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0),h=state==='hall'
walk=!!(dx||dy);if(walk){show();dir=dx<0?1:dx>0?2:dy<0?3:0}
let speed=dt*(running()?1.8:1)*(h?52:56)/(Math.hypot(dx,dy)||1)
let nx=Math.max(h?15:14,Math.min(h?305:498,x+dx*speed)),ny=Math.max(h?44:84,Math.min(h?220:324,y+dy*speed))
function solid(u,v){return !h&&[[0,107,0,108],[310,350,0,94],[434,510,118,160],[195,287,178,219],[90,150,206,245],[370,440,216,275]].some(([a,b,d,e])=>u>a&&u<b&&v>d&&v<e)}
if(!solid(nx,y))x=nx;if(!solid(x,ny))y=ny}
switch(state){
case 'home':case 'enter':home(q);break
case 'stairs':stairs(q);break
case 'intro':opening();break

case 'dark':cellar(dt);break
case 'alarm':alarm(q);break
case 'hunt':basement(q,dt);break
case 'road':road(q);break
case 'garden':hub(dt);break
case 'watch':watchRoom(dt);break
case 'line':lineRoom(dt);break
case 'shell':case 'emerge':strikeRoom(dt);break
case 'eclipse':
threads();watching(160,93,18+q*19,1);if(q>1.4)battle();break
case 'web':
threads()
for(let j=0;j<8;j++){
let u=26+j*38,v=45+Math.sin(q*6+j)*16
pen('M'+u+' 0 L'+u+' '+v+' L160 106','#aaa',1.6)}
receiver(160,109,.9);if(q>1.6)battle();break
case 'battle':encounter(q,dt);break
case 'reunion':road(10.4,true);break
case 'approach':case 'question':case 'unseal':threshold(q);break
case 'hall':hall();break
case 'room':memory();break
case 'still':hall();if(q>=10)L.textContent='Z / 화면 터치　건너뛰기';if(q>=65)leaveStill();break
case 'roof':
if(q<69.02){rooftop(q<4?q:q<9?4:q-5);break}
if(!cushionAt)cushionAt=t
if(t-cushionAt<.1){rooftop(64.02+t-cushionAt);break}
scene('end','');document.body.classList.add('finished');show('태아야, 태아야 왜 이리 동요하느냐\n어미의 마음을 알고 나니, 두려운 게냐?');R(0,0,320,224,'black');break
case 'end':R(0,0,320,224,'black');break}
if(!['roof','alarm','dark','hunt','hall','still'].includes(state)){let grad=c.createRadialGradient(160,112,48,160,112,193);grad.addColorStop(0,'#0000');grad.addColorStop(1,['stairs','road'].includes(state)?'#000000dd':'#030109dd');c.fillStyle=grad;c.fillRect(0,0,320,224)
seed=1+Math.floor(t*10);if(state!=='stairs'&&state!=='road')for(let i=0;i<800;i++)R(rand(320),rand(224),1,1,'#eeeeee0c')
}
if(match)drawPairs()
if(focusId>=0){repaint=null;closeView(focusId)}
if(under){
let w=c.canvas.width,h=c.canvas.height
if(mono.width!==w){mono.width=w;mono.height=h}
let ctx=mono.getContext('2d');ctx.drawImage(c.canvas,0,0)
c.save();c.resetTransform();c.filter='grayscale(100%)';c.drawImage(mono,0,0);c.restore()
if(repaint){c.save();if(state==='dark'&&lampsOut>=0)c.globalAlpha=1-ease((t-lampsOut-1.3)/.6)+ease((t-lampsOut-2.36)/1.05);if(state==='unseal')c.globalAlpha=1-ease((q-4.35)/.55);repaint();c.restore()}}
requestAnimationFrame(frame)}
requestAnimationFrame(frame)