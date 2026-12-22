(()=>{
'use strict';
const $=id=>document.getElementById(id),root=$('kingdom'),html=x=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])),clamp=(x,l,h)=>Math.max(l,Math.min(x,h)),floor=Math.floor,rand=()=>Math.random().toString(36).slice(2);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('qingya_demo_v1_'+k))??d}catch{return d}},write=(k,d)=>{try{localStorage.setItem('qingya_demo_v1_'+k,JSON.stringify(d));return true}catch{return false}};
const art=window.art||{day:'./day.webp',night:'./night.webp',rooms:'./rooms.webp'}
const H=['红羽书阁','青叶花房','蓝钟学堂','紫藤工坊','星灯广场'],F=['阅读写作','健康管理','学业求职','创作实践','管理席'],colors=['#bf503a','#1f8867','#3b67bd','#8750b1','#34578a'],quota=[3,1,1,1,0],seats=[3,1,1,1],doors=[[428,363],[1127,365],[365,812],[1164,803]],labelPos=[[377,167],[1168,170],[350,561],[1199,578]],centers=[[391,276,172,95],[1150,272,191,101],[354,702,185,110],[1181,701,177,109]];
const paths={quill:'M5 19c2-12 5-15 17-17-2 10-4 15-14 15M3 22 16 9m-6 5 0-4m4 2 4-1',book:'M12 6Q6 2 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9l4 1m6 0 4-1',mail:'M2 5H22V20H2ZM3 6l9 8 9-8M3 19l6-6m12 6-6-6',heart:'M12 21 3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z',chat:'M4 17Q2 15 2 11C2 0 22 0 22 11Q22 20 11 19L5 22Z M7 11h.1m4.9 0h.1m4.9 0h.1',cup:'M6 3h12v5q0 7-6 7T6 8ZM6 6H2q0 6 5 6m11-6h4q0 6-5 6M12 15v5m-5 1h10',folk:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2q0-5 8-5t8 5v2M18 5q5 3 0 6m2 3q3 1 3 5',home:'M2 11 12 2l10 9m-18-1v11h6v-7h4v7h6V10',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',moon:'M20 16A10 10 0 0 1 8 3a10 10 0 1 0 12 13Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',close:'M6 6l12 12M18 6 6 18',more:'M4 6h16M4 12h16M4 18h16',star:'M12 2l3 7 7 .5-5.5 5 1.7 7L12 18l-6.5 3.5 2-7-5.5-5L9 9Z',camera:'M2 7h5l2-3h6l2 3h5v13H2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',leaf:'M5 20Q-1 5 22 3q-1 19-17 15M2 22l13-12',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l5 3',paint:'M7 15 19 2q4 0 3 3L11 18M10 18C9 22 5 22 2 21c3-3 0-8 5-6Z',pin:'M12 22S4 13 4 9A8 8 0 1 1 20 9Q20 14 12 22M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0'}
function ic(k){return `<svg viewBox="0 0 24 24" class="ic ${k}" aria-hidden="true"><path d="${paths[k]||paths.star}"/></svg>`}
const symbol=i=>ic(['book','leaf','clock','paint','star'][i])
const looks=[['#442840','#784134','#3e7ee7','#1f367e'],['#79301e','#de7541','#dc3953','#89284b'],['#17334a','#286471','#35bda3','#13626a'],['#502c72','#a65daa','#965dd9','#50256f'],['#6b402c','#efb644','#fa9739','#99502e'],['#333259','#6673b3','#4e57ab','#252357']]
function avatar(l=0,actor=false){
const [a,b,c,d]=looks[l%6],long=l%2,hat=l%3===0
return `<svg viewBox="0 0 100 122" class="doll" aria-hidden="true" stroke="#382343" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6"><g class="body">
<path fill="${d}" d="M33 69Q31 90 16 98Q50 118 84 98Q70 93 68 69Z"/>
<g class="leg"><path fill="#563247" d="M36 95h12v18q-22 6-15-4l3-2Z"/><path stroke="#ffcb68" d="M36 104h10"/></g><g class="leg r"><path fill="#563247" d="M52 95h12l1 12q13 12-12 6Z"/><path stroke="#ffcb68" d="M54 104h10"/></g>
<path fill="${c}" d="M35 69h30l5 32Q50 108 30 101Z"/><path d="M48 80v19M34 98q16 5 32 0" fill="none" stroke="#ffdd83"/>
<g class="arm"><circle cx="25" cy="92" r="6" fill="#ffd59d"/><path d="M35 72q-13 3-15 16l12 5 8-12" fill="${c}"/></g>
<g class="arm r"><circle cx="76" cy="92" r="6" fill="#ffd59d"/><path d="M65 72q13 3 15 16l-12 5-8-12" fill="${c}"/></g>
<path d="M28 70l22 15 22-15-3 13-19 6-19-6Z" fill="#fff2cb"/><path d="m50 80 5 5-5 6-5-6Z" stroke-width="1.4" fill="#ffbd26"/>
<g class="head"><path fill="${a}" d="M18 60Q5 23 44 20Q89 15 84 59L${long?'91 85Q80 92 72 79L28 79Q17 92 9 85':'76 70 24 70'}Z"/>
<g class="face"><path fill="#ffce98" d="M24 54Q7 45 15 63l13 2m47-11q18-9 10 9l-12 2"/>
<path fill="#ffdda8" d="M20 49Q17 21 50 22T80 49Q82 78 50 78T20 49Z"/>
<path fill="${b}" d="M19 60Q2 34 26 21Q47 7 72 20L84 17l-3 9q14 12 1 34L66 40l-2 10-16-12Q36 51 28 50l4-9Z"/>
<path fill="none" stroke="#fff" opacity=".36" stroke-width="4" d="m24 37 7-5m7 0 3-2"/>
<g fill="#371f34" stroke="none" class="eyes"><ellipse cx="36" cy="58" rx="4" ry="6"/><ellipse cx="64" cy="58" rx="4" ry="6"/><circle cx="37" cy="56" r="1.7" fill="#fff"/><circle cx="65" cy="56" r="1.7" fill="#fff"/></g>
<g class="happyEyes" fill="none" stroke-width="3.1"><path d="M31 59q5-9 10 0M59 59q5-9 10 0"/><path d="M45 64h10q-4 12-10 0" fill="#ec7076" stroke-width="1.8"/></g><path stroke="#f39178" stroke-width="4" d="M26 64h6m36 0h6"/><path d="M46 65q4 5 8 0" fill="none" stroke-width="2"/>
</g>
${hat?`<path d="M13 34Q23 10 55 12L75 4 71 14Q88 13 87 35Q53 22 13 34Z" fill="${c}"/><path fill="${d}" d="M8 40q40-18 85-2l-3-8Q47 15 9 32Z"/><path fill="#fff6cd" d="M23 31Q8 16 17 5l6 6 4-4Q38 17 23 31Z"/>`:long?`<path d="M68 31q21-21 22 3L79 36q17 6 5 16Z" fill="${c}"/>`:`<path d="m32 24q-8-17 12-11l-4 4q18-12 21 1" fill="${b}"/>`}
<path d="m24 23 3 7 8 2-7 4-2 7-4-7-7-3 7-3Z" stroke-width="1.5" fill="#ffcf43"/>
</g>${actor?rigArt(c,d):''}</g></svg>`}
function btn(action,text,cls='soft',a=''){return `<button class="${cls}" data-a="${action}" ${a}>${text}</button>`}
const plate=(g)=>`<span class="badge" style="--c:${colors[g]}">${symbol(g)}${H[g]}</span>`


root.innerHTML=`<div id="field"><div id="scene"></div><div id="ring"></div><div id="sparks"></div><div id="town"></div><div id="actors"></div><div id="effects"></div></div>
<div id="hud"><button id="who" data-a="profile"></button><button id="where" data-a="time"></button><aside id="right"></aside></div>
<div id="assist"></div><div id="banners"></div><div id="joy"><em></em><em></em><em></em><em></em><strong id="stick"></strong></div>
<nav id="bar">${btn('rank',ic('cup')+'<span>星灯榜</span>','tool')}${btn('write',ic('quill')+'<span>去打卡</span>','main','id="write"')}${btn('box',ic('mail')+'<span>信箱</span>','tool','id="mail"')}</nav>
<div id="side">${btn('map',ic('map')+'<span>地图</span>','tool')}${btn('speak',ic('chat')+'<span>说话</span>','tool teal')}</div>
<div id="overlay" hidden><section id="panel" role="dialog" aria-modal="true"><header id="mh"></header><div id="inside"></div></section></div>
<div id="toast" role="status"></div>`
let data,me,ready=false,offset=0,day,world=[],room=0,view='',arg='',shown='',prevRoom=0,mode=read('mode','auto'),status=read('status','on'),timer=+read('timer',0),talk='',until=0,sky='',tabs=0,stopToast,filter=-1,muted=read('muted',[]),lastCard=0,pending=false,priorVisible='',invitation=null
let pos={x:768,y:506},prev={...pos},scale=1,offX=0,offY=0,W,Ht,speed=240,dx=0,dy=0,flip=false,back=false,press={},destination=[],joystick=null,walking=false,sleep=0,active=-1,mist=0
const seen=new Set(),dom=new Map(),scene=$('scene'),cx=x=>x*scale+offX,cy=y=>y*scale+offY,now=()=>Date.now()+offset,DAY=86400000,ymd=t=>new Date(t+28800000).toISOString().slice(0,10),cnTime=t=>new Date(t+28800000).toISOString().slice(11,16),addDays=(d,n)=>ymd(Date.parse(d)+n*DAY),week=d=>addDays(d,-((new Date(d).getUTCDay()+6)%7)),home=id=>person(id).g,person=id=>data.people.find(p=>p.id==id)||{id,name:'组员',g:4,look:0},card=(i,d=day)=>data.cards.find(c=>c.id===i&&c.d===d),isNight=()=>mode==='auto'?(+cnTime(now()).slice(0,2)>=18||+cnTime(now()).slice(0,2)<6):mode==='night',left=()=>Math.max(0,quota[me.g]-data.hearts.filter(h=>h.d===day&&h.id===me.id).length)
function toast(s){$('toast').textContent=s;$('toast').classList.add('up');clearTimeout(stopToast);stopToast=setTimeout(()=>$('toast').classList.remove('up'),2700)}
const guests=['小禾','小梨','星野','西柚','栗子','阿澈','白桃','远山','秋千','豆苗','一橙','小南']
const lines=['把今天读到的句子抄进手帐，第一篇小故事终于动笔啦。','重写了故事开头，让一封迷路的信先出场。','今天合上书，试着用自己的话讲了一遍。','沿河慢跑了一圈，刚好看到晚霞。','把屋顶画成了蓝紫色，明天再加一点星光。','今天重新做对了三道错题。','读完最后一章，准备写一封给作者的信。','整理了这一周的笔记。','今天画完了第一张海报。','今天早点睡，明早出去散步。','背下了 20 个新单词。','留了一小时给自己喜欢的书。']
function lamps(){
 if(!me)return
 const lit=[0,0,0,0];for(const c of data.cards)if(c.d===day&&home(c.id)<4)lit[home(c.id)]++
 const totals=[0,1,2,3].map(g=>data.people.filter(p=>p.g===g).length)
 for(const [i,v] of lit.entries())if(!room&&$('town').children[i]){
 const el=$('town').children[i];el.classList.toggle('lit',!!v);el.classList.toggle('fullLamp',v>=totals[i])
 }
 return {lit,totals}
}
function sparkle(){
 const el=document.createElement('div');el.className='burst'
 el.innerHTML=Array.from({length:20},(_,i)=>'<b style="--x:'+Math.round(Math.cos(i*1.885)*155)+'px;--y:'+Math.round(Math.sin(i*1.885)*190)+'px;animation-delay:'+i*.016+'s">✦</b>').join('')
 root.append(el);setTimeout(()=>el.remove(),1650)
}
function trial(){
 let x=read('trial',null)
 if(!x)x={people:guests.map((name,i)=>({name,id:i,look:i%6,g:[0,0,0,1,3,2,0,0,3,1,2,0][i]})),cards:[],hearts:[],replies:[],flags:[]}
 x.me=x.people[0]
 for(let n=0;n<8;n++){
  const d=ymd(now()-n*DAY)
  if(x.cards.some(c=>c.d===d&&c.id===1))continue
  for(let id=1;id<guests.length;id++){
   const k=d+'_'+id
   const t=Math.max(Date.parse(d)-28800000,now()-n*DAY-id*230000)
   x.cards.push({key:k,d,id,body:lines[(n?((id+n)%lines.length):id)],photos:[],at:t})
   if(n)for(let j=1;j<=1+(id*n)%6;j++)x.replies.push({card:k,id:1+(id+j)%11,at:t,body:'为你加油！',key:rand()})
  }
 }
 return x
}
const fake=[[1,624,491],[3,848,407],[4,911,546],[5,515,475],[2,953,612],[6,728,654],[7,550,663]]
function demos(){
 return fake.map(([id,x,y],i)=>({id,x,y,room:0,status:i===3?'focus':'on',at:now()})).concat([0,1,2,3].map((n)=>({id:[11,9,10,8][n],room:n+1,x:595,y:602,status:'on',at:now()})))
}
function reset(a){
 draft='';photos=[];draftDay='';talk='';until=0;invitation=null;waveBack=null;waves.clear();performances.clear();seen.clear()
 data=a;me=data.me;day=ymd(now());world=demos();ready=true
 muted=read('muted'+('demo'),[]);status=read('status'+('demo'),'on')
 timer=read('timer'+('demo'),0);if(timer>now())setTimer(timer,read('studyBuddy',null));$('kingdom').classList.add('ready')
 setRoom(0,768,501);hud();if(!read('help1',false)){showHint();write('help1',true)}
}
function showHint(){
 $('assist').innerHTML=btn('hint','拖动摇杆走路　·　点身边的伙伴互动','hint')
 setTimeout(()=>{if($('assist').querySelector('.hint'))$('assist').innerHTML=''},5600)
}
function hud(){
 if(!me)return
 lamps();const count=world.filter(p=>p.id!==me.id).length+ +(status!=='hide')
 $('who').innerHTML=`<i>${avatar(me.look)}</i><div><b>${html(me.name)}</b><small>${quota[me.g]?Array.from({length:quota[me.g]},(_,i)=>`<span style="opacity:${i<left()?1:.28}">${ic('heart')}</span>`).join(''):'管理席'}<u>试玩</u></small></div>`
 $('where').innerHTML=`${ic(isNight()?'moon':'sun')}<b>${room?H[room-1]:'星灯广场'}</b>`
 $('right').innerHTML=btn('online',`<i class="dot"></i>${count}<span> 角色</span>`,'online','aria-label="试玩伙伴"')+btn('menu',ic('more'),'round','aria-label="菜单"')
 const action=room?'打卡墙':me.g===4?'查打卡':card(me.id)?'看打卡':'去打卡'
 $('write').innerHTML=ic(room||card(me.id)?'book':'quill')+'<span>'+action+'</span>'
 $('mail').classList.toggle('new',!!letters().find(z=>z.at>read('lastMail'+me.id,0)))
 updateScenery()
}
function updateScenery(){
 const n=isNight()?'night':'day'
 const val=room+'-'+n
 if(sky===val)return
 sky=val;root.classList.toggle('dark',n==='night')
 scene.style.backgroundImage=`url("${art[room?'rooms':n]}")`
 scene.style.backgroundSize=room?'200% 200%':'100% 100%'
 scene.style.backgroundPosition=room?((room-1)%2*100)+'% '+floor((room-1)/2)*100+'%':'center'
 scene.style.filter=room&&n==='night'?'brightness(.82) saturate(1.1)':'none'
 for(let i=0,s='';i<=28;i++){
  if(i===28){$('sparks').innerHTML=s;break}
  s+=`<i style="left:${(i*43+3)%100}%;top:${(i*17+11)%100}%;animation-delay:-${i*1.7}s"></i>`
 }
}
function setRoom(r,x,y){
 if(r!==room){invitation=null;waveBack=null;waves.clear();performances.clear();banner()}
 room=r;destination=[];pos={x,y};prev={x,y};flip=back=false;active=-1;$('assist').innerHTML='';dom.clear();$('actors').innerHTML='';priorVisible='';sky=''
 $('town').innerHTML=room?btn('exit',ic('home')+' 回广场','label door out'):H.slice(0,4).map((n,i)=>btn('go:'+i,`<i>${symbol(i)}</i><b>${n}</b>${me.g===i?'<small>家</small>':''}`,'label','style="--c:'+colors[i]+'"')).join('')
 root.classList.toggle('indoors',!!r)
 hud();camera();
}
function enter(i){
 if(i===4)return setRoom(0,768,490)
 setRoom(i+1,768,779);toast(H[i]+'　'+F[i]+(me.g===i?' · 我的家':' · 串门中'))
}
function camera(){
 W=root.clientWidth;Ht=root.clientHeight
 let ww=room?1100:1536,hh=room?1100:1024
 scale=Math.max(W/ww,Ht/hh,Math.min(.82,W/650))
 let tx=room?(pos.x-768)*.715+550:pos.x,ty=room?pos.y*1.074:pos.y
 offX=clamp(W*.5-tx*scale,W-ww*scale,0);offY=clamp(Ht*.55-ty*scale,Ht-hh*scale,0)
 scene.style.width=ww*scale+"px";scene.style.height=hh*scale+"px";scene.style.transform="translate3d("+offX+"px,"+offY+"px,0)"
 if(room){offX+=(550-768*.715)*scale}
 const items=$('town').children
 for(let i=0;i<items.length;i++){
 const el=items[i],lx=room?W/2:cx(labelPos[i][0]),ly=room?Ht-154:cy(labelPos[i][1])
 const mobile=W<670&&Ht>W,narrow=W<580
 let x=lx,y=ly,edge=false
 if(!room){
 if(mobile){
 edge=lx<45||lx>W-45
 x=clamp(lx,58,W-58);y=clamp(ly+(i>1&&edge?65:0),115,Ht-200)
 }else{
 edge=lx<-40||lx>W+40
 x=clamp(lx,narrow?53:77,W-(narrow?53:77));y=clamp(ly,86,Ht-113)
 }
 if(edge&&Math.abs(x-cx(pos.x))<85&&Math.abs(y-cy(pos.y))<115)y-=65
 }
 el.style.left=x+'px';el.style.top=y+'px';el.classList.toggle('edge',edge)
 }
}
const locationOf=p=>room?[cx(.715*p.x),cy(1.074*p.y)]:[cx(p.x),cy(p.y)]


const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),valid=(x,y)=>room?(y>=468&&y<910&&x>=192&&x<=1344):(x>78&&x<1460&&y>153&&y<951&&!centers.some(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<1)&&!(y<330&&(x<155||x>1380)))
function point(x,y,cb){
 if(!valid(x,y)){let found=false;for(let r=8;r<=400&&!found;r+=8)for(let k=0;k<32;k++){const nx=x+r*Math.cos(k*.19635),ny=y+r*Math.sin(k*.19635);if(valid(nx,ny)){x=nx;y=ny;found=true;break}}if(!found)return}
 const steps=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]
 const q=[{...pos,parent:null}],known=new Set()
 let end
 for(let i=0;i<q.length;i++){
 const p=q[i];if(Math.hypot(p.x-x,p.y-y)<23){end=p;break}
 const nxt=[]
 for(const [a,b] of steps){
 const nx=p.x+a*16,ny=p.y+b*16,k=Math.round(ny)*2048+Math.round(nx)
 if(known.has(k)||!valid(nx,ny))continue;known.add(k);nxt.push({x:nx,y:ny,parent:p})
 }q.push(...nxt.sort((a,b)=>dist(a,{x,y})-dist(b,{x,y})))
 }
 destination=[{x,y,cb}];while(end?.parent){destination.unshift(end);end=end.parent}
 const ring=$('ring');ring.classList.remove('go');void ring.offsetHeight;ring.classList.add('go')
}
function moveDoor(g){if(room)enter(g);else point(...doors[g],()=>enter(g))}
// 双人动作共用事件时钟。所有手部关节坐标均在角色的 100 × 122 画布内。
const waves=new Map(),performances=new Map()
let waveBack=null,activePair=null,poseCamera=0
const unit=x=>clamp(x,0,1),smooth=x=>{const a=unit(x);return a*a*(3-2*a)},mix=(a,b,x)=>a+(b-a)*x
const ramp=(t,a,b)=>smooth((t-a)/(b-a)),roundTrip=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d))
const motionLength=k=>k==='dance'?5720:k==='clap'?3940:3500
function rigArt(c,d){
 const limb=side=>`<g class="joint" ${side?'':'transform="translate(100 0) scale(-1 1)"'}>
 <path stroke="#382343" fill="none" stroke-width="14"/><path stroke="${c}" fill="none" stroke-width="9.6"/><path stroke="#ffe390" stroke-width="3.4" fill="none"/>
 <g stroke-width="1.85"><path fill="#ffdda8" d="M-5 4Q-9-1-9-3Q-9-6-6-5L-4-3L-4-10Q-3-13-1-10L0-12Q2-14 3-10Q6-12 6-7Q9-9 8-4L7 1Q6 6 3 7Q-2 9-5 4Z"/><path d="M-1-9v4M3-9v4M6-6v3" fill="none" stroke-width="1.1" stroke="#c87554"/></g>
 </g>`
 return `<g class="rig">${limb(false)}${limb(true)}</g>
 <g class="seated" stroke-width="2.5">
 <path d="M29 97Q8 98 15 109Q21 117 51 112Q82 116 86 108Q89 98 71 97Z" fill="${d}"/>
 <path fill="#663b47" d="M46 105l-13 4q-4 8 10 6l13-4 11 3q10-2 2-8l-10-1Z"/>
 <g class="volume"><path fill="#386576" d="M18 85Q34 82 50 88Q68 82 82 85L78 107Q60 105 50 110Q37 105 22 107Z"/>
 <path fill="#fff3c9" d="M21 80q17-3 29 6q14-9 29-6l-4 22q-13-2-25 4q-14-6-25-4Z"/>
 <path stroke="#d39449" stroke-width="1.7" fill="none" d="M50 86v19M29 86l14 3m-13 2 13 3m-12 2 9 2m18-9 12-3m-12 8 11-3m-11 7 9-2"/>
 <path class="leafTurn" d="M50 86Q67 78 76 81L73 101Q60 101 50 106Z" fill="#fffbe4" stroke="#c59954" stroke-width="1"/>
 <path fill="#ffda9b" d="M25 93q-11-4-10 4q1 9 11 6q5-4-1-10ZM75 93q11-4 10 4q-1 9-11 6q-5-4 1-10Z"/>
 <path fill="#db523c" d="M56 104l5-1v9l-3-2-2 3Z" stroke-width="1.1"/></g></g>`
}
function rigFor(el){
 const fig=el.children[1],find=s=>fig.querySelector(s)
 return {el,fig,head:find('.head'),face:find('.face'),body:find('.body'),shadow:el.firstChild,eyes:find('.eyes'),rig:find('.rig'),arms:[...fig.querySelectorAll('.joint')].map(g=>g.children),book:find('.volume'),page:find('.leafTurn'),feet:[find('.leg'),find('.leg.r')],mode:''}
}
function palm(rig,idx,x,y,rot,bend=0){
 // 肘关节弯曲，袖口始终指向手腕。
 const nodes=rig.arms[idx],rad=rot*Math.PI/180
 const wx=x-4*Math.sin(rad),wy=y+4*Math.cos(rad)
 const ex=(66+wx)*.5+4+bend,ey=(79+wy)*.5+5
 const line=`M66 79Q${ex} ${ey} ${wx} ${wy}`
 nodes[0].setAttribute('d',line);nodes[1].setAttribute('d',line)
 const q=Math.atan2(wy-ey,wx-ex),u=Math.sin(q)*4.5,v=Math.cos(q)*4.5
 const ax=wx-4*Math.cos(q),ay=wy-4*Math.sin(q)
 nodes[2].setAttribute('d',`M${ax-u} ${ay+v}L${ax+u} ${ay-v}`)
 nodes[3].setAttribute('transform',`translate(${x} ${y}) rotate(${rot})`)
}
function pose(r,action,t,side=1){
 if(!action&&!r.mode)return
 const f=r.fig
 if(action!==r.mode){
  r.mode=action
  if(action)r.el.dataset.pose=action;else delete r.el.dataset.pose
  f.classList.remove('twirl');for(const foot of r.feet)foot.removeAttribute('transform')
  f.classList.toggle('posed',!!action);f.classList.toggle('reading',action==='read')
  if(!action){
   for(const g of [r.body,r.head,r.face,r.arms[0][3],r.arms[1][3]])g.removeAttribute('transform')
   f.classList.remove('cheer');r.shadow.style.transform='';r.el.style.removeProperty('--lift');return
  }
 }
 let leap=0,lean=0,tip=0,turn=0,joy=false,spin=1,dx=0
 let swing=0,dip=0
 const wave=Math.sin(t*.0063),rest=[77,92,155],left=[...rest],right=[...rest]
 if(action==='wave'||action==='waiting'){
  const w=action==='wave',a=w?roundTrip(t,0,380,2090,2520):ramp(t,0,350)
  const shake=w?Math.sin(t*.017):Math.sin(t*.004)*.45
  turn=a*3;lean=-4*a;tip=(6+wave*3)*a;leap=w?Math.max(0,Math.sin(t*.009))*4*a:0
  right.splice(0,3,mix(77,96+shake*6,a),mix(92,55+Math.abs(shake)*4,a),mix(155,16+shake*25,a),3)
  left.splice(0,3,77+a*4,92-a*3,154-a*10)
  joy=a>.6
 }else if(action==='clap'){
  const load=roundTrip(t,0,230,240,410),raise=roundTrip(t,110,590,960,1390)
  const contact=roundTrip(t,325,640,910,1180)
  const lift=unit((t-245)/1020)
  leap=4*lift*(1-lift)*27-6*load-4*roundTrip(t,1210,1310,1350,1520)
  swing=-15*contact;dip=4*load+6*contact
  dx=4*contact;turn=4*raise;tip=-7*raise+6*load;joy=t>500&&t<1630
  right.splice(0,3,77+raise*10+contact*5,92-raise*31-contact*13,155-raise*134-contact*21,2*raise)
  left.splice(0,3,77+16*raise,92-16*raise,155-51*raise)
  if(t>1380){const a=roundTrip(t,1380,1570,1600,1870);leap+=7*a;tip+=6*a}
 }else if(action==='dance'){
  const envelope=roundTrip(t,0,240,3520,3900)
  const p=t/485*Math.PI,bounce=Math.abs(Math.sin(p)),beat=Math.sin(p)
  const clap=Math.max(0,Math.cos(p*2)),twirl=ramp(t,1530,2360)
  spin=twirl===0||twirl===1?1:Math.cos(2*Math.PI*twirl)
  if(Math.abs(spin)<.09)spin=spin<0?-.09:.09
  lean=beat*11*envelope;tip=-beat*7*envelope
  leap=(bounce*13+roundTrip(t,1680,1890,1990,2300)*13-clap*2)*envelope
  joy=envelope>.6&&bounce>.37
  swing=beat*27*envelope;dip=Math.abs(beat)*4*envelope;f.classList.toggle('twirl',spin<0)
  const b=beat*envelope
  left.splice(0,3,77+envelope*16,92-24*envelope-20*b,155-90*envelope-39*b)
  right.splice(0,3,77+envelope*16,92-24*envelope+20*b,155-90*envelope+39*b)
 }else if(action==='read'){
  const phase=t%4000
  leap=-1.5;tip=2.5+Math.sin(t*.003)*2;turn=1+Math.sin(t*.0028)*2.4
  r.page.setAttribute('transform','translate(50 0) scale('+Math.cos(ramp(phase,2770,3610)*Math.PI)+' 1) translate(-50 0)')
  r.page.style.opacity=String(roundTrip(phase,2650,2780,3580,3710))
  r.book.setAttribute('transform','translate(0 '+(Math.sin(t*.003)*1.5)+')')
 }
 if(action!=='read'){palm(r,0,...left);palm(r,1,...right)}
 if(action==='dance'||action==='clap')r.feet.forEach((leg,k)=>{const s=k?1:-1;leg.setAttribute('transform','translate(0 '+(-dip-Math.max(0,s*swing*.21))+') rotate('+(swing-s*dip)+' '+(k?58:42)+' 98)')})
 f.classList.toggle('cheer',joy)
 r.body.setAttribute('transform',`translate(${50+dx} ${114-leap}) rotate(${lean}) scale(${spin} 1) translate(-50 -114)`)
 r.head.setAttribute('transform',`translate(0 ${action==='read'?3:0}) rotate(${tip} 50 68)`)
 r.face.setAttribute('transform',`translate(${turn} ${action==='read'?2.2:0})`)
 r.shadow.style.transform=`scale(${1-Math.max(leap,0)/68})`
 r.el.style.setProperty('--lift',Math.round(Math.max(leap,0)*parseFloat(r.el.style.width)/100)+'px')
}


