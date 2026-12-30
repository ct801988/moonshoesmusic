const $=s=>document.querySelector(s), dialog=$('dialog'), content=$('#content'), audio=$('audio'),room=$('#room'),nav=$('#nav'),menu=$('#menu'),play=$('#play'),seek=$('#seek')
const names=['Moonshoes & Marionettes','Inherently Me','Transient Hours'], covers=['album/1.webp','album/2/1.webp','album/3/1.webp']
const tracks=['','Brand New Day|Small Town Traveler|Coastline Love Affair|Make Someday Tonight|Copilot|Highway 35|Nothing To Report|You As You|Old Dirt Road|Unnatural Disaster|Yours In The Morning|There’s Gonna Be A Day','Greenback Fallacy|Left for Brooklyn|Borrowed Time Café|Just Hold On|Hurry Kills Presence|Unknown Up Ahead|Millionaires in Make Believe|I Choose You|Where Are Those Nights|You Can Stay|Don’t Wait Up on Me|What If I Could']
const videos=['Coastline Love Affair','Moonshoes and Marionettes','Don’t Be Scared Daddy','Millionaires in Make Believe','Homesick for the Future'],ids=['yq1t8xVD9GM','SHwItvth4SM','sSN-GWsNNg4','_yszD95Iu-c','sIIRFZJw9Ro']
const services={'Spotify':'open.spotify.com/artist/3p0NtW15t7tw3GrRLcbaYE','Apple Music':'music.apple.com/us/artist/moonshoes/1894727751','YouTube':'www.youtube.com/@moonshoesmusic','Amazon Music':'music.amazon.com/artists/B0GZ31MZQV/moonshoes'}
const link=(url,t,c='external')=>'<a class="'+c+'" href="https://'+url+'" target="_blank" rel="noopener">'+t+'</a>'
$('#links').innerHTML=Object.entries(services).map(([n,u])=>link(u,n,'')).join('')
let current=0
const cards=names.map((n,i)=>{
const b=document.createElement('button')
b.className='lp';b.style.setProperty('--pos',[44.7,64.7,84.9][i]+'%');b.style.left=[44.7,64.7,84.9][i]+'%';b.setAttribute('aria-label','Open album '+n)
b.innerHTML='<img alt="" src="'+covers[i]+'"><div class="tag"><b>Open Album</b></div>'
b.onclick=()=>openAlbum(i);$('#shelf').append(b);return b})
function choose(i){current=(i+3)%3;cards.forEach((b,k)=>b.classList.toggle('active',current===k))}
choose(0)
$('.prev').onclick=()=>choose(current-1);$('.next').onclick=()=>choose(current+1)
let start
room.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
room.ontouchend=e=>{if(!start)return;let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){e.preventDefault();choose(current-Math.sign(dx))}start=null}
function toggleMenu(on){nav.classList.toggle('show',on);menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>toggleMenu(!nav.classList.contains('show'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)})
document.onkeydown=e=>{if(e.key==='Escape')toggleMenu(false)}
function show(title,html){content.innerHTML='<h2 id="heading">'+title+'</h2>'+html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
$('#closeBtn').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&& !document.elementFromPoint(e.clientX,e.clientY)?.closest('#content')){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
dialog.onclose=()=>content.replaceChildren()
const page=$('#page'),routes=['marionettes','inherently-me','transient-hours']
tracks[0]='Moonshoes and Marionettes|All My Friends Know Your Name|Hold Me at the Red Light|Don’t Be Scared Daddy|Steady in the Water|We Got the Flipside|Little Things Lost|Homesick for the Future|Frayed Strings Sing|Let Fate Take the Wheel|Can I Help Me?|Forever Ago Yesterday'
const notes=[
'Somewhere between where we’ve been and where we’re going, life has a way of pulling the strings. Moonshoes & Marionettes explores love, loss, resilience, and the uncertainty of what comes next.',
'Inherently Me is an easygoing blend of country and coastal pop, rooted in small-town familiarity and a longing to get away. From the comforts of home to the freedom of the open road, these twelve songs offer a reminder to enjoy a little more of today.',
'A voicemail arrives from an older version of yourself. A café offers ten more minutes with someone you’ve lost. Across twelve songs, Transient Hours explores the space between the lives we live and the thoughts we keep to ourselves.'
]
function otherAlbums(i,position){
 const links=names.map((name,k)=>k===i?'':'<a href="#'+routes[k]+'">'+name+'</a>').filter(Boolean)
 return '<nav class="other" aria-label="Other albums, '+position+'">'+links.join('<span aria-hidden="true">·</span>')+'</nav>'
}
function openAlbum(i){choose(i);location.hash=routes[i]}
const lengths=['4:20 3:21 3:12 3:54 3:42 3:15 3:24 3:27 3:18 3:22 2:39 3:58','2:44 4:14 3:24 3:27 3:16 3:32 3:28 3:22 3:17 3:30 3:16 3:15','3:14 2:53 4:24 3:40 3:39 3:30 3:07 3:06 3:15 3:09 3:28 2:35']
const roots=['album/','album/2/','album/3/']
function outlets(i){
 const q=encodeURIComponent('Moonshoes '+names[i].replace('&','and'))
 return '<div class="outlets"><small>FIND ALBUM ON</small><div>'+link('open.spotify.com/search/'+q+'/albums','Spotify')+link('music.apple.com/us/search?term='+q,'Apple Music')+link('music.youtube.com/search?q='+q,'YouTube Music')+link('music.amazon.com/albums/'+['B0H23L7NNZ','B0HTB1RSNT','B0HTB8NMGG'][i],'Amazon Music')+'</div><div>'+link('elasticstage.com/moonshoes/releases/'+['moonshoes-and-marionettes','inherently-me','transient-hours'][i]+'-album','Buy vinyl','action external')+'</div></div>'
}
function songs(i){
 return '<div class="sides">'+[0,1].map(side=>'<section><small>SIDE '+(side?'B':'A')+'</small><ol>'+tracks[i].split('|').slice(side*6,side*6+6).map((n,k)=>{
 const j=k+side*6
 return '<li><span>'+String(j+1).padStart(2,'0')+'</span>'+(j?n:'<button title="Play 45-second preview" data-preview="'+i+'"><svg class="mini" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" stroke="#897860" fill="#101014"/><g class="glints" fill="#a9a6a1" opacity=".72"><path d="M5 4A10.63 10.63 0 0 1 9 1.8L12 12Z"/><path d="M19 20A10.63 10.63 0 0 1 15 22.2L12 12Z"/></g><circle cx="12" cy="12" r="9" fill="none" stroke="#353333"/><circle cx="12" cy="12" r="7" fill="#f6cb90"/><path class="startGlyph" d="M9.4 8L16.5 12 9.4 16Z"/><path class="stopGlyph" d="M9 8.5h2v7H9zM13 8.5h2v7h-2z"/></svg>'+n+'</button>')+'<time>'+lengths[i].split(' ')[j]+'</time></li>'
 }).join('')+'</ol></section>').join('')+'</div>'
}
function catalog(){return '<h2>Albums</h2><div class="grid">'+names.map((n,i)=>'<section><a href="#'+routes[i]+'"><img src="'+covers[i]+'" alt=""><small>TSW00'+(i+1)+' · 12 TRACKS</small><h3>'+n+'</h3></a><a class="detail action" href="#'+routes[i]+'">Explore album →</a>'+songs(i)+outlets(i)+'</section>').join('')+'</div>'}
const videoAlbums=[1,0,0,2,0]
function thumb(j){
 return '<img alt="" src="https://i.ytimg.com/vi/'+ids[j]+'/mqdefault.jpg" onerror="this.onerror=null;this.src=\''+roots[videoAlbums[j]]+([1,1,2,1,3][j])+'.webp\'">'
}
function picks(i){
 return '<div class="list">'+videos.map((n,j)=>i!=null&&i!==videoAlbums[j]?'':'<button onclick="'+(i==null?'video('+j+',false)':'watchVideo('+j+')')+'">'+thumb(j)+'<span>'+n+'</span></button>').join('')+'</div>'
}
function album(i){
 return '<div class="record"><div><button id="zoom" aria-label="Enlarge artwork"><img src="'+covers[i]+'" alt="'+names[i]+'"></button><div class="switch"><button aria-pressed="true">Front cover</button><button aria-pressed="false">Back cover</button></div></div><section><small>MOONSHOES</small><h2>'+names[i]+'</h2><small>Thompson Soundworks / TSW00'+(i+1)+' · 12″ LP · 33⅓ RPM</small><p>'+notes[i]+'</p><div class="albumActions"><button class="action" data-preview="'+i+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="startGlyph" d="M5 3L21 12 5 21Z"/><path class="stopGlyph" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>Preview</button><button class="action" id="songs">12 Tracks ↓</button><button class="action" id="view">Explore Vinyl ↓</button><button class="action" onclick="document.getElementById(\'related\').scrollIntoView()">Music Videos ↓</button></div><span class="feedback" role="status"></span>'+outlets(i)+'</section></div><section id="tracks"><h3>Track List</h3>'+songs(i)+'</section><section id="vinyl"><h3>Explore Vinyl</h3><iframe class="viewer" title="Interactive vinyl edition" src="'+roots[i]+'index.html"></iframe><div class="read">Read lyrics on the inner sleeve <button class="action" onclick="readSleeve('+i+',3)">Side A</button><button class="action" onclick="readSleeve('+i+',4)">Side B</button></div></section><section id="related"><h3>Videos From This Album</h3>'+picks(i)+'</section>' + otherAlbums(i,'bottom')
}
function readSleeve(i,k){
 show(names[i]+' · Side '+(k===3?'A':'B'),'<div class="tools"><button aria-label="Zoom out">−</button><output>100%</output><button aria-label="Zoom in">+</button><button>Reset</button><small>Scroll or pinch to zoom · Drag to move</small></div><div class="reader" tabindex="0" aria-label="Lyrics. Use plus and minus to zoom and arrow keys to move."><img src="'+roots[i]+k+'.png" alt="Printed lyrics"></div>')
 const area=$('.reader'),img=area.firstChild,buttons=document.querySelectorAll('.tools button'),points=new Map()
 img.onerror=()=>{img.onerror=null;img.src=roots[i]+k+'.webp'}
 let scale=1,x=0,y=0
 function draw(){
  const clamp=(v,d)=>Math.sign(v)*Math.min(Math.abs(v),Math.max(0,d/2))
  x=clamp(x,img.offsetWidth*scale-area.clientWidth)
  y=clamp(y,img.offsetHeight*scale-area.clientHeight)
  img.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
  $('.tools output').textContent=Math.round(scale*100)+'%'
  buttons[0].disabled=scale===1;buttons[1].disabled=scale===14
  area.classList.toggle('enlarged',scale>1)
 }
 function zoom(f,cx=0,cy=0){
  const z=Math.min(14,Math.max(1,scale*f))
  x=cx+(x-cx)*z/scale;y=cy+(y-cy)*z/scale;scale=z;draw()
 }
 buttons[0].onclick=()=>zoom(1/1.5);buttons[1].onclick=()=>zoom(1.5);buttons[2].onclick=()=>zoom(1/scale)
 function point(e){const r=area.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]}
 area.onwheel=e=>{e.preventDefault();zoom(Math.exp(-Math.max(-250,Math.min(250,e.deltaY*(e.deltaMode?16:1)))*.003),...point(e))}
 area.ondblclick=e=>zoom(scale>1?1/scale:4,...point(e))
 area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);points.set(e.pointerId,point(e))}
 area.onlostpointercapture=area.onpointercancel=area.onpointerup=e=>points.delete(e.pointerId)
 function gesture(){const [a,b=a]=points.values();return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]}
 area.onpointermove=e=>{
  if(!points.has(e.pointerId))return
  const [u,v,d]=gesture();points.set(e.pointerId,point(e))
  const [m,n,l]=gesture();x+=m-u;y+=n-v;zoom(d?l/d:1,m,n)
 }
 area.onkeydown=e=>{
  const delta={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key]
  if(delta){e.preventDefault();x+=delta[0];y+=delta[1];draw()}
  if(['+','=','-','0'].includes(e.key))zoom(e.key==='0'?1/scale:e.key==='-'?1/1.5:1.5)
 }
 const observer=new ResizeObserver(draw);observer.observe(area);observer.observe(img)
 dialog.addEventListener('close',()=>observer.disconnect(),{once:true});draw()
}
let requested=null,selected=0
function watchVideo(j){requested=j;location.hash='videos'}
function setTheater(wide){
 const scene=$('.scene'),control=$('#resizeTV')
 if(!scene||!control)return
 scene.classList.toggle('wide',wide)
 control.title=wide?'Return to TV':'Expand video'
 control.setAttribute('aria-label',control.title)
 control.setAttribute('aria-expanded',String(wide))
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')setTheater(false)})
function video(i,start=false){
 selected=i
 if(start)stopPreview()
 const resize=$('#resizeTV')
 resize.hidden=!start
 setTheater(false)
 resize.onclick=()=>setTheater(!$('.scene').classList.contains('wide'))
 $('#screen').innerHTML=start?'<iframe allowfullscreen webkitallowfullscreen allow="autoplay; fullscreen *; encrypted-media; picture-in-picture" title="'+videos[i]+'" src="https://www.youtube-nocookie.com/embed/'+ids[i]+'?autoplay=1&fs='+(compact.matches?1:0)+'&playsinline=1"></iframe>':'<button onclick="video('+i+',true)" aria-label="Play '+videos[i]+'">'+thumb(i)+'▶</button>'
 if(!start){
   const poster=$('#screen img'), high=new Image()
   high.onload=()=>{if(high.naturalWidth>320)poster.src=high.src}
   high.src='https://i.ytimg.com/vi/'+ids[i]+'/maxresdefault.jpg'
 }

 document.querySelectorAll('.list button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
function route(){

queueOpen(false)
const key=location.hash.slice(1),i=routes.indexOf(key)
if(dialog.open)dialog.close()
toggleMenu(false)
const home=i<0&&!['albums','videos','about','book'].includes(key)
if(home)setDim(false)
$('main').hidden=!home;page.hidden=home
page.className=key==='book'?'nature':''
let text=''
if(i>=0)text=album(i)
if(key==='albums')text=catalog()
if(key==='book')stopPreview()
if(key==='videos'){
 page.className='cinema'
 text='<div class="scene"><div class="tv"><div id="screen"></div><button id="resizeTV" hidden aria-controls="screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10V4h6M14 4h6v6M4 14v6h6M14 20h6v-6"/></svg><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9h6V3M15 3v6h6M3 15h6v6M15 21v-6h6"/></svg>Return to TV</span></button></div></div>'+picks()
}
if(key==="about")text=`<section class="story notebook"><small>THE SONGWRITER’S NOTEBOOK</small><h2>About Moonshoes</h2>
<p>I wrote the first Moonshoes song for myself. I had a lot on my mind, and writing had always been the easiest way for me to sort things out. So I tried putting some of those thoughts into a song. Then I wrote another.</p>
<p>Some songs start with a conversation I had with someone. Others start with one I’ve had a hundred times in my own head. By the time I’m done writing, the people might be different and the story might take place somewhere I’ve never been. The feeling is usually the part I keep.</p>
<p>For a long time, I was the only person I pictured listening to these songs. Sharing them took some getting used to. If there’s even one line in one song that makes you think, “I’ve felt that too,” I’m glad I did.</p>
<p><em>— Chad Thompson</em></p>
<div class="credit">Moonshoes · A Thompson Soundworks Project · <span>℗ &amp; © 2026 Chad Thompson</span></div></section>`
if(key==='book')text='<div class="story"><small>BOOK ONE · MUSIC BY MOONSHOES</small><h2>Nature’s Company</h2><p>Twelve illustrated stories, each with a song of its own.</p><p>The book companion is in development. Families will be able to listen to all twelve songs without a subscription.</p></div>'
const back='<a class="back" href="#home">← Listening Room</a>'
page.innerHTML=home?'':(i>=0?'<div class="albumHeader">'+back+otherAlbums(i,'top')+'</div>':back)+text
document.title=(i>=0?names[i]:({book:'Nature’s Company',videos:'Videos',about:'About',albums:'Albums'})[key]||'Listening Room')+' · Moonshoes'
if(i>=0){
const sides=document.querySelectorAll('.switch button')
sides.forEach((b,j)=>b.onclick=()=>{sides.forEach(c=>c.setAttribute('aria-pressed',b===c));$('#zoom img').src=roots[i]+(1+j)+'.webp';$('#zoom img').alt=names[i]+' '+b.textContent})
$('#zoom').onclick=()=>show(names[i],$('#zoom img').outerHTML)
$('#songs').onclick=()=>$('#tracks').scrollIntoView()
$('#view').onclick=()=>$('#vinyl').scrollIntoView()
}
if(key==='videos'){video(requested??0,false);requested=null}
page.querySelectorAll('[data-preview]').forEach(b=>b.addEventListener('click',()=>{
 const j=Number(b.dataset.preview)
 toggleClip(j)
}))
reflect()
window.scrollTo(0,0)
}
function setDim(on){
 room.classList.toggle('dim',on)
 const lamp=$('[data-go=light]')
 lamp.setAttribute('aria-label',on?'Restore lights':'Dim lights')
 lamp.setAttribute('aria-pressed',String(on))
}
const actions={albums(){location.hash='albums'},videos(){location.hash='videos'},about(){location.hash='about'},book(){location.hash='book'},
light(){setDim(!room.classList.contains('dim'))},
listen(){queueOpen(queue.hidden)}
}
document.querySelectorAll('[data-go]').forEach(b=>{if(b.classList.contains('spot'))b.setAttribute('aria-label',b.textContent);b.onclick=()=>actions[b.dataset.go]()})
const queue=$('#queue'),song=$('#song'),wax=$('#wax'),deck=$('#deck'),arm=$('#arm')
const compact=matchMedia('(max-width:820px),(max-aspect-ratio:10/11)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
compact.addEventListener("change",()=>{if(compact.matches)setTheater(false)})
roots.forEach(path=>{const label=new Image();label.src=path+'5.webp'})
let clips=names.map((n,i)=>({album:i,title:tracks[i].split('|')[0],url:i+'.mp3'})),idx=-1,flight,drop,seq=0
function queueOpen(open){queue.hidden=!open;song.setAttribute('aria-expanded',open)}
const prevTrack=$('#prevTrack'),nextTrack=$('#skip')
queue.innerHTML='<small>PREVIEWS · 45 SEC</small>'+clips.map((c,j)=>'<button type="button" data-track="'+j+'"><small>'+names[j]+'</small><span>▶ &nbsp;'+c.title+'</span></button>').join('')
queue.querySelectorAll('button').forEach((b,j)=>b.addEventListener('click',()=>{queueOpen(false);toggleClip(j)}))
let lead=0,slide
function transport(){
 prevTrack.hidden=nextTrack.hidden=seek.hidden=idx<0
 song.textContent=idx<0?'Preview a song':clips[idx].title
 queue.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===idx))
}
document.addEventListener('click',e=>{if(!e.target.closest('#queue,[data-go=listen]'))queueOpen(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')queueOpen(false)})
function toggleClip(j){
 if(j!==idx||audio.ended||audio.error)return cue(j)
 if(!audio.paused)return stopPreview()
 silenceVideo();startAudio()
}
function reflect(){
 document.querySelectorAll('.sides [data-preview],#queue [data-track]').forEach(btn=>{
  const i=Number(btn.dataset.preview??btn.dataset.track)
  const active=i===idx&&!audio.paused&&!audio.ended&&!audio.error
  const action=active?'Pause':i===idx&&!audio.ended&&!audio.error?'Resume':'Play'
  btn.classList.toggle('live',active)
  btn.title=action+' preview of '+clips[i].title
  btn.setAttribute('aria-label',btn.title)
  if(btn.hasAttribute('data-track'))btn.querySelector('span').textContent=(active?'Ⅱ  ':'▶  ')+clips[i].title
 })

 const b=$('.record [data-preview]')
 if(!b)return
 const chosen=Number(b.dataset.preview)===idx
 const playing=chosen&&!audio.paused&&!audio.ended&&!audio.error
 b.classList.toggle('live',playing)
 b.setAttribute('aria-label',(playing?'Pause':'Play')+' preview of '+clips[Number(b.dataset.preview)].title)
 $('.feedback').textContent=chosen?(audio.error?'Couldn’t load preview. Try again.':clips[idx].title+' · 45-second preview'):''
}
audio.addEventListener('play',reflect)
audio.addEventListener('pause',reflect)
audio.addEventListener('error',()=>{spin(false);reflect()})
function spin(on){room.classList.toggle('playing',on);play.classList.toggle('live',on);play.setAttribute('aria-label',on?'Pause preview':'Start preview')}
function placeDisc(i,delay,same){
 slide?.cancel();flight?.cancel();drop?.cancel()
 wax.hidden=false;wax.firstChild.src=roots[i]+'5.webp'
 cards.forEach(b=>b.classList.remove('source'))
 if(!delay)return
 if(!same){
 const card=cards[i], c=card.getBoundingClientRect(), p=deck.getBoundingClientRect()
 let x=c.left+c.width/2-p.left-p.width/2,y=c.top+c.height/2-p.top-p.height/2,s=c.width*.96/p.width,dx=c.width, shift=Math.max(0,c.right+dx-room.getBoundingClientRect().right+9); dx-=shift; if(shift)slide=card.firstChild.animate([{transform:"translateX(0)"},{transform:"translateX(-"+shift+"px)",offset:.39},{transform:"translateX(-"+shift+"px)",offset:.45},{transform:"translateX(0)",offset:.78},{transform:"translateX(0)"}],{duration:delay*.81,easing:"ease-in-out"})
 card.classList.add('source')
 const frame=(x,y,k,a,z,offset)=>({transform:'translate('+x+'px,'+y+'px) rotateX('+a+'deg) scale('+k+')',zIndex:z,offset})
 flight=wax.animate([frame(x,y,s,0,2,0),frame(x+dx,y,s,0,2,.39),frame(x+dx,y,s,0,4,.40),frame(.44*(x+dx),y*.51,s,24,4,.67),frame(0,-p.width*.11,1,78,4,.90),frame(0,0,1,78,4,1)],{duration:delay*.81,easing:'ease-in-out'})
 flight.onfinish=()=>card.classList.remove('source')
 }
 drop=arm.animate([{transform:'rotate(0deg)'},{transform:'rotate(0deg)',offset:same?.1:.76},{transform:'rotate(22deg) translateY(-2px)',offset:.94},{transform:'rotate(18deg)'}],delay)
}
function silenceVideo(){if($('#screen iframe'))video(selected)}
function stopPreview(){
 seq++;audio.pause();spin(false);flight?.finish();slide?.finish();drop?.cancel()
 if(audio.readyState&&audio.currentTime<lead)audio.currentTime=lead
}
function startAudio(){
 const ticket=++seq
 spin(true)
 audio.play().catch(()=>{if(ticket===seq){spin(false);song.textContent='Tap play to retry';reflect()}})
}
function cue(j){
 silenceVideo();queueOpen(false)
 const same=idx===j
 const delay=compact.matches||reduce.matches||$('main').hidden||document.hidden||same?0:idx<0?2450:1750
 idx=j;choose(j);transport();seek.value=0
 lead=delay/1000
 audio.src=j+(delay?'-'+delay:'')+'.mp3'
 startAudio();reflect()
 placeDisc(j,delay,same)
}
audio.onplaying=()=>spin(true)
audio.onpause=()=>{if(audio.paused&&!audio.ended)spin(false)}
audio.ontimeupdate=()=>{
 const t=Math.max(0,audio.currentTime-lead)
 seek.value=t;arm.style.setProperty('--groove',(18+t*.035)+'deg')
}
seek.oninput=()=>{if(audio.readyState){audio.currentTime=lead+Number(seek.value);flight?.finish();slide?.finish();drop?.cancel()}}
audio.onended=()=>{if(idx<2)cue(idx+1);else{spin(false);idx=-1;transport();reflect()}}
play.onclick=()=>{if(idx<0)return cue(0);if(!audio.paused)stopPreview();else{silenceVideo();startAudio()}}
prevTrack.onclick=()=>cue((idx+2)%3)
nextTrack.onclick=()=>cue((idx+1)%3)
window.addEventListener('hashchange',route);route()
const drivers=[49.3,80].map(x=>{
 const el=document.createElement('div');el.className='woofer';el.style.setProperty('--center',x+'cqw');room.append(el);return el
})
let last=0
function pulse(t){
 if(t-last>34){
 const v=(!reduce.matches&&!audio.paused&&!document.hidden&&!$('main').hidden&&bass[idx]?.[Math.floor((audio.currentTime-lead)*25)])||0
 drivers.forEach(el=>el.style.transform='scale('+(1+v*.00031)+')')
 last=t
 }
 requestAnimationFrame(pulse)
}
requestAnimationFrame(pulse)
