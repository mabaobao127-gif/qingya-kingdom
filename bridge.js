'use strict'
const webPortal=(()=>{
 const $=id=>document.getElementById(id),stage=$('stage'),world=$('world')
 const endpoint='https://qingya-kingdom-d8gajfuhn98183558-1574429280.ap-shanghai.app.tcloudbase.com/qingya'
 const key='qingya.session.v1'
 let current,active=false,opened=false,done,complete,first=true
 const on={},size={windowWidth:stage.clientWidth,windowHeight:stage.clientHeight,pixelRatio:window.devicePixelRatio||1,statusBarHeight:23,safeArea:{bottom:stage.clientHeight-25}}
 const encode=s=>new TextEncoder().encode(s)
 const hex=a=>Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join('')
 const digest=s=>crypto.subtle.digest('SHA-256',encode(s))
 const read=storage=>{try{return JSON.parse(window[storage].getItem(key))}catch{return null}}
 const clear=()=>{for(const name of ['localStorage','sessionStorage'])try{window[name].removeItem(key)}catch{}}
 async function request(data){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000)
  try{
   const res=await fetch(endpoint,{method:'POST',body:JSON.stringify(data),headers:{'Content-Type':'text/plain;charset=UTF-8'},cache:'no-store',credentials:'omit',signal:controller.signal,redirect:'error',keepalive:data.op==='leave'})
   const r=await res.json()
   if(!r||(!r.error&&!r.now&&!r.cards&&!r.ok&&!r.image&&data.op!=='leave'))throw Error()
   return r
  }catch{throw Error('!连接不到腾讯云，请检查网络后重试')}
  finally{clearTimeout(timer)}
 }
 function start(r){
  if(!r.me||!Array.isArray(r.people))throw Error('!没有收到成员资料，请重试')
  $('password').value='';$('welcome').hidden=true
  active=true;window.enterKingdom(r)
 }
 function status(msg){$('status').textContent=msg}
 function busy(value){$('submit').disabled=value;$('submit').textContent=value?'正在连接…':'进入星灯广场'}
 function error(err){status(err.message.startsWith('!')?err.message.slice(1):'暂时无法登录，请重试')}
 async function restore(){
  current=read('sessionStorage')||read('localStorage')
  if(!current)return
  busy(true);$('account').value=current.account
  try{
   const r=await request({...current,op:'login'})
   if(r.reauth){clear();current=null;status('登录已过期，请重新登录');return}
   if(r.error)throw Error('!'+r.error)
   start(r)
  }catch(e){error(e)}finally{busy(false)}
 }
 $('signin').onsubmit=async ev=>{
  ev.preventDefault()
  if($('submit').disabled)return
  const account=$('account').value.trim().toUpperCase(),pwd=$('password').value.trim()
  if(!/^G4-(0[1-9]|[12]\d|30)$/.test(account)||!pwd)return status('请输入成员编号和个人密码，例如 G4-01')
  if(!window.crypto?.subtle)return status('请在支持安全登录的新版微信或浏览器中打开')
  busy(true);status('')
  try{
   const token=hex(crypto.getRandomValues(new Uint8Array(32))),fingerprint=hex(await digest(token))
   const {now}=await request({op:'clock'})
   const k=await crypto.subtle.importKey('raw',await digest(pwd),{name:'HMAC',hash:'SHA-256'},false,['sign'])
   const proof=hex(await crypto.subtle.sign('HMAC',k,encode('qingya-web:'+account+':'+now+':'+fingerprint)))
   const r=await request({op:'signin',account,at:now,proof,digest:fingerprint})
   if(r.error)throw Error('!'+r.error)
   current={account,token};clear()
   try{window[$('remember').checked?'localStorage':'sessionStorage'].setItem(key,JSON.stringify(current))}catch{}
   start(r)
  }catch(e){error(e)}finally{busy(false)}
 }
 async function logout(){
  if(!confirm('退出当前账号？云端打卡会保留。'))return
  active=false;clear()
  try{await request({...current,op:'logout'})}catch{alert('本机已退出，云端会话未能确认撤销。')}
  location.reload()
 }
 const bridge={
  getWindowInfo:()=>size,
  createCanvas(){if(first){first=false;return world}return document.createElement('canvas')},
  createImage:()=>new Image(),
  onKeyboardConfirm:fn=>done=fn,onKeyboardComplete:fn=>complete=fn,
  showKeyboard({defaultValue,maxLength}){
   const box=$('words');box.maxLength=maxLength;box.value=defaultValue
   $('promptTitle').textContent=maxLength===60?'给伙伴留言':'写下今天的打卡'
   $('editor').showModal();box.focus()
  },
  hideKeyboard:()=>$('editor').close(),
  chooseImage({success,fail}){
   const input=$('attach');input.value=''
   input.onchange=()=>{
    const f=input.files[0];if(!f)return
    const reader=new FileReader();reader.onerror=()=>fail({errMsg:'read'});reader.onload=()=>success({tempFilePaths:[reader.result]});reader.readAsDataURL(f)
   };input.click()
  },
  showModal:({title,content})=>alert(title+'\n'+content),
  cloud:{async callFunction({data}){
   if(!active)throw Error('!请先登录')
   const r=await request({...data,...current})
   if(r.reauth&&active){active=false;clear();location.reload()}
   return {result:r}
  }},
  onTouchStart:f=>on.down=f,onTouchMove:f=>on.move=f,onTouchEnd:f=>on.up=f,onTouchCancel:f=>on.cancel=f,
  onHide:f=>on.hide=f,onShow:f=>on.show=f
 }
 $('entry').onsubmit=ev=>{ev.preventDefault();const value=$('words').value.trim();if(value)done({value})}
 $('cancel').onclick=()=>$('editor').close()
 $('editor').onclose=()=>{complete?.();$('words').value=''}
 function send(e,type){
  if(!active||!e.isPrimary)return
  const b=world.getBoundingClientRect()
  on[type]?.({touches:[{clientX:(e.clientX-b.left)*size.windowWidth/b.width,clientY:(e.clientY-b.top)*size.windowHeight/b.height}]})
 }
 world.onpointerdown=e=>{world.setPointerCapture(e.pointerId);send(e,'down')}
 world.onpointermove=e=>{if(e.buttons)send(e,'move')}
 world.onpointerup=e=>send(e,'up');world.onpointercancel=e=>send(e,'cancel')
 let hidden=false
 function visible(v){if(hidden===!v)return;hidden=!v;if(v)on.show?.();else on.hide?.()}
 document.addEventListener('visibilitychange',()=>visible(!document.hidden))
 window.addEventListener('pagehide',()=>visible(false));window.addEventListener('pageshow',()=>visible(true))
 return {bridge,restore,logout}
})()