const pairHas=(a,i)=>a.sender===i||a.target===i
function choreography(){
 const t=now(),here=new Map()
 activePair=null
 for(const [k,z] of performances){
  const elapsed=t-z.start
  if(elapsed>motionLength(z.kind)){performances.delete(k);continue}
  if(z.room!==room||elapsed<0||muted.some(i=>pairHas(z,i)))continue
  const first=locationOf({x:z.a[0],y:z.a[1]}),second=locationOf({x:z.b[0],y:z.b[1]})
  const own=pairHas(z,me.id),size=Ht<541&&W>Ht?64:clamp(scale*100,70,116)
  const e=roundTrip(elapsed,0,900,motionLength(z.kind)-880,motionLength(z.kind))
  let midX=clamp((first[0]+second[0])*.5,own?size*1.14:-200,own?W-size*1.14:W+200)
  let midY=clamp((first[1]+second[1])*.5,own?Math.min(Ht*.63,145+size):0,own?Ht-115:Ht)
  if(!own){
   const [mx,my]=locationOf(pos)
   if(!z.viewOffset){
    let u=0,v=0
    if(Math.abs(midX-mx)<size*1.62&&Math.abs(midY-my)<size*1.37){
     const side=mx>W/2?-1:1
     if(Math.max(W-mx,mx)>size*3.15)u=mx+side*size*1.93-midX
     else v=my+(my>size*3.1+68?-1:1)*size*1.64-midY
    }
    z.viewOffset=[u,v]
   }
   midX+=z.viewOffset[0];midY+=z.viewOffset[1]
  }
  const aLeft=z.a[0]<=z.b[0],p={...z,e,midX,midY,elapsed,size,own}
  if(own)activePair=p
  for(const [id,side,origin] of [[z.sender,aLeft?-1:1,first],[z.target,aLeft?1:-1,second]]){
   here.set(id,{p,side,origin})
  }
 }
 const field=$('field'),c=activePair
 if(c){
  const maxZoom=clamp(Math.min(W/(c.size*2.94),Ht/(c.size*3.5)),1,1.78)
  const zoom=mix(1,maxZoom,c.e)
  const X=clamp(c.e*(W*.5-c.midX*maxZoom),W*(1-zoom),0),Y=clamp(c.e*(Ht*.51+c.size*maxZoom*.53-c.midY*maxZoom),Ht*(1-zoom),0)
  field.style.transform='translate('+X+'px,'+Y+'px) scale('+zoom+')'
  if(!poseCamera){manual();release();root.classList.add('duet')}
  poseCamera=1
 }else if(poseCamera){
  field.style.transform='';root.classList.remove('duet');poseCamera=0
 }
 return here
}
function effects(pair){
 const node=$('effects')
 if(!pair){if(node.dataset.fx){node.innerHTML='';node.dataset.fx=''}return}
 const {midX,midY,size,kind,elapsed,key}=pair,t=elapsed-900
 if(node.dataset.fx!==key){
  node.dataset.fx=key
  if(kind==='clap'){
   node.innerHTML=`<svg viewBox="-66 -66 132 132" class="blast"><circle class="ripple" r="25" stroke="#fffabe" fill="none" stroke-width="2.3"/><g class="rays">${Array.from({length:12},(_,i)=>`<path d="M0 -24L${i%2?2:3} -36L0 -${i%2?43:60}L-3 -37Z" fill="${i%2?'white':'#ffcd37'}" transform="rotate(${i*30})"/>`).join('')}</g><path class="flash" fill="#fffbd7" stroke="#ffae13" stroke-width="2" d="M0 -23L6 -7L20 -3L7 5L2 22L-5 6L-21 1L-6 -6Z"/></svg>`
  }else if(kind==='dance')node.innerHTML=Array.from({length:9},(_,i)=>`<b style="color:${['#ffdf57','#95f9ff','#ffa2c9'][i%3]}">${i%2?'♪':'♫'}</b>`).join('')
  else node.innerHTML=''
 }
 node.style.left=midX+'px';node.style.top=midY-size*.96+'px'
 node.style.width=size*1.26+'px'
 if(kind==='clap'){
  const a=unit((t-645)/740),g=node.firstChild
  g.style.opacity=String(roundTrip(a,0,.06,.49,1))
  g.children[0].setAttribute('r',String(9+52*Math.sqrt(a)))
  g.children[1].setAttribute('transform','scale('+(.22+.92*Math.sqrt(a))+')')
  g.children[2].setAttribute('transform','rotate('+(a*60)+') scale('+(.03+.55*roundTrip(a,0,.12,.19,.44))+')')
  if(a>0&&a<.44&&pair.own&&!node.dataset['hit'+pair.sender+pair.target]){node.dataset['hit'+pair.sender+pair.target]='1';if(navigator.vibrate)navigator.vibrate(22)}
  if(a===1)delete node.dataset['hit'+pair.sender+pair.target]
 }else if(kind==='dance'){
  Array.from(node.children).forEach((n,i)=>{
   const u=unit((t-i*350)/1130),x=(i%2?1:-1)*size*(1.14+.15*Math.sin(u*7))
   n.style.opacity=String(roundTrip(u,0,.2,.72,1))
   n.style.transform='translate('+x+'px,'+((.5-u*1.45)*size)+'px) rotate('+((u-.4)*70)+'deg)'
  })
 }
}
function drawPeople(t,duets){
 const instant=now(),inPair=activePair
 const prominent=p=>inPair&&pairHas(inPair,p.id)?3:invitation&&pairHas(invitation,p.id)?2:waves.get(p.id)?.target===me.id&&instant-waves.get(p.id).start<2600?1:0
 const others=world.filter(p=>p.id!==me.id&&p.room===room&&p.status!=='hide').sort((a,b)=>prominent(b)-prominent(a)||dist(pos,a)-dist(pos,b)||a.id-b.id).slice(0,3)
 const players=[{id:me.id,...pos,flip,say:talk,until},...others]
 const keys=players.map(p=>p.id),occupied=[]
 for(const [id,obj] of dom){if(!keys.includes(id)){obj.el.remove();dom.delete(id)}}
 for(const p of players){
  const user=person(p.id),mine=p.id===me.id,duo=duets.get(p.id)
  if(!dom.has(p.id)||dom.get(p.id).look!==user.look){
   dom.get(p.id)?.el.remove()
   const el=document.createElement('button');el.className='actor'+(mine?' mine':'');el.dataset.a=mine?'profile':'peer:'+p.id
   el.setAttribute('aria-label',mine?'我的角色':'和'+user.name+'互动')
   el.innerHTML=`<div class="shadow"></div><div class="figure">${avatar(user.look,true)}</div><span class="nick">${html(user.name)}</span><div class="bubble"></div>`
   $('actors').append(el);dom.set(p.id,{el,rig:rigFor(el),look:user.look,x:p.x,y:p.y})
  }
  const obj=dom.get(p.id),el=obj.el
  let tx=p.x,ty=p.y
  if(!mine&&p.status!=='focus'){tx+=Math.sin(t*.00062+p.id*21)*22;ty+=Math.cos(t*.00077+p.id*5)*10}
  let delta=Math.hypot(tx-obj.x,ty-obj.y)
  if(mine||delta>340){obj.x=tx;obj.y=ty}else{obj.x+=(tx-obj.x)*.095;obj.y+=(ty-obj.y)*.095}
  let [x,y]=locationOf(obj)
  let size=(Ht<541&&W>Ht?64:clamp(scale*100,70,116))*(mine?1:.91)
  let faceLeft=mine?flip:tx<p.x,moving=mine?walking:delta>2,mode='',phase=0
  if(!duo){
   if(!mine)for(const pair of performances.values()){
    const d=duets.get(pair.sender)?.p
    if(d&&!d.own&&Math.abs(x-d.midX)<d.size*1.53&&Math.abs(y-d.midY)<d.size*1.44)y=mix(y,d.midY+(d.midY>Ht*.55?-1:1)*d.size*1.55,d.e)
   }
   for(let i=0;i<4;i++){
    if(!occupied.some(([l,h])=>Math.abs(x-l)<size*.7&&Math.abs(y-h)<size*.75))break
    x+=(i%2?1:-1)*size*(1+i)*.82
   }
  }
  if(duo){
   const {p:a,side,origin}=duo,local=a.elapsed-900
   size=mix(size,a.size,a.e)
   const span=a.kind==='clap'?.52:a.kind==='dance'?.72+.075*Math.sin(local*.0065):.54
   x=mix(origin[0],a.midX+side*span*a.size,a.e);y=mix(origin[1],a.midY,a.e)
   faceLeft=side>0;moving=a.e<.995
   if(!moving){mode=a.kind==='invite'?'read':a.kind;phase=Math.max(0,local)}
  }else{
   const wave=waves.get(p.id),w=wave?instant-wave.start:9999
   if(w>=0&&w<2520){
    mode='wave';phase=w
    const target=wave.target===me.id?pos:world.find(q=>q.id===wave.target)
    if(target)faceLeft=target.x<p.x
   }else if(invitation?.sender===p.id&&invitation.kind==='clap'){
    mode='waiting';phase=instant-invitation.at
    const to=invitation.target===me.id?pos:world.find(q=>q.id===invitation.target)
    if(to)faceLeft=to.x<p.x
   }else if((mine?timer>instant:p.status==='focus')&&!moving){mode='read';phase=instant%8000}
  }
  occupied.push([x,y]);el.classList.toggle('partner',!!duo?.p.own)
  el.style.transform=`translate3d(${(x-size*.5).toFixed(2)}px,${(y-size*1.18).toFixed(2)}px,0)`
  el.style.width=size+'px';el.style.zIndex=String((duo?.p.own?2000:0)+Math.max(1,Math.round(y)))
  const fig=el.children[1];fig.classList.toggle('flip',faceLeft)
  fig.classList.toggle('moving',moving&&!mode);fig.classList.toggle('back',!!(mine&&back&&!mode))
  pose(obj.rig,mode,phase)
  const msg=duo||mode==='read'?'':(!muted.includes(p.id)&&p.until>instant?p.say:'')||((mine?timer>instant:p.status==='focus')?'专注中':'')
  if(el.lastChild.textContent!==msg)el.lastChild.textContent=msg
 }
 const other=[...duets.values()].find(o=>keys.includes(o.p.sender)&&keys.includes(o.p.target))?.p
 effects(activePair||other)
}


