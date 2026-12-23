(function(wx){
'use strict'
const env=true
const system=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()
const canvas=wx.createCanvas(),c=canvas.getContext('2d')
const W=375,H=Math.round(W*system.windowHeight/system.windowWidth),unit=W/system.windowWidth
const ratio=Math.min(3,system.pixelRatio||2)/unit
canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);c.scale(ratio,ratio)
const top=Math.max(32,(system.statusBarHeight||20)*unit+9)
const bottom=H-Math.max(16,(system.windowHeight-(system.safeArea||{}).bottom||0)*unit)
const homes=['红羽书阁','青叶花房','蓝钟学堂','紫藤工坊']
const groups=['阅读写作','健康管理','学业求职','创作实践','管理席']
const paint=['#ae493c','#16745d','#405fa8','#814b95','#275069']
const doors=[[428,363],[1127,365],[365,812],[1164,803]]
const ink='#442940',paper='#fff4d9',gold='#ffcd65',green='#177560'
const images={},loaded={},failed={}
const maps={day:'art/day.jpg',night:'art/night.jpg',rooms:'art/rooms.jpg'}
function load(k,url){
 const img=wx.createImage()
 images[k]=img;loaded[k]=false;failed[k]=false
 img.onload=()=>{if(images[k]===img)loaded[k]=true}
 img.onerror=()=>{if(images[k]!==img)return;failed[k]=true;if(maps[k])console.warn('Map load failed',maps[k]);else note('图片未能读取')}
 img.src=url
}
let notice='',until=0
function note(s){notice=s;until=Date.now()+2600}
const initialHour=new Date(Date.now()+28800000).getUTCHours()
const initialMap=initialHour<6||initialHour>=19?'night':'day'
load(initialMap,maps[initialMap])
for(const k of Object.keys(maps))if(k!==initialMap)load(k,maps[k])
for(let i=0;i<6;i++)for(let f=0;f<4;f++)load(i+'-'+f,'art/'+i+'-'+f+'.png')
let me=null,people=[],players=[],cards=[],mail=null,rows=[],rankDate='',page=env?'连接':'开始'
let room=0,x=770,y=583,goal=null,stick=null,offsetX=0,offsetY=0,z=1
let links=[],selected=0,idx=0,commentIdx=0,partner=0,last=0,busy=false,awake=true
let lastWall=0,watching=false
let draft='',photo='',keyboard=null,delta=0,today='',lastPulse=0,pending=false
const time=()=>Date.now()+delta
const date=t=>new Date(t+28800000).toISOString().slice(0,10)

const get=id=>people.find(p=>p.id===id)||{name:'旅人',g:4}
const clamp=(a,b,d)=>Math.max(b,Math.min(d,a))
function show(p){links=[];page=p;goal=null;stick=null}
function rect(x,y,w,h,color,r=14){
 r=Math.min(w/2,h/2,r);c.beginPath();c.moveTo(x+r,y)
 c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r)
 c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=color;c.fill()
}
function txt(s,x,y,size=15,color=ink,max=350,bold=false){
 c.fillStyle=color;c.font=(bold?'bold ':'')+size+'px sans-serif'
 c.textAlign='center';c.textBaseline='middle';c.fillText(String(s),x,y,max)
}
function hit(x,y,w,h,fn){links.push({x,y,w,h,fn})}
function button(s,x,y,w,fn,bg=paper,fg=ink,h=40,size=15){
 rect(x,y+3,w,h,'#49294388',h/2);rect(x,y,w,h,bg,h/2)
 txt(s,x+w/2,y+h/2+1,size,fg,w-14,true);hit(x,y,w,h,fn)
}
function lines(s,x,y,max,len=16,count=3){
 const chars=Array.from(String(s).replace(/\s+/g,' '))
 for(let i=0;i<count;i++)txt(chars.slice(i*len,(i+1)*len).join('')+(i===count-1&&chars.length>len*count?'…':''),x,y+21*i,14,ink,max)
}
async function api(op,data={}){
 const {result:r}=await wx.cloud.callFunction({name:'kingdom',data:{...data,op}})
 if(!r||r.error)throw Error('!'+(r&&r.error||'连接失败'))
 if(r.bind&&op!=='login')throw Error('!请重新进入并绑定')
 if(r.now)delta=r.now-Date.now()
 if(r.d&&today!==r.d){today=r.d;cards=[]}
 return r
}
async function task(fn){
 if(busy)return
 busy=true
 try{await fn()}catch(e){note(e.message&&e.message.startsWith('!')?e.message.slice(1):'操作失败，请检查网络或存储空间')}
 finally{busy=false;if(page==='连接')show('重试')}
}
async function pulse(){
 if(!me||!env||!awake||pending)return
 pending=true;lastPulse=Date.now()
 try{
  const r=await api('pulse',{room,x:Math.round(x),y:Math.round(y)})
  if(awake){players=r.players;mail=r.mail}
 }catch(e){players=[];mail=null}
 finally{pending=false}
}
function action(kind,reply){
 task(async()=>{
  const r=await api('action',{to:reply?mail.from:partner,kind,reply})
  mail=r.mail;show('');if(mail.wait)note('已发邀请，等对方回应')
 })
}
function enter(n){
 room=n;if(n){x=314;y=435}else{x=770;y=583}
 show('');lastPulse=0
}
async function refreshWall(){
 if(watching||busy)return
 watching=true;lastWall=Date.now()
 try{
  const r=await api('wall')
  if(page==='打卡墙'&&!busy){
   const focus=cards[idx]&&cards[idx].id
   cards=r.cards;idx=Math.max(0,cards.findIndex(p=>p.id===focus))
  }
 }catch(e){note('打卡墙刷新失败')}finally{watching=false}
}
function wall(){
 lastWall=Date.now()
 task(async()=>{
  cards=(await api('wall')).cards
  idx=0;commentIdx=0;show('打卡墙')
 })
}
function rank(){
 if(!env)return note('联机后开放全组榜单')
 task(async()=>{
  const r=await api('rank');rows=r.rows;rankDate=r.date;show('星灯榜')
 })
}
function post(){
 if(!draft&&!photo)return note('写一段话或添加一张照片')
 task(async()=>{
  cards=(await api('post',{text:draft,image:photo})).cards
  draft='';photo='';idx=0;commentIdx=0;show('打卡墙');note('今天的窗灯已点亮')
 })
}
function reply(text){
 const id=cards[idx].id
 task(async()=>{
  cards=(await api(text?'comment':'heart',{to:id,text})).cards
  idx=Math.max(0,cards.findIndex(a=>a.id===id));commentIdx=0;show('打卡墙')
  note(text?'已留言':'爱心已送到')
 })
}
function type(value,n,done){
 keyboard=done
 wx.showKeyboard({defaultValue:value,maxLength:n,multiple:false,confirmHold:false,confirmType:'done',fail(){keyboard=null;note('请在微信内打开键盘')}})
}
if(wx.onKeyboardComplete)wx.onKeyboardComplete(()=>{keyboard=null})
wx.onKeyboardConfirm(r=>{const fn=keyboard;keyboard=null;wx.hideKeyboard({});if(fn&&r.value.trim())fn(r.value.trim())})
function choose(){
 const pick=wx.chooseMedia||wx.chooseImage
 if(!pick)return note('当前版本无法选择照片')
 pick({count:1,mediaType:['image'],sizeType:['compressed'],sourceType:['album','camera'],
 success(res){
  const path=res.tempFilePaths?res.tempFilePaths[0]:res.tempFiles[0].tempFilePath
  const img=wx.createImage()
  img.onerror=()=>note('图片读取失败')
  img.onload=()=>{
   try{
    const factor=Math.min(1,720/Math.max(img.width,img.height))
    const cv=wx.createCanvas()
    cv.width=Math.round(img.width*factor);cv.height=Math.round(img.height*factor)
    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height)
    const jpeg=cv.toDataURL('image/jpeg',0.65).split(',')[1]
    if(!jpeg||jpeg.length>329999||!jpeg.startsWith('/9j/'))return note('请换一张较小的照片')
    photo=jpeg;load('preview','data:image/jpeg;base64,'+photo)
   }catch(e){note('当前设备无法处理此照片')}
  };img.src=path
 },fail(e){if(!/cancel/.test(e.errMsg))note('请允许选择照片或检查隐私授权')}})
}
function viewPhoto(a){
 task(async()=>{
  const data=env?(await api('photo',{to:a.id})).image:a.image
  load('full','data:image/jpeg;base64,'+data);show('照片')
 })
}
function drawPhoto(key,y,h){
 if(!loaded[key])return txt('读取中…',187,y+h/2)
 const img=images[key],f=Math.min(274/img.width,h/img.height)
 c.drawImage(img,(375-img.width*f)/2,y+(h-img.height*f)/2,img.width*f,img.height*f)
}
function world(t){
 const hour=new Date(time()+28800000).getUTCHours(),night=hour>=19||hour<6
 const img=room?'rooms':night?'night':'day',w=room?627:1536,h=room?627:1024
 z=Math.max(W/w,H/h,room?0.95:0.83)
 offsetX=clamp(W/2-x*z,W-w*z,0);offsetY=clamp(H*0.53-y*z,H-h*z,0)
 c.fillStyle='#276273';c.fillRect(0,0,W,H)
 if(loaded[img])c.drawImage(images[img],room?(room-1)%2*627:0,room?Math.floor((room-1)/2)*627:0,w,h,offsetX,offsetY,w*z,h*z)
 else if(failed[img]){
  button('地图加载失败 · 点此重试',82,top+103,211,()=>load(img,maps[img]),paper,ink,36,14)
 }else txt('正在加载地图…',187,top+121,14,paper)
 if(room&&night){c.fillStyle='#23194644';c.fillRect(0,0,W,H)}
 for(let i=0;i<18;i++)txt('✦',(i*139)%375,(i*73+t/55)%H,9+3*Math.sin(t/500+i),'#fff5aeaa')
 if(!me)return
 if(!room)doors.forEach(([a,b],i)=>{
  const sx=a*z+offsetX,sy=b*z+offsetY
  if(sx>-20&&sx<395&&sy>top+125&&sy<bottom-25)
   button(homes[i],clamp(sx-47,6,275),sy-62,94,()=>{goal={x:a,y:b,door:i+1}},paint[i],'white',31,13)
 })
 const invited=p=>mail&&mail.until>time()&&(mail.from===p.id||mail.to===p.id)?1:0
 const others=players.filter(p=>p.room===room&&p.id!==me.id&&time()-p.at<12000).sort((a,b)=>invited(b)-invited(a)||Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,3)
 const duo=mail&&mail.accept&&mail.until>time()&&others.find(p=>p.id===mail.from||p.id===mail.to)
 const actors=[...others,{id:me.id,x,y}].sort((a,b)=>a.y-b.y)
 actors.forEach(p=>{
  const self=p.id===me.id,person=get(p.id)
  let sx=p.x*z+offsetX,sy=p.y*z+offsetY,frame=0
  if(!self&&!duo&&Math.hypot(p.x-x,p.y-y)*z<62){
   const slot=others.indexOf(p)
   sx=clamp(x*z+offsetX+[-89,89,0][slot],42,W-42)
   sy=y*z+offsetY+(slot===2?-106:18)
  }
  if(duo&&(self||duo.id===p.id)){
   const side=p.id===mail.from?1:-1
   if(mail.kind==='挥手'){frame=1+Math.floor(t/180)%2}
   else{
    const progress=clamp(Math.min(time()-mail.at,mail.until-time())/650,0,1)
    sx+=((x+duo.x)*z/2+offsetX+side*(mail.kind==='拥抱'?16:30)-sx)*progress
    sy+=((y+duo.y)*z/2+offsetY-sy)*progress
    frame=mail.kind==='拥抱'?3:1
    if(progress===1)sy-=Math.abs(Math.sin(t/240))*7
   }
  }
  const walk=self&&(goal||stick),hop=walk?Math.abs(Math.sin(t/80))*6:1.8*Math.sin(t/400+p.id)
  rect(sx-23,sy-6,46,10,'#25163366',5)
  const k=((p.id-1)%6)+'-'+frame
  if(loaded[k]){
   c.save();c.translate(sx,sy-hop);if(frame===1&&p.id===mail.from)c.scale(-1,1)
   if(walk)c.rotate(Math.sin(t/100)*.07)
   c.drawImage(images[k],-44,-78,88,88);c.restore()
  }
  const width=clamp(person.name.length*13+25,64,135),ny=sy-99-(duo&&!self?22:0)
  rect(sx-width/2,ny,width,23,self?paper:paint[person.g])
  txt(person.name,sx,ny+12,12,self?ink:'white',width-8,true)
  if(!self)hit(sx-34,sy-102,68,105,()=>{partner=p.id;show('互动')})
 })
 if(duo)txt(mail.kind==='拥抱'?'♥':'✦',(x+duo.x)*z/2+offsetX,(y+duo.y)*z/2+offsetY-65,33,gold)
}
function hud(){
 const online=players.filter(p=>time()-p.at<12000)
 button(me.name+' · '+groups[me.g],12,top,191,()=>show('我的家园'),paper,ink,36,14)
 button(env?(online.length?'在线 '+online.length:'重连中'):'本机试玩',13,top+45,95,()=>show('我的家园'),ink,paper,30,13)
 button(room?'回广场':'家庭地图',260,top+46,101,()=>room?enter(0):show('地图'),green,'white',35,14)
 if(room)txt(homes[room-1],184,top+64,16,paper,115,true)
 if(mail&&mail.until>time()&&mail.ask)button(get(mail.from).name+' 邀你'+mail.kind+' · 接受',50,top+97,275,()=>action(mail.kind,mail.at),gold)
 else if(!room&&doors.some(([a,b])=>Math.hypot(a-x,b-y)<82)){
  const i=doors.findIndex(([a,b])=>Math.hypot(a-x,b-y)<82)
  button('进入'+homes[i],105,bottom-125,165,()=>enter(i+1),gold)
 }
 const jy=bottom-144
 rect(23,jy-46,92,92,'#27153666',46)
 rect(46+(stick?stick.x*27:0),jy-23+(stick?stick.y*27:0),46,46,'#fff3cacc',23)
 button('星灯榜',14,bottom-52,99,rank)
 button('去打卡',122,bottom-58,131,()=>{
  if(me.g===4)return note('管理席可查看打卡墙')
  if(room!==me.g+1){enter(me.g+1);note('已回到'+homes[me.g])}
  show('今日打卡')
 },gold,ink,49,18)
 button('打卡墙',262,bottom-52,99,wall)
}
function menu(){
 c.fillStyle='#20133166';c.fillRect(0,0,W,H)
 if(!me){return}
 const a=Math.max(top+45,(H-454)/2),s=Math.min(1,(bottom-a)/454)
 c.save();c.translate(0,a);c.scale(1,s)
 const start=links.length
 rect(17,4,341,450,'#361c3fc9',27);rect(17,0,341,450,paper,27)
 txt(page,187,35,22,ink,235,true)
 button('×',306,17,35,()=>show(page==='照片'?'打卡墙':''),ink,paper,34,22)
 if(page==='地图'||page==='我的家园'){
  txt('星灯广场   ·   点击小屋前往',187,76)
  homes.forEach((h,i)=>{
   button(h+'   '+groups[i]+(me.g===i?'  · 我的家':''),48,100+i*59,279,()=>{

    enter(i+1)
   },paint[i],'white',46)
  })
  txt(page==='我的家园'&&!env?'试玩中可点上方小屋更换家庭':'拖动摇杆或点地面移动',187,355,14)
  txt('点伙伴互动 · 附近最多显示三人',187,382,14)
  button('退出登录',123,399,129,webPortal.logout,ink,paper,34,14)
 }
 if(page==='今日打卡'){
  rect(39,74,297,126,'#f5e0b9')
  lines(draft||'点这里写下今天的小进步…',187,98,273,19,5)
  hit(39,74,297,126,()=>type(draft,120,v=>draft=v))
  if(photo)drawPhoto('preview',208,85)
  else txt('可以只写文字，或只发照片',187,249,14,'#83644c')
  button(photo?'移除照片':'添加照片',93,304,189,()=>{if(photo)photo='';else choose()},'#f6d39a')
  button('点亮今天的窗灯',58,359,259,post,green,'white',48,17)
  txt(env?'组内可见 · 每日限一次':'仅保存在当前设备',187,429,12)
 }
 if(page==='打卡墙'){
  const card=cards[idx]
  if(!card)txt('今天还没有打卡，来点亮第一盏灯吧',187,190,15,ink,298)
  else{
   const p=get(card.id)
   txt(p.name+' · '+groups[p.g],187,76,17,paint[p.g],284,true)
   lines(card.text||'分享了一张照片',187,106,277,20,3)
   if(card.text.length>60)hit(38,91,300,62,()=>wx.showModal({title:p.name,content:card.text,showCancel:false}))
   txt('♥ '+card.hearts.length+'   留言 '+card.comments.length,105,181,14,'#a3433a')
   if(card.photo||card.image)button('查看照片',196,161,131,()=>viewPhoto(card),'#f6d39a',ink,33)
   rect(38,205,299,91,'#f4dfbb')
   const m=card.comments[commentIdx]
   if(m){
    lines(get(m.id).name+' · '+m.text,187,221,284,22,3)
    txt('点此翻留言 '+(commentIdx+1)+'/'+card.comments.length,187,285,11,green)
    hit(38,205,299,91,()=>commentIdx=(commentIdx+1)%card.comments.length)
   }else txt('暂无留言',187,248,14)
   if(card.id!==me.id){
    button('留言',45,309,130,()=>show('写留言'),green,'white')
    if(p.g===me.g)button('送爱心',190,309,140,()=>reply(),paint[0],'white')
    else txt('串门可以留言',258,328,14)
   }
   button('上一张',39,385,99,()=>{idx=(idx+cards.length-1)%cards.length;commentIdx=0},'#f2d59c')
   txt((idx+1)+' / '+cards.length,187,405)
   button('下一张',237,385,99,()=>{idx=(idx+1)%cards.length;commentIdx=0},'#f2d59c')
  }
 }
 if(page==='照片')drawPhoto('full',70,347)
 if(page==='写留言'){
  ;['今天也很棒！','一起坚持，明天见！','看到你的进步啦！','自己写一句'].forEach((v,i)=>button(v,50,92+i*76,275,()=>i===3?type('',60,reply):reply(v),i===3?gold:'#f2d59c'))
 }
 if(page==='星灯榜'){
  txt(rankDate+'   ·   每天 00:05 揭榜',187,75,14)
  rows.forEach((r,i)=>{
   rect(36,97+i*46,303,38,paint[r.g])
   txt(groups[r.g],81,116+i*46,13,'white',77)
   txt(r.id?get(r.id).name:'虚位以待',200,116+i*46,15,'white',133,true)
   if(r.id)txt(r.score+' 人',305,116+i*46,13,gold,52)
  })
  txt('按不同留言或送心人数排名',187,395,14)
  txt('同一人每天只计一次，同分先比爱心',187,419,13)
 }
 if(page==='互动'){
  txt(get(partner).name,187,95,20,green)
  ;['挥手','击掌','拥抱'].forEach((k,i)=>button(k,62,146+69*i,251,()=>action(k),i===0?gold:green,i===0?ink:'white',48))
  txt('击掌和拥抱需要对方同意',187,390)
 }
 for(let i=start;i<links.length;i++){links[i].y=a+links[i].y*s;links[i].h*=s}
 c.restore()
}
function render(){
 if(!awake)return
 const t=Date.now(),dt=Math.min(0.05,(t-last)/1000);last=t
 if(me&&env&&t-lastPulse>(page?5000:2600))pulse()
 if(env&&page==='打卡墙'&&t-lastWall>10000)refreshWall()
 if(env&&page==='星灯榜'&&!busy&&rankDate!==date(time()-86700000)){show('');rank()}
 if(me&&today!==date(time())){today=date(time());cards=[];show('');note('新的一天开始了')}
 if(!page&&(stick||goal)){
  const dx=stick?stick.x:goal.x-x,dy=stick?stick.y:goal.y-y
  const dist=Math.hypot(dx,dy),v=dt*215
  if(goal&&dist<=v){x=goal.x;y=goal.y;const n=goal.door;goal=null;if(n)enter(n)}
  else{
   const k=v/(stick?1:dist)
   x=clamp(x+dx*k,40,room?587:1496);y=clamp(y+dy*k,room?150:187,room?530:905)
  }
 }
 links=[];world(t)
 if(page)menu();else hud()
 if(t<until||busy){
  rect(38,top+104,299,40,ink)
  txt(busy?'正在处理…':notice,187,top+125,14,paper,279)
 }
 requestAnimationFrame(render)
}
function drag(px,py){
 const dx=px-69,dy=py-bottom+144,d=Math.max(31,Math.hypot(dx,dy))
 stick={x:dx/d,y:dy/d};goal=null
}
wx.onTouchStart(e=>{
 if(busy||keyboard||!e.touches.length)return
 const px=e.touches[0].clientX*unit,py=e.touches[0].clientY*unit
 const a=links.slice().reverse().find(l=>px>=l.x&&px<=l.x+l.w&&py>=l.y&&py<=l.y+l.h)
 if(a){links=[];return a.fn()}
 if(page)return
 if(Math.hypot(px-69,py-bottom+144)<57)return drag(px,py)
 goal={x:clamp((px-offsetX)/z,40,room?587:1496),y:clamp((py-offsetY)/z,room?150:187,room?530:905)}
})
wx.onTouchMove(e=>{if(stick&&e.touches.length)drag(e.touches[0].clientX*unit,e.touches[0].clientY*unit)})
wx.onTouchEnd(()=>stick=null);wx.onTouchCancel(()=>stick=null)
wx.onHide(()=>{awake=false;stick=goal=null;if(env&&me)api('leave').catch(()=>{})})
wx.onShow(()=>{if(!awake){awake=true;lastPulse=0;requestAnimationFrame(render)}})
window.enterKingdom=r=>{
 delta=r.now-Date.now();today=r.d;me=r.me;people=r.people;show('');pulse()
}
webPortal.restore()
requestAnimationFrame(render)

})(webPortal.bridge)