function step(t){
 requestAnimationFrame(step);if(!ready||document.hidden)return
 const duets=choreography()
 if(activePair){if(joystick!==null||dx||dy||Object.keys(press).length)release();destination=[]}
 const dt=Math.min(.045,(t-(sleep||t))/1000);sleep=t
 let u=dx+ +(press.ArrowRight||press.d||0)- +(press.ArrowLeft||press.a||0),v=dy+ +(press.ArrowDown||press.s||0)- +(press.ArrowUp||press.w||0)
 if(u||v)destination=[]
 let len=Math.hypot(u,v)
 if(destination.length&&!view){
 const p=destination[0];u=p.x-pos.x;v=p.y-pos.y;len=Math.hypot(u,v)
 if(len<dt*speed+1){pos.x=p.x;pos.y=p.y;destination.shift();p.cb?.();len=0}
 }
 walking=!!(len&&!view)||!!destination.length
 if(len&&!view){
 const mx=u/len*speed*dt,my=v/len*speed*dt
 if(valid(pos.x+mx,pos.y+my)){pos.x+=mx;pos.y+=my}
 else if(valid(pos.x+mx,pos.y))pos.x+=mx
 else if(valid(pos.x,pos.y+my))pos.y+=my
 else destination=[]
 if(Math.abs(u)>.05)flip=u<0
 back=v<-Math.abs(u)
 }
 if(dist(prev,pos)>.05||W!==root.clientWidth||Ht!==root.clientHeight){camera();prev={...pos}}
 if(destination.length){const [x,y]=locationOf(destination.at(-1));$('ring').style.left=x+'px';$('ring').style.top=y+'px'}else $('ring').classList.remove('go')
 let near=room?-1:doors.findIndex(([x,y])=>Math.hypot(pos.x-x,pos.y-y)<85)
 if(near!==active){active=near;$('assist').innerHTML=near<0?'':btn('enter:'+near,'进入'+H[near],'primary')}
 drawPeople(t,duets)
}
function manual(){destination=[];if($('assist').querySelector('.hint'))$('assist').innerHTML=''}
$('field').onpointerdown=e=>{
 if(!ready||view||activePair||e.target.closest('button'))return
 manual()
 let x=(e.clientX-offX)/scale,y=(e.clientY-offY)/scale
 if(room){x/=.715;y/=1.074}
 if(!room){
 const g=centers.findIndex(([a,b,w,h])=>Math.abs(x-a)<w&&y>b-h*1.6&&y<b+h)
 if(g>=0)return moveDoor(g)
 }
 point(x,y)
}
const joy=$('joy')
function steer(e){
 if(joystick!==e.pointerId)return
 const r=joy.getBoundingClientRect(),u=e.clientX-r.left-r.width/2,v=e.clientY-r.top-r.height/2,len=Math.hypot(u,v)
 dx=len>4?u/len:0;dy=len>4?v/len:0
 $('stick').style.transform='translate('+dx*Math.min(len,r.width*.32)+'px,'+dy*Math.min(len,r.width*.32)+'px)'
}
function release(){joystick=null;dx=dy=0;$('stick').style.transform='';press={}}
joy.onpointerdown=e=>{manual();joystick=e.pointerId;joy.setPointerCapture(joystick);steer(e)}
joy.onpointermove=steer;joy.onpointerup=joy.onpointercancel=joy.onlostpointercapture=release
window.addEventListener('keydown',e=>{if(e.key==='Escape')hide();if(!view&&!e.metaKey&&!e.ctrlKey)press[e.key]=true})
window.addEventListener('keyup',e=>delete press[e.key])
window.addEventListener('blur',release)
function panel(title,code,v,id=''){
 if(view!==v){$('toast').classList.remove('up');root.querySelectorAll('.burst').forEach(b=>b.remove())}
 release();manual();view=v;arg=id
 $('mh').innerHTML=`<h2>${html(title)}</h2>${btn('hide',ic('close'),'close','aria-label="关闭"')}`
 $('inside').innerHTML=code;$('inside').scrollTop=0;$('overlay').hidden=false
}
function hide(){if(view)$('toast').classList.remove('up');view='';arg='';$('overlay').hidden=true;$('inside').innerHTML=''}
$('overlay').onpointerdown=e=>{if(e.target===$('overlay'))hide()}
const groupButtons=()=>H.slice(0,4).map((n,i)=>btn('go:'+i,plate(i)+'<small>'+F[i]+(i===me.g?' · 我家':'')+'</small>','homebtn')).join('')
const photoUrl=url=>/^data:image\/jpeg;base64,[\w+/=]+$/.test(url)?url:''
function mini(p,desc='',actions=''){return `<div class="row"><i class="port" style="--c:${colors[p.g]}">${avatar(p.look)}</i><div class="title"><b>${html(p.name)}</b><small>${desc||H[p.g]}</small></div>${actions}</div>`}
let photos=[],draft='',draftDay='',chosenG=0
function compose(){
 if(me.g===4)return summary()
 if(!room||room!==me.g+1)enter(me.g)
 const saved=card(me.id)
 if(draftDay!==day){draft=saved?.body||'';photos=[...saved?.photos||[]];draftDay=day}
 const prompts=[['今天读到','我写下了','我想分享'],['我运动了','今天吃了','今天的作息'],['我学会了','今天完成','还有个疑问'],['今天做了','灵感来自','想听听建议']][me.g]
 panel(saved?'更新今日明信片':'寄一张明信片',`<div class="line">${plate(me.g)}<small>${day}</small></div>
 <div class="chips">${prompts.map(q=>btn('seed:'+q,q,'chip')).join('')}</div>
 <textarea id="body" maxlength="500" placeholder="写下今天的一小步…">${html(draft)}</textarea>
 <div class="photos" id="photos"></div><input hidden type="file" id="upload" multiple accept="image/*">
 <p class="sub">仅保存在当前浏览器，不会上传。支持文字或最多 3 张照片。</p>
 ${btn('post',ic('quill')+(saved?'保存修改':'点亮今天的窗灯'),'primary wide')}${saved?btn('delete:'+saved.key,'撤下打卡','text danger'):''}`,'compose')
 $('body').oninput=()=>draft=$('body').value
 $('upload').onchange=async e=>{try{
 for(const file of e.target.files){if(photos.length>=3)break
 const img=new Image(),url=URL.createObjectURL(file);img.src=url;await img.decode();URL.revokeObjectURL(url)
 const c=document.createElement('canvas'),s=Math.min(1,1152/Math.max(img.width,img.height));c.width=img.width*s;c.height=img.height*s
 const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height)
 photos.push(c.toDataURL('image/jpeg',.78));paintPhotos()
 }
 }catch{toast('这张图片无法读取，请换一张试试')}}
 paintPhotos()
}
function paintPhotos(){if($('photos'))$('photos').innerHTML=photos.map((x,i)=>btn('remove:'+i,`<img src="${photoUrl(x)}"><b>×</b>`,'photo')).join('')+(photos.length<3?btn('upload',ic('camera')+' 添加照片','add'):'')}
function stats(c){
 const hs=data.hearts.filter(h=>h.card===c.key),rs=data.replies.filter(h=>h.card===c.key)
 return {hs,rs,n:new Set([...hs,...rs].filter(p=>p.id!==c.id).map(p=>p.id)).size}
}
function postUI(c,full=false){
 const {hs,rs}=stats(c),p=person(c.id),isMine=c.id===me.id,today=c.d===day,liked=hs.some(h=>h.id===me.id)
 return `<article class="card">${mini(p,H[p.g]+'　'+cnTime(c.at),!today?'<small>'+c.d+'</small>':isMine?btn('edit','编辑','chip'):btn('peer:'+p.id,'拜访','chip'))}
 <div class="msg">${html(c.body)}</div><div class="photos">${c.photos.map((x,i)=>btn('zoom:'+c.key+':'+i,`<img src="${photoUrl(x)}">`,'photo')).join('')}</div>
 <div class="line"><small>${hs.length} 颗心　${rs.length} 条评论</small><div>${today&&!isMine&&me.g===p.g?btn('heart:'+c.key,ic('heart')+(liked?'已送':'送心'),'chip red',liked?'disabled':''):''}${full?'':btn('card:'+c.key,today?'评论':'查看','chip')}</div></div>
 ${full?`<div id="notes">${rs.filter(r=>!muted.includes(r.id)).map(r=>`<p><b>${html(person(r.id).name)}</b>　${html(r.body)}${today&&r.id===me.id?btn('undo:'+c.key+':'+r.key,'撤回','text'):''}</p>`).join('')}</div>`:''}</article>`
}
function detail(key){
 const c=data.cards.find(p=>p.key===key);if(!c)return toast('打卡已撤下')
 const editable=c.d===day
 panel('明信片',postUI(c,true)+(editable?`<div class="chips">${['等你明天的下文！','这招我也想试试','为你加油！','今天最开心的事是什么？'].map(t=>btn('phrase:'+t,t,'chip')).join('')}</div><textarea id="reply" rows="2" maxlength="150" placeholder="给对方留一句话…"></textarea>${btn('reply:'+key,'发出评论','primary wide')}`:'<p class="sub">已收入日历，只能回看。</p>')+btn('wall','返回打卡墙','text'),'card',key)
}
function wall(g=-1){
 filter=g;const {lit,totals}=lamps()
 let cards=data.cards.filter(p=>p.d===day&&(g===-1||person(p.id).g===g)&&!muted.includes(p.id))
 cards.sort((a,b)=>Number(stats(a).n>0)-Number(stats(b).n>0)||b.at-a.at)
 panel((g===-1?'全组':H[g])+'打卡墙',`<div class="chips">${['全部','书阁','花房','学堂','工坊'].map((n,i)=>btn('filter:'+(i-1),n,'chip '+(i-1===g?'active':''))).join('')}</div>
 <p class="sub">${g<0?'今日 '+cards.length+' 张':lit[g]+' / '+totals[g]+' 盏灯已亮'}　优先展示还没有收到回应的卡</p>
 ${me.g!==4&&(g===-1||g===me.g)?btn('edit',card(me.id)?'修改我的明信片':'写下今天的进度','primary wide'):''}${cards.map(c=>postUI(c)).join('')||'<div class="empty">还没有人寄出明信片</div>'}`,'wall')
}


function letters(){
 const mine=new Set(data.cards.filter(c=>c.id===me.id).map(c=>c.key))
 return [...data.hearts,...data.replies].filter(x=>x.id!==me.id&&mine.has(x.card)&&!muted.includes(x.id)).sort((a,b)=>b.at-a.at)
}
function inbox(){
 write('lastMail'+me.id,now());hud()
 panel('我的信箱',btn('history','打卡日历','soft wide')+letters().map(n=>btn('card:'+n.card,mini(person(n.id),n.card.slice(5,10)+'　'+cnTime(n.at))+'<p>'+html(n.body||'送给你一颗心')+'</p>','card full')).join('')+(!letters().length?'<p class="empty">收到的评论和爱心会出现在这里。</p>':''),'box')
}
function historyView(){
 const mine=data.cards.filter(c=>c.id===me.id).sort((a,b)=>b.at-a.at)
 const count=mine.filter(c=>c.d>=week(day)).length
 panel('我的打卡日历',`<div class="card"><b>本周亮灯 ${count} 天</b><div class="days">${[...'一二三四五六日'].map((v,i)=>{const c=mine.find(c=>c.d===addDays(week(day),i));return btn(c?'card:'+c.key:'nothing',v+'<br>'+(c?'★':'·'),c?'chip active':'chip')}).join('')}</div><small>${['邮包','羽毛笔','星星披风','家庭徽章'].map((v,i)=>(count>=1+i*2?'★ ':'☆ ')+v).join('　')}</small></div>`+mine.map(c=>postUI(c)).join('')+btn('box','查看回信','text'),'history')
}
function ranks(end,n=1,isDaily=true){
 const rows={}
 for(const c of data.cards){
 if(c.d>end||c.d<addDays(end,-n+1))continue
 const s=stats(c),v=rows[c.id]??={...person(c.id),n:0,h:0,count:0,card:c.key}
 v.n+=s.n;v.h+=s.hs.length;v.count++
 }
 const tie=id=>{let a=id;for(const digit of end)a=Math.imul(a^digit.charCodeAt(0),16777619)>>>0;return a}
 return seats.map((q,g)=>{let a=Object.values(rows).filter(v=>v.g===g&&(isDaily||v.n>0)).sort((a,b)=>b.n-a.n||b.h-a.h||b.count-a.count||tie(a.id)-tie(b.id))
 if(!isDaily&&a.length>q){const t=a[q-1];a=a.filter((v,i)=>i<q||(v.n===t.n&&v.h===t.h&&v.count===t.count))}else a=a.slice(0,q)
 return Array.from({length:Math.max(q,a.length)},(_,i)=>a[i])})
}
let boardDate='';function rank(type='daily'){
 boardDate=ymd(now()-300000)
 const d=ymd(now()-300000),end=type==='daily'?addDays(d,-1):type==='last'?addDays(week(d),-1):day,n=type==='daily'?1:type==='last'?7:(Math.round((Date.parse(day)-Date.parse(week(day)))/DAY)+1)
 const board=ranks(end,n,type==='daily')
 panel('王国星灯榜',`<div class="chips">${[['daily','昨日六席'],['week','本周进度'],['last','上周奖励']].map(([k,v])=>btn('rank:'+k,v,'chip '+(type===k?'active':''))).join('')}</div><p class="sub">${type==='daily'?end+'　每天 00:05 揭晓前一天结果':addDays(end,1-n)+' 至 '+end+'　家庭星章'}　示例</p>
 ${board.map((a,g)=>`<div class="card">${plate(g)}${a.map((p,j)=>p?btn('card:'+p.card,mini(p,p.n+' '+(type==='daily'?'人':'人次')+'回应　'+p.h+' 颗心',ic('star')),'bare full'):'<div class="emptySeat">☆　等一盏灯</div>').join('')}</div>`).join('')}
 <p class="sub">按每天不同回应者的人数累计。评论或送心都算，同一人同一天只计一次。同分先比爱心，日榜再抽签，周奖再比打卡天数，仍相同可并列。每周一 00:05 揭晓上周星章。</p>`,'rank',type)
}
function summary(){
 const counts=seats.map((q,i)=>data.people.filter(p=>p.g===i)),{totals}=lamps();
 panel('亮灯记录',`<div class="sub">${day}　全组亮灯 ${data.cards.filter(c=>c.d===day).length} 人</div>`+counts.map((a,g)=>`<article class="card">${plate(g)}　${a.filter(p=>card(p.id)).length} / ${totals[g]} 人亮灯<p>${a.map(p=>btn(card(p.id)?'card:'+card(p.id).key:'peer:'+p.id,(card(p.id)?'★ ':'')+html(p.name),'chip')).join(' ')||'暂无伙伴'}</p></article>`).join(''),'summary')
}
function menu(){
 panel('王国手册',`<div class="card">${mini(me,'本机试玩 · 伙伴为模拟角色',btn('profile','角色'))}</div>${btn('share',ic('star')+' 分享游戏链接','primary wide')}
 <div class="grid">${[['guide','玩法说明'],['online','试玩伙伴'],['wall','全部打卡'],['history','打卡日历'],['time','昼夜设置'],['rank','王国总榜'],['speak','发气泡'],['map','家庭地图']].map(v=>btn(v[0],v[1])).join('')}</div>
 ${btn('summary','今日亮灯记录','soft wide')}
 <p class="sub">模拟伙伴会自动回应。打卡只保存在当前浏览器，不会上传或同步给其他人。<br>北京时间 ${cnTime(now())}　${day}</p>`,'menu')
}
function profile(){
 panel('我的角色',mini(me,H[me.g]+'　'+F[me.g])+'<h3>选择造型</h3><div class="looks">'+looks.map((_,i)=>btn('look:'+i,avatar(i),'look '+(me.look===i?'active':''),'aria-label="造型'+(i+1)+'"')).join('')+'</div><h3>我的在线状态</h3><div class="chips">'+['在线','勿扰','隐身'].map((n,i)=>btn('status:'+i,n,'chip '+(status===['on','quiet','hide'][i]?'active':''))).join('')+'</div>'+(`<h3>切换试玩家庭</h3><div class="grid">${F.slice(0,4).map((v,i)=>btn('family:'+i,v,i===me.g?'primary':'soft')).join('')}</div>`)+btn('menu','王国手册','soft wide'),'profile')
}
function online(){
 const people=world.filter(p=>p.id!==me.id)
 panel('试玩伙伴',`<p class="sub">镜头只显示同场最近 3 人。试玩中的伙伴为模拟角色。</p><div class="card">${people.length?people.sort((a,b)=>Number(b.room===room)-Number(a.room===room)).map(p=>mini(person(p.id),(p.room?H[p.room-1]:H[4])+'　'+(p.status==='focus'?'专注中':p.status==='quiet'?'勿扰':'在线'),btn('peer:'+p.id,'互动','chip'))).join(''):'现在很安静，去逛逛打卡墙吧。'}</div>${btn('wall','去串门','primary wide')}`,'online')
}
const moveIcons={
 wave:'<path d="M6 21q-3-4 0-8l5-8q2-1 2 1l-3 7 6-10q3-1 2 2l-5 9 7-9q3-1 2 2l-6 9 6-6q3 0 1 3l-7 10Q9 30 6 21Z" fill="#ffdc98"/><path d="M2 10Q1 4 7 2M23 23l3-4" stroke="#c16822"/>',
 clap:'<path d="M2 25v-8q1-6 4-9q2-2 2 2V5q2-3 3 0v12l-2 8zm24 0v-8q-1-6-4-9q-2-2-2 2V5q-2-3-3 0v12l2 8z" fill="#ffe2a0"/><path d="M14 0v4M4 2l2 2m18-2-2 2" stroke="#d9821a"/>',
 dance:'<path d="M9 21V8l14-5v15M9 12l14-5"/><ellipse cx="5.5" cy="22" rx="4" ry="3" fill="#fa9aba"/><ellipse cx="19.5" cy="19" rx="4" ry="3" fill="#fa9aba"/><path d="M4 4v6M1 7h6"/>',
 invite:'<path d="M2 5q7-2 12 3q5-5 12-3v17q-6-2-12 2q-6-4-12-2zm12 3v16" fill="#fff5c9"/><path d="M5 10l5 1m-5 3 5 1m8-4 5-1m-5 5 5-1" stroke="#ba7646"/>'
}
const gestureText={wave:'挥挥手',clap:'击个掌',dance:'跳支舞',invite:'专注 15 分钟'}
function peer(id){
 if(id===me.id)return profile()
 const p=world.find(x=>x.id===id),c=card(id),user=person(id),same=p&&p.room===room,near=same&&dist(pos,p)<=355
 const busy=p?.status!=='on'||timer>now()||status!=='on'||muted.includes(id)
 const choices=Object.keys(moveIcons).map(k=>btn(k+':'+id,`<svg viewBox="0 0 28 28" fill="none" stroke="#643449" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${moveIcons[k]}</svg>${gestureText[k]}`,'gesture '+k,busy||(!near&&k!=='wave')||!same?'disabled':'')).join('')
 const note=!near?'先去对方身边，再一起做动作。':muted.includes(id)?'取消静音后可以互动。':busy?'双方都在线且空闲时可以互动。':'试玩伙伴会自动回应。'
 const links=p?`<div class="moves">${choices}</div><p class="sub">${note}</p><div class="grid">${btn('follow:'+id,'去找对方',near?'soft':'primary')}${btn('speak','发个气泡')}</div>`:''
 panel('伙伴名片',mini(user,F[user.g]+'　'+(p?(p.room?H[p.room-1]:H[4]):'暂时离线'))+links+(c?postUI(c):'<p class="empty">今天还没有发卡，晚点再来看看吧。</p>')+btn('mute:'+id,muted.includes(id)?'取消静音':'静音此人','text'),'peer',id)
}
function say(msg){talk=msg.slice(0,40);until=now()+6100;hide();}
function banner(){
 const el=$('banners'),t=now()
 if(invitation&&invitation.at+20000<=t){invitation=null;toast('邀请已结束')}
 if(waveBack&&waveBack.at+5500<t)waveBack=null
 let htmlCode=''
 if(invitation){
  const z=invitation,sent=z.sender===me.id,friend=html(person(sent?z.target:z.sender).name)
  const text={clap:'伸手等你击掌',dance:'邀你跳舞',invite:'邀你专注 15 分钟'}[z.kind]
  htmlCode=sent?`<b>等 ${friend} 回应…</b>${btn('cancel:'+z.target,'取消','chip')}`:`<b>${friend} ${text}</b>${btn('accept:'+z.sender,{clap:'接掌',dance:'开跳',invite:'一起读'}[z.kind],'chip active')}${btn('no:'+z.sender,'稍后','chip')}`
 }else if(waveBack){
  htmlCode=`<b>${html(person(waveBack.sender).name)} 在向你挥手</b>${btn('wave:'+waveBack.sender,'挥回去','chip active')}`
 }else if(timer>t){
  const sec=Math.ceil((timer-t)/1000)
  htmlCode=btn('timer',ic('clock')+' 专注 '+floor(sec/60)+':'+String(sec%60).padStart(2,'0'),'soft')
 }else if(timer){setTimer(0);toast('专注完成！回家写一张明信片吧。')}
 if(el._content!==htmlCode){el._content=htmlCode;el.innerHTML=htmlCode}
}
function setTimer(t,other){
 timer=t;write('timer'+('demo'),t)
 {
  for(const p of world)if(p.studyBuddy){p.status='on';delete p.studyBuddy}
  const partner=world.find(p=>p.id===other)
  if(partner&&t>now()){partner.status='focus';partner.studyBuddy=true;write('studyBuddy',other)}
  if(!t)write('studyBuddy',null)
 }
}
let sending=false
function eventPose(z){
 const mark=z.key+'~'+z.action
 if(seen.has(mark))return
 seen.add(mark)
 if(seen.size>650)seen.delete(seen.values().next().value)
 const own=pairHas(z,me.id),i=z.sender===me.id?z.target:z.sender
 if(invitation?.key===z.key&&!z.action.startsWith('ask:'))invitation=null
 if(muted.some(n=>pairHas(z,n))||status!=='on'){banner();return}
 const age=now()-z.at
 if(z.action==='wave'&&age<2900){
  waves.set(z.sender,{start:z.at,target:z.target})
  if(z.sender===me.id)waveBack=null
  
 }else if(z.action.startsWith('ask:')&&own&&age<20000){
  invitation={...z,kind:z.action.slice(4)}
  if(z.target===me.id&&view==='peer'&&+arg===z.sender)hide()
 }else if(z.action.startsWith('run:')){
  const payload=JSON.parse(z.action.slice(4)),start=z.at
  if(own){
   waveBack=null
   if(payload.kind==='invite'&&age<7000)setTimer(start+900000,i)
   if(payload.room===room&&age<2000){
    if(['online','peer','menu'].includes(view))hide()
    $('toast').classList.remove('up');manual();release();back=false
   }
  }
  if(payload.room===room&&now()<start+motionLength(payload.kind))performances.set(z.key,{...z,...payload,start})
 }else if(own&&age<3500&&((z.action==='no'&&z.sender===me.id)||(z.action==='cancel'&&z.target===me.id))){
  toast(person(i).name+(z.action==='no'?' 想稍后再一起玩':' 取消了邀请'))
 }
 banner()
}
async function send(action,target){
 if(sending||activePair)return
 const response=['accept','no','cancel'].includes(action)
 if(status!=='on'||timer>now())return toast('请先恢复在线状态')
 if(response&&!invitation)return
 if(!response&&invitation)return toast('先回应现在的邀请吧')
 const p=world.find(o=>o.id===target)
 if(!response&&(!p||p.room!==room||p.status!=='on'))return toast('先去同一地点找空闲的伙伴吧')
 if(!response&&action!=='wave'&&dist(p,pos)>355)return toast('走近一点再试吧')
 const token=me.id
 sending=true
 try{
  {
   const z={key:rand(),sender:me.id,target,at:now()}
   hide()
   if(action==='wave'){
    eventPose({...z,action})
    setTimeout(()=>{if(me.id===token&&room===p.room&&!invitation)eventPose({key:rand(),sender:target,target:me.id,action:'wave',at:now()})},810)
   }else if(response){
    eventPose({...invitation,action,at:now()})
   }else{
    eventPose({...z,action:'ask:'+action})
    setTimeout(()=>{
     if(invitation?.key!==z.key||room!==p.room||token!==me.id)return
     if(dist(pos,p)>355){invitation=null;banner();return}
     eventPose({...z,at:now(),action:'run:'+JSON.stringify({kind:action,room,a:[pos.x,pos.y],b:[p.x,p.y]})})
    },action==='clap'?780:530)
   }
  }
 }catch(e){if(response){invitation=null;banner()}throw e}
 finally{sending=false}
}


async function save(op,args={}){
 if(pending)return false
 pending=true
 const last=day
 try{
 if(ymd(now())!==last)throw Error('日期已变，请重新打开')
 {
 const c=card(me.id),cKey=day+'_'+me.id,at=now()
 if(op==='look')me.look=args.look
 if(op==='post'){
 const next={key:cKey,d:day,id:me.id,body:args.body,photos:args.photos,at}
 if(c)Object.assign(c,next);else data.cards.unshift(next)
 }
 if(op==='del'){
 data.cards=data.cards.filter(v=>v!==c);data.replies=data.replies.filter(r=>r.card!==cKey)
 data.hearts.forEach(r=>{if(r.card===cKey)r.card='removed'})
 }
 if(op==='heart'){
 const target=data.cards.find(v=>v.key===args.card)
 if(target.id===me.id||home(target.id)!==me.g||!left()||data.hearts.some(h=>h.id===me.id&&h.card===args.card))throw Error('今天的心已送完或无法送心')
 data.hearts.push({...args,d:day,id:me.id,at})
 }
 if(op==='reply'){
 data.replies.push({...args,id:me.id,at,key:rand()})
 }
 if(op==='undo')data.replies=data.replies.filter(r=>r.key!==args.key)
 if(!write('trial',data))setTimeout(()=>toast('浏览器存储已满，本次变更只在当前页面保留'),300)
 }
 hud();return true
 }finally{pending=false}
}


function guide(){
 panel('欢迎来到晴芽王国',`<img class="hero" src="${art[isNight()?'night':'day']}"><h3>去走走</h3><p>拖动左下角摇杆，或点地面行走。电脑可用方向键和 WASD。点房屋直接寻路，点地图可以快速回家。</p><h3>遇见伙伴</h3><p>只显示身边最近的 3 位伙伴。点伙伴可以挥手、击掌、跳双人舞或一起专注。试玩中的伙伴会自动接掌、起舞或陪你读书。靠近一点才能发起双人动作。点左上头像换装、切换勿扰或隐身。</p><h3>回家点灯</h3><p>每天发一张明信片。在四家都能留言，同一家才能送心。试玩记录仅保存在本机。书阁每天 3 颗，其他家每天 1 颗，每人只能收你一颗。</p><h3>翻开星灯榜</h3><p>北京时间零点刷新卡片和爱心，00:05 揭晓昨日六席，周一评上周的星章。评论和送心按不同回应者计数。</p>${btn('hide','出发','primary wide')}`,'guide')
}
async function shareGame(){
 const url=new URL('./',location.href).href
 if(navigator.share){
  try{await navigator.share({title:'晴芽王国',text:'来晴芽王国散步，找小伙伴击个掌吧！',url});return}catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(url);toast('已复制游戏链接')}catch{prompt('复制游戏链接',url)}
}
function mapView(){
 panel('家庭地图',`<div class="map"><img src="${art[isNight()?'night':'day']}">${doors.map(([x,y],i)=>btn('go:'+i,H[i],'pinbtn','style="left:'+x/15.36+'%;top:'+(y-67)/10.24+'%;background:'+colors[i]+'"')).join('')}</div><p class="sub">点屋顶自动前往，点下方门牌直接进入。</p><div class="grid">${H.slice(0,4).map((h,i)=>btn('enter:'+i,plate(i)+'<small>'+F[i]+(me.g===i?' · 我家':'')+'</small>','homebtn')).join('')}</div>${btn('enter:4','回星灯广场','primary wide')}`,'map')
}
function timeView(){
 panel('昼夜设置',`<p>北京时间 ${cnTime(now())}。自动模式在 06:00 天亮，18:00 入夜。</p><div class="grid">${['day','night'].map((n,i)=>btn('mode:'+n,`<img class="hero" src="${art[n]}">${i?'黑夜':'白天'}`,'look '+(n===mode?'active':''))).join('')}</div>${btn('mode:auto','跟随北京时间',mode==='auto'?'primary wide':'soft wide')}<p class="sub">切换只影响你的画面，打卡和榜单照常按北京时间更新。</p>`,'time')
}
async function act(s){
 const [a,b,k]=s.split(':'),i=Number(b)
 if(!ready||activePair)return
 switch(a){
 case 'hide':return hide()
 case 'hint':manual();return guide()
 case 'menu':return menu()
 case 'map':return mapView()
 case 'time':return timeView()
 case 'mode':mode=b;write('mode',b);hud();return hide()
 case 'guide':return guide()
 case 'rank':return rank(b)
 case 'profile':return profile()
 case 'family':me.g=i;write('trial',data);enter(i);return hide()
 case 'share':return shareGame()
 case 'status':invitation=null;waveBack=null;banner();status=['on','quiet','hide'][i];write('status'+('demo'),status);hud();return profile()
 case 'look':if(await save('look',{look:i}))profile();return
 case 'online':return online()
 case 'summary':return summary()
 case 'history':return historyView()
 case 'enter':hide();return enter(i)
 case 'exit':hide();return setRoom(0,...doors[room-1])
 case 'go':hide();return moveDoor(i)
 case 'box':return inbox()
 case 'write':if(room)return wall(room-1);if(card(me.id))return wall(me.g);return compose()
 case 'edit':return compose()
 case 'wall':return wall()
 case 'filter':return wall(i)
 case 'card':return detail(b)
 case 'peer':return peer(i)
 case 'follow':{
 const p=world.find(t=>t.id===i);if(!p)return toast('伙伴已经离开')
 hide();if(p.room!==room)setRoom(p.room,768,p.room?775:501);point(p.x+(p.x>770?-112:112),p.y+12,()=>peer(i));return
 }
 case 'mute':muted=muted.includes(i)?muted.filter(y=>y!==i):[...muted,i];write('muted'+('demo'),muted);return hide()
 case 'invite':case 'wave':case 'clap':case 'dance':case 'cancel':case 'accept':case 'no':return send(a,i)
 case 'timer':panel('双人专注','<p>沙漏正在倒计时，结束后记得回家打卡。</p>'+btn('end','提前结束','soft wide')+btn('hide','继续专注','primary wide'),'clock');return
 case 'end':setTimer(0);banner();return hide()
 case 'speak':return panel('发个气泡',`<p>气泡会在画面中显示约 6 秒，只有本机可见。</p><div class="chips">${['大家好！','一起加油！','我来打卡啦','一起专注吗？'].map(t=>btn('say:'+t,t,'chip')).join('')}</div><input id="words" maxlength="40" placeholder="想对身边的伙伴说什么？">${btn('send','发送','primary wide')}`,'speak')
 case 'say':return say(b)
 case 'send':if($('words').value.trim())say($('words').value.trim());return
 case 'phrase':$('reply').value=b;$('reply').focus();return
 case 'seed':$('body').value=draft=($('body').value+b).slice(0,500);$('body').focus();return
 case 'remove':photos.splice(i,1);return paintPhotos()
 case 'upload':$('upload').value='';$('upload').click();return
 case 'zoom':{const c=data.cards.find(t=>t.key===b);return panel('查看照片',`<img class="hero" src="${photoUrl(c.photos[k])}">${btn('card:'+b,'回到明信片','soft wide')}`,'zoom')}
 case 'post':{
 const body=$('body').value.trim()
 if(!body&&!photos.length)return toast('写点文字或选一张图片吧')
 if(draftDay!==day){draftDay=day;return toast('已跨天，再点一次会发布到今天')}
 if(await save('post',{body,photos})){draft='';photos=[];draftDay='';wall(me.g);sparkle();toast('窗灯已点亮！')};return
 }
 case 'delete':if(confirm('撤下后会清除该卡片的互动，确定吗？')&&await save('del',{card:b})){draft='';photos=[];draftDay='';wall(me.g)}return
 case 'heart':if(await save('heart',{card:b})){
 toast('送出一颗心，今天还剩 '+left()+' 颗');if(view==='wall'){const prev=$('inside').scrollTop;wall(filter);$('inside').scrollTop=prev}else detail(b)
 }return
 case 'reply':{
 const body=$('reply').value.trim();if(!body)return toast('请先写下评论')
 if(await save('reply',{card:b,body})){detail(b);toast('已送出回信');$('notes').lastElementChild?.scrollIntoView({block:'center'})}return
 }
 case 'undo':if(await save('undo',{card:b,key:k}))detail(b);return
 }
}
root.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');if(el&&!el.disabled)act(el.dataset.a).catch(err=>toast(err.message||'请稍后再试'))
})
window.addEventListener('resize',()=>{if(ready)camera()})
function tick(){
 if(!ready)return
 if(day!==ymd(now())){
 day=ymd(now());data=trial();me=data.me
 if(view==='rank')rank(arg);else if(view!=='compose')hide()
 toast('新的一天，爱心已补满');hud()
 }
 if(!sky.endsWith(isNight()?'night':'day'))hud();if(view==='rank'&&boardDate!==ymd(now()-300000))rank(arg)
 banner()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()})
reset(trial())
requestAnimationFrame(step)
setInterval(tick,1000)
})()

