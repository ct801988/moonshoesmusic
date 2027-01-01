const $=s=>document.querySelector(s), dialog=$('dialog'), content=$('#content'), audio=$('audio'),room=$('#room'),nav=$('#nav'),menu=$('#menu'),play=$('#play'),seek=$('#seek')
const names=['Moonshoes & Marionettes','Inherently Me','Transient Hours'], covers=['/album/1.webp','/album/2/1.webp','/album/3/1.webp']
const tracks=['','Brand New Day|Small Town Traveler|Coastline Love Affair|Make Someday Tonight|Copilot|Highway 35|Nothing To Report|You As You|Old Dirt Road|Unnatural Disaster|Yours In The Morning|There’s Gonna Be A Day','Greenback Fallacy|Left for Brooklyn|Borrowed Time Café|Just Hold On|Hurry Kills Presence|Unknown Up Ahead|Millionaires in Make Believe|I Choose You|Where Are Those Nights|You Can Stay|Don’t Wait Up on Me|What If I Could']
const videos=['Coastline Love Affair','Moonshoes and Marionettes','Don’t Be Scared Daddy','Millionaires in Make Believe','Homesick for the Future'],ids=['yq1t8xVD9GM','SHwItvth4SM','sSN-GWsNNg4','_yszD95Iu-c','sIIRFZJw9Ro']
const services={'Spotify':'open.spotify.com/artist/3p0NtW15t7tw3GrRLcbaYE','Apple Music':'music.apple.com/us/artist/moonshoes/1894727751','YouTube':'www.youtube.com/@moonshoesmusic','Amazon Music':'music.amazon.com/artists/B0GZ31MZQV/moonshoes'}
const link=(url,t,c='external')=>'<a class="'+c+'" href="https://'+url+'" target="_blank" rel="noopener">'+t+'</a>'
// Footer only. Keep the album-specific destinations and text in outlets().
const marks={
 'Spotify':'<circle cx="16" cy="16" r="14"/><g fill="none" stroke="var(--ink)" stroke-linecap="round"><path stroke-width="2.8" d="M7 12Q16 9 25 13.5"/><path stroke-width="2.3" d="M8.3 16.7Q16 14 23 18.3"/><path stroke-width="1.9" d="M9.3 21Q16 19 21.4 22.1"/></g>',
 'Apple Music':'<rect x="2" y="2" width="28" height="28" rx="6.5"/><path fill="var(--ink)" d="M23 6.5Q24 6.3 24 7.5V20c0 4.1-6.5 4.7-6.5 1.4 0-2.2 2.1-2.6 4.1-3q.9-.15.9-1V11l-9 1.9v9.5c0 4.2-6.6 4.6-6.6 1.4 0-2.2 2.2-2.7 4.2-3q.9-.2.9-1V9.7q0-.8.8-1Z"/>',
 'YouTube':'<path fill-rule="evenodd" d="M16 5.5C3 5.5 2 6 1.3 10.5a37 37 0 0 0 0 11C2 26 3 26.5 16 26.5S30 26 30.7 21.5a37 37 0 0 0 0-11C30 6 29 5.5 16 5.5ZM13 11.4v9.2l8-4.6Z"/>',
 'Amazon Music':'<text x="16" y="18.2" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" letter-spacing="-.7" font-size="11.6">music</text><path d="M3 20Q14 26 27 20.4Q27.8 20.4 27.3 21.2Q16 30 2.6 20.7Q2 20 3 20M24 19.5Q27.5 17.5 30 19Q30 22.2 27.6 24Q28.6 20.2 28 19.9Z"/>'
}
$('#links').innerHTML=Object.entries(services).map(([n,u])=>
 '<a href="https://'+u+'" target="_blank" rel="noopener" aria-label="'+n+'" title="'+n+'"><svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor">'+marks[n]+'</svg></a>').join('')
let current=0
const cards=names.map((n,i)=>{
const b=document.createElement('button')
b.className='lp';b.style.setProperty('--pos',[44.971,56.787,68.848][i]+'%');b.style.left=[44.971,56.787,68.848][i]+'%';b.setAttribute('aria-label','Open album '+n)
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
 if(position==='bottom'&&matchMedia('(max-width:820px),(max-aspect-ratio:10/11)').matches){
  return '<nav class="other footCycle" aria-label="Other albums">'+[-1,1].map(step=>{
   const k=(i+step+3)%3
   return '<a class="'+(step<0?'earlier':'later')+'" href="'+paths[routes[k]]+'">'+names[k]+'</a>'
  }).join('')+'</nav>'
 }
 const links=names.map((name,k)=>k===i?'':'<a class="'+(k<i?'earlier':'later')+'" href="'+paths[routes[k]]+'">'+name+'</a>').filter(Boolean)
 return '<nav class="other" aria-label="Other albums, '+position+'">'+links.join('<span aria-hidden="true">·</span>')+'</nav>'
}
function openAlbum(i){choose(i);navigate(routes[i])}
const lengths=['4:20 3:21 3:12 3:54 3:42 3:15 3:24 3:27 3:18 3:22 2:39 3:58','2:44 4:14 3:24 3:27 3:16 3:32 3:28 3:22 3:17 3:30 3:16 3:15','3:14 2:53 4:24 3:40 3:39 3:30 3:07 3:06 3:15 3:09 3:28 2:35']
const roots=['/album/','/album/2/','/album/3/']
function outlets(i){
 const playlist=['OLAK5uy_lBxff-Iohe_k4YWOmm8RGfmFKU3plQ9CU','OLAK5uy_mHqGNEv0bzerZM8_JT9YeJUI6EAo1Yaws','OLAK5uy_keCawap0k-mN3483YRInTPipdoPFhf7nM'][i]
 return '<div class="outlets"><small>FIND ALBUM ON</small><div class="stores">'+link('open.spotify.com/album/'+['3Hoh4sS7MCTVmEPXvpmNQs','6odzNS1VSB6AQnQ6RyR8KQ','1Ji9Dsef5KRy5SVXJDopCt'][i],'Spotify')+'<span aria-hidden="true">·</span>'+link('music.apple.com/us/album/'+['moonshoes-and-marionettes/6770265767','inherently-me/6840860749','transient-hours/6840874026'][i],'Apple Music')+'<span aria-hidden="true">·</span>'+link('music.youtube.com/playlist?list='+playlist,'YouTube Music')+'<span aria-hidden="true">·</span>'+link('music.amazon.com/albums/'+['B0H23L7NNZ','B0HTB1RSNT','B0HTB8NMGG'][i],'Amazon Music')+'</div><div>'+link('elasticstage.com/moonshoes/releases/'+['moonshoes-and-marionettes','inherently-me','transient-hours'][i]+'-album','Buy Vinyl','action external')+'</div></div>'
}
function songs(i){
 return '<div class="sides">'+[0,1].map(side=>'<section><small>SIDE '+(side?'B':'A')+'</small><ol>'+tracks[i].split('|').slice(side*6,side*6+6).map((n,k)=>{
 const j=k+side*6, preview=clips.findIndex(c=>c.album===i&&c.track===j)
 return '<li><span>'+String(j+1).padStart(2,'0')+'</span>'+(preview<0?n:'<button title="Play 45-second preview" data-preview="'+preview+'"><svg class="mini" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" stroke="#897860" fill="#101014"/><g class="glints" fill="#a9a6a1" opacity=".72"><path d="M5 4A10.63 10.63 0 0 1 9 1.8L12 12Z"/><path d="M19 20A10.63 10.63 0 0 1 15 22.2L12 12Z"/></g><circle cx="12" cy="12" r="9" fill="none" stroke="#353333"/><circle cx="12" cy="12" r="7" fill="#f6cb90"/><path class="startGlyph" d="M9.4 8L16.5 12 9.4 16Z"/><path class="stopGlyph" d="M9 8.5h2v7H9zM13 8.5h2v7h-2z"/></svg>'+n+'</button>')+'<time>'+lengths[i].split(' ')[j]+'</time></li>'
 }).join('')+'</ol></section>').join('')+'</div>'
}
function catalog(){return '<h2>Albums</h2><div class="grid">'+names.map((n,i)=>'<section><a href="'+paths[routes[i]]+'"><img src="'+covers[i]+'" alt=""><small>TSW00'+(i+1)+' · 12 TRACKS</small><h3>'+n+'</h3></a><a class="detail action" href="'+paths[routes[i]]+'">Explore Album →</a>'+songs(i)+outlets(i)+'</section>').join('')+'</div>'}
const videoAlbums=[1,0,0,2,0]
function thumb(j){
 return '<img alt="" src="https://i.ytimg.com/vi/'+ids[j]+'/mqdefault.jpg" onerror="this.onerror=null;this.src=\''+roots[videoAlbums[j]]+([1,1,2,1,3][j])+'.webp\'">'
}
function videoCaption(title,j){
 const split=[1,2,2,2,2][j], words=title.split(' ')
 return words.slice(0,split).join(' ')+' <br class="captionBreak">'+words.slice(split).join(' ')
}
function picks(i){
 return '<div class="list">'+videos.map((n,j)=>i!=null&&i!==videoAlbums[j]?'':'<button onclick="'+(i==null?'video('+j+',false)':'watchVideo('+j+')')+'">'+thumb(j)+'<span>'+(i==null?videoCaption(n,j):n)+'</span></button>').join('')+'</div>'
}
function album(i){
 return '<div class="record" data-album="'+i+'"><div><button id="zoom" aria-label="Enlarge artwork"><img src="'+covers[i]+'" alt="'+names[i]+'"></button><div class="switch"><button aria-pressed="true">Front Cover</button><button aria-pressed="false">Back Cover</button></div></div><section><small>MOONSHOES</small><h2>'+names[i]+'</h2><small>Thompson Soundworks · TSW00'+(i+1)+' · 12″ LP · 33⅓ RPM</small><p>'+notes[i]+'</p><div class="albumActions"><button class="action" data-preview="'+firstClip(i)+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="startGlyph" d="M5 3L21 12 5 21Z"/><path class="stopGlyph" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>Preview</button><button class="action" id="songs">12 Tracks ↓</button><button class="action" id="view">Explore Vinyl ↓</button><button class="action" onclick="document.getElementById(\'related\').scrollIntoView()">Music Videos ↓</button></div><span class="feedback" role="status"></span>'+outlets(i)+'</section></div><section id="tracks"><h3>Track List</h3>'+songs(i)+'</section><section id="vinyl"><h3>Explore Vinyl</h3><iframe class="viewer" title="Interactive vinyl edition" src="'+roots[i]+'index.html?v=40"></iframe><div class="read"><span>Read Lyrics</span><button class="action" onclick="readSleeve('+i+',3)">Side A</button><button class="action" onclick="readSleeve('+i+',4)">Side B</button></div></section><section id="related"><h3>Videos From This Album</h3>'+picks(i)+'</section>' + otherAlbums(i,'bottom')
}
function readSleeve(i,k){
 show(names[i]+' · Side '+(k===3?'A':'B'),'<div class="tools"><button aria-label="Zoom out">−</button><output>100%</output><button aria-label="Zoom in">+</button><button>Reset</button><small>Scroll Or Pinch To Zoom · Drag To Move</small></div><div class="reader" tabindex="0" aria-label="Lyrics. Use plus and minus to zoom and arrow keys to move."><img src="'+roots[i]+k+'.png" alt="Printed lyrics"></div>')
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
const landscapeTouch=matchMedia('(any-pointer:coarse) and (orientation:landscape) and (max-height:500px) and (min-width:480px) and (max-width:1000px)')
let requested=null,selected=0
function watchVideo(j){requested=j;navigate('videos')}
function setTheater(wide){
 const scene=$('.scene'),control=$('#resizeTV')
 if(!scene||!control)return
 scene.classList.toggle('wide',wide)
 control.title=wide?'Return to TV':'Expand video'
 control.setAttribute('aria-label',control.title)
 control.setAttribute('aria-expanded',String(wide))
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')setTheater(false)})
const scrollHost=()=>landscapeTouch.matches&&!page.hidden?$('#pageScroll'):window
function video(i,start=false){
 page.classList.remove('videoPlaying')
 selected=i
 const resize=$('#resizeTV')
 resize.hidden=false
 setTheater(false)
 resize.onclick=()=>setTheater(!$('.scene').classList.contains('wide'))
 const frame=document.createElement('iframe')
 frame.title=videos[i]
 frame.allow='autoplay; fullscreen; encrypted-media; picture-in-picture'
 frame.allowFullscreen=true
 frame.referrerPolicy='strict-origin-when-cross-origin'
 const phoneCinema=shortWide.matches&&matchMedia("(any-pointer:coarse)").matches
 if(phoneCinema)scrollHost().scrollTo(0,0)
 frame.src='https://www.youtube-nocookie.com/embed/'+ids[i]+'?playsinline=1&fs='+((compact.matches||phoneCinema)?1:0)+'&enablejsapi=1&origin='+encodeURIComponent(location.origin)
 $('#screen').replaceChildren(frame)
 // Stop any preview resumed while the embedded player was loading.
 frame.onload=()=>frame.contentWindow.postMessage(JSON.stringify({event:'listening',id:'screen'}),'https://www.youtube-nocookie.com')
 document.querySelectorAll('.list button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
let coverAnchor
function route(){

queueOpen(false)
const key=currentSection(),i=routes.indexOf(key)
$('link[rel=canonical]').href='https://moonshoesmusic.com'+paths[key]
if(dialog.open)dialog.close()
toggleMenu(false)
const home=i<0&&!['albums','videos','about','book'].includes(key)
if(home){setDim(false);if(idx>=0&&compact.matches)choose(clips[idx].album)}
$('main').hidden=!home;page.hidden=home
page.className=key==='book'?'nature':''
let text=''
if(i>=0)text=album(i)
if(key==='albums')text=catalog()
if(key==='videos'){
 page.className='cinema'
 text='<div class="scene"><div class="tv"><div id="screen"></div><button id="resizeTV" hidden aria-controls="screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10V4h6M14 4h6v6M4 14v6h6M14 20h6v-6"/></svg><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9h6V3M15 3v6h6M3 15h6v6M15 21v-6h6"/></svg>Return to TV</span></button></div></div>'+picks()
}
if(key==="about")text=`<section class="story notebook"><small>THE SONGWRITER’S NOTEBOOK</small><h2>About Moonshoes</h2>
<p>I wrote my first song for myself. I had a lot on my mind, and someone suggested I try writing some of it down. Writing had always come naturally to me, but I’d never thought to use it that way. So I started putting some of those thoughts on paper to get them out of my head. Somewhere along the way, they turned into a song. Then I wrote another.</p>
<p>Some songs started with a conversation I had with someone. Others started with one I’d had a hundred times in my own head. By the time I’m done writing, the song may tell the story of someone I’ve never met or take place somewhere I’ve never been.</p>
<p>Sometimes it’s the story itself. Sometimes it’s the emotion behind it. Other times, it’s something as small as a single line. But I find myself somewhere in every song.</p>
<p>For a long time, I was the only person I wanted to hear these songs. Sharing them took some getting used to. Honestly, it still makes me a little uneasy. But if there’s even one line in one song that makes you think, “I’ve felt that too,” I’m glad I shared them.</p>
<p><em>— Chad Thompson</em></p>
<div class="credit">Moonshoes · A Thompson Soundworks Project · <span>℗ &amp; © 2026 Chad Thompson</span></div></section>`
if(key==='book')text='<div class="story"><small>BOOK ONE · MUSIC BY MOONSHOES</small><h2>Nature’s Company</h2><p>Twelve illustrated stories, each with a song of its own.</p><p>The book companion is in development. Families will be able to listen to all twelve songs without a subscription.</p></div>'
const back='<a class="back" href="/">← Listening Room</a>'
page.innerHTML=home?'':(i>=0?'<div class="albumHeader">'+back+otherAlbums(i,'top')+'</div>':back)+text
document.title='Moonshoes – '+(i>=0?names[i]:({book:'Nature’s Company',videos:'Videos',about:'About',albums:'Albums'})[key]||'Listening Room')
if(i>=0){
 const zoom=$('#zoom')
 const wrap=document.createElement('div')
 wrap.className='artwork'
 zoom.before(wrap);wrap.append(zoom)
 for(const step of [-1,1]){
  const k=(i+step+names.length)%names.length
  const a=document.createElement('a')
  a.href=paths[routes[k]];a.className='cycle '+(step<0?'before':'after')
  a.setAttribute('aria-label',(step<0?'Previous album, ':'Next album, ')+names[k])
  a.textContent=step<0?'‹':'›'
  a.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
   coverAnchor={album:k,top:zoom.getBoundingClientRect().top}
   choose(k)
  }
  wrap.append(a)
 }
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
const anchor=coverAnchor
coverAnchor=null
if(anchor?.album===i){
 scrollHost().scrollBy(0,$('#zoom').getBoundingClientRect().top-anchor.top)
}else scrollHost().scrollTo(0,0)
}
function setDim(on){
 room.classList.toggle('dim',on)
 const lamp=$('[data-go=light]')
 lamp.setAttribute('aria-label',on?'Restore Lights':'Dim Lights')
 lamp.setAttribute('aria-pressed',String(on))
}
const actions={albums(){navigate('albums')},videos(){navigate('videos')},about(){navigate('about')},book(){navigate('book')},
light(){setDim(!room.classList.contains('dim'))},
listen(){queueOpen(queue.hidden)}
}
document.querySelectorAll('[data-go]').forEach(b=>{if(b.classList.contains('spot'))b.setAttribute('aria-label',b.textContent);b.onclick=()=>actions[b.dataset.go]()})
const queue=$('#queue'),song=$('#song'),wax=$('#wax'),deck=$('#deck')
const shortWide=matchMedia('(orientation:landscape) and (max-height:500px) and (min-width:480px) and (max-width:1000px)')
shortWide.addEventListener("change",()=>{if(!shortWide.matches&&compact.matches)setDim(false)})
const compact=matchMedia('(max-width:820px),(max-aspect-ratio:10/11)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
compact.addEventListener("change",()=>{if(compact.matches){setTheater(false);if(!shortWide.matches)setDim(false)}})
roots.forEach(path=>{const label=new Image();label.src=path+'5.webp'})
// Each preview has a zero-based track position and an audio filename stem.
// List clips in listening order. Provide both lead-in variants for each clip.
const selections=[[0,0,'0'],[1,0,'1'],[2,0,'2']]
const clips=selections.map(([album,track,file])=>({album,track,file,title:tracks[album].split('|')[track]}))
const firstClip=album=>clips.findIndex(c=>c.album===album)
// Project the swing around a fixed bearing. Lift only the cartridge end.
const singleCover=()=>compact.matches&&!shortWide.matches
const pivot=$('#pivot'),tube=$('#tube'),tip=$('#tip'),shade=$('#armShade')
let cueFrame,position=0,lift=0,tracking=false
function drawArm(p,h){
 position=p;lift=h
 const theta=.13+p*.68, x=-68*Math.sin(theta), y=30*Math.cos(theta)-h*10
 pivot.setAttribute('transform',singleCover()?'translate(177 1)':'translate(178 4)')
 tube.setAttribute('transform','rotate('+Math.atan2(y,x)*180/Math.PI+')')
 tube.firstElementChild.setAttribute('width',Math.hypot(x,y))
 tip.setAttribute('transform','translate('+x+' '+y+') rotate('+(-43+p*26)+')')
 shade.setAttribute('d','M0 1L'+x+' '+(y+2+8*h))
 shade.setAttribute('opacity',.4-h*.25)
}
function cueArm(on,ms){
 cancelAnimationFrame(cueFrame);tracking=false
 let p=position,h=lift,start=performance.now()
 const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
 function step(now){
  const f=ms?Math.min(1,(now-start)/ms):1
  let a,b
  if(on&&ms>1000){
   // Clear the platter before the record arrives. Start lifting after it settles.
   a=p*(1-ease((f-.05)/.15))+ease((f-.72)/.18)
   b=(p>.05?(h+(1-h)*ease(f/.05))*(1-ease((f-.2)/.07)):0)+ease((f-.62)/.10)-ease((f-.90)/.10)
  }else{
   a=p+((on?1:0)-p)*ease((f-.24)/.52)
   b=h+(1-h)*ease(f/.24)-ease((f-.76)/.24)
  }
  drawArm(a,b)
  if(f<1)cueFrame=requestAnimationFrame(step)
  else tracking=on
 }
 step(start)
}
// WebKit can clip a filtered SVG outside its viewport. Include the entire
// resting arm and pivot in the mobile canvas at the original unit scale.
function sizeArm(){
 pivot.ownerSVGElement.setAttribute('viewBox',singleCover()?'0 -10 200 60':'0 0 160 40')
 drawArm(position,lift)
}
sizeArm()
compact.addEventListener('change',sizeArm)
shortWide.addEventListener('change',sizeArm)
let idx=-1,flight,seq=0
function queueOpen(open){queue.hidden=!open;song.setAttribute('aria-expanded',open)}
const prevTrack=$('#prevTrack'),nextTrack=$('#skip')
queue.innerHTML='<small>PREVIEWS · 45 SEC</small>'+clips.map((c,j)=>'<button type="button" data-track="'+j+'"><small>'+names[c.album]+'</small><span><svg class="mini" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" stroke="#897860" fill="#101014"/><g class="glints" fill="#a9a6a1" opacity=".72"><path d="M5 4A10.63 10.63 0 0 1 9 1.8L12 12Z"/><path d="M19 20A10.63 10.63 0 0 1 15 22.2L12 12Z"/></g><circle cx="12" cy="12" r="9" fill="none" stroke="#353333"/><circle cx="12" cy="12" r="7" fill="#f6cb90"/><path class="startGlyph" d="M9.4 8L16.5 12 9.4 16Z"/><circle cx="12" cy="12" r="1.5"/></svg>'+c.title+'</span></button>').join('')
queue.querySelectorAll('[data-track]').forEach((b,j)=>b.addEventListener('click',()=>{queueOpen(false);toggleClip(j)}))
const closeQueue=document.createElement("button")
closeQueue.id="closeQueue"
closeQueue.type="button"
closeQueue.setAttribute("aria-label","Close song previews")
closeQueue.textContent="×"
closeQueue.onclick=()=>{queueOpen(false);song.focus({preventScroll:true})}
queue.prepend(closeQueue)
// Move the live input with its existing handlers on rotation.
function placeSeek(){
 if(shortWide.matches)queue.prepend(seek)
 else song.after(seek)
}
placeSeek()
shortWide.addEventListener('change',placeSeek)
let lead=0,slide
function transport(){
 prevTrack.hidden=nextTrack.hidden=seek.hidden=idx<0
 song.textContent=idx<0?'Song Previews':clips[idx].title
 queue.querySelectorAll('[data-track]').forEach((b,i)=>b.setAttribute('aria-pressed',i===idx))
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

 })

 const b=$('.record [data-preview]')
 if(!b)return
 const album=clips[Number(b.dataset.preview)].album
 const chosen=clips[idx]?.album===album
 b.dataset.preview=chosen?idx:firstClip(album)
 const playing=chosen&&!audio.paused&&!audio.ended&&!audio.error
 b.classList.toggle('live',playing)
 b.setAttribute('aria-label',(playing?'Pause':'Play')+' preview of '+clips[Number(b.dataset.preview)].title)
 $('.feedback').classList.toggle('error',Boolean(chosen&&audio.error))
 $('.feedback').textContent=chosen&&audio.error?'Couldn’t load preview. Try again.':''
}
audio.addEventListener('play',reflect)
audio.addEventListener('pause',reflect)
audio.addEventListener('error',()=>{spin(false);reflect()})
function spin(on,delay){if(on!==room.classList.contains('playing')||delay!==undefined)cueArm(on,reduce.matches||$('main').hidden?0:delay??490);room.classList.toggle('playing',on);play.classList.toggle('live',on);play.setAttribute('aria-label',on?'Pause preview':'Start preview')}
function placeDisc(i,delay,same){
 slide?.cancel();flight?.cancel()
 wax.hidden=false;if(!same)wax.firstChild.src=roots[i]+'5.webp'
 cards.forEach(b=>b.classList.remove('source'))
 if(!delay){flight=slide=null;return}
 if(!same){
 const card=cards[i], c=card.getBoundingClientRect(), p=deck.getBoundingClientRect()
 const x=c.left+c.width/2-p.left-p.width/2,y=c.top+c.height/2-p.top-p.height/2
 const s=c.width*.96/p.width
 const shift=singleCover()?c.width/2:Math.max(0,c.right+c.width-Math.min(innerWidth,room.getBoundingClientRect().right)+9)
 const dx=c.width-shift
 if(shift)slide=card.animate([0,.39,.45,.78,1].map(offset=>({
   transform:'translateX(calc(-50% - '+(offset===.39||offset===.45?shift:0)+'px))',offset
 })),{duration:delay*.62,easing:'ease-in-out'})
 card.classList.add('source')
 const frame=(x,y,k,a,z,offset)=>({transform:'translate('+x+'px,'+y+'px) rotateX('+a+'deg) scale('+k+')',zIndex:z,offset})
 flight=wax.animate([frame(x,y,s,0,2,0),frame(x+dx,y,s,0,2,.39),frame(x+dx,y,s,0,4,.40),frame(.44*(x+dx),y*.51,s,24,4,.67),frame(0,-p.width*.11,1,78,4,.90),frame(0,0,1,78,4,1)],{duration:delay*.62,easing:'ease-in-out'})
 const run=flight
 flight.onfinish=()=>{if(run===flight)card.classList.remove('source')}
 }
}
function silenceVideo(){
 $('#screen iframe')?.contentWindow.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}),'https://www.youtube-nocookie.com')
}
window.addEventListener('message',e=>{
 if(e.origin!=='https://www.youtube-nocookie.com'||e.source!==$('#screen iframe')?.contentWindow)return
 let data
 try{data=JSON.parse(e.data)}catch{return}
 if(data?.event==='onReady'){
  e.source.postMessage(JSON.stringify({event:'command',func:'addEventListener',args:['onStateChange']}),e.origin)
 }
 const state=data?.event==='onStateChange'?data.info:data?.info?.playerState
 if(state===1){
  if(!audio.paused)stopPreview()
  if(!queue.hidden)queueOpen(false)
  page.classList.add('videoPlaying')
 }else if([-1,0,2,5].includes(state)||data?.event==='onError'){
  page.classList.remove('videoPlaying')
 } // Buffering preserves the previous visibility.
})
function stopPreview(){
 seq++;audio.pause();spin(false);flight?.finish();slide?.finish()
 if(audio.readyState&&audio.currentTime<lead)audio.currentTime=lead
}
function startAudio(delay){
 const ticket=++seq
 spin(true,delay)
 audio.play().catch(()=>{if(ticket===seq){spin(false);song.textContent='Tap play to retry';reflect()}})
}
let remaining=0
function cue(j,count=clips.length){
 remaining=count
 silenceVideo();queueOpen(false)
 const clip=clips[j],same=clips[idx]?.album===clip.album
 const delay=reduce.matches||$('main').hidden||document.hidden||same?0:idx<0?2450:1750
 const changed=current!==clip.album
 idx=j;choose(clip.album);transport();seek.value=0
 if(changed&&delay&&singleCover())cards[clip.album].firstChild.animate([{transform:"perspective(600px) rotateY(-80deg)"},{transform:"perspective(600px) rotateY(0deg)"}],{duration:220,easing:"ease-out"})
 lead=delay/1000
 audio.src='/'+clip.file+(delay?'-'+delay:'')+'.mp3'
 startAudio(delay);reflect()
 placeDisc(clip.album,delay,same)
 if(changed&&delay&&singleCover())wax.animate([{opacity:0},{opacity:0,offset:.8},{opacity:1}],220)
}
audio.onplaying=()=>spin(true)
audio.onpause=()=>{if(audio.paused&&!audio.ended)spin(false)}
audio.ontimeupdate=()=>{
 if(idx<0)return
 const t=Math.max(0,audio.currentTime-lead)
 if(tracking)drawArm(1+t*.002,0)
 if(!scrubbing)seek.value=t
}
let scrubbing=false
seek.onpointerdown=()=>scrubbing=true
window.addEventListener('pointerup',()=>scrubbing=false)
window.addEventListener('pointercancel',()=>scrubbing=false)
seek.oninput=()=>{if(audio.readyState){audio.currentTime=lead+Number(seek.value);flight?.finish();slide?.finish();cueArm(!audio.paused,0)}}
audio.onended=()=>{if(remaining>1)cue((idx+1)%clips.length,remaining-1);else{spin(false);idx=-1;transport();reflect()}}
play.onclick=()=>{if(idx<0)return cue(firstClip(compact.matches&&!$('main').hidden?current:0));if(!audio.paused)stopPreview();else{silenceVideo();startAudio()}}
prevTrack.onclick=()=>cue((idx+clips.length-1)%clips.length)
nextTrack.onclick=()=>cue((idx+1)%clips.length)
// Real directory entries support fresh requests on static hosting.
// Internal navigation retains the document and the playing audio element.
const paths={
  "home": "/",
  "albums": "/albums/",
  "videos": "/videos/",
  "about": "/about/",
  "book": "/natures-company/",
  "marionettes": "/moonshoes-and-marionettes/",
  "inherently-me": "/inherently-me/",
  "transient-hours": "/transient-hours/"
}
function sectionFor(path){
 return Object.keys(paths).find(k=>paths[k]===path)
}
function currentSection(){
 const legacy=location.hash.slice(1)
 const key=Object.hasOwn(paths,legacy)?legacy:sectionFor(location.pathname.replace(/index[.]html$/,'').replace(/\/?$/,'/'))||'home'
 if(Object.hasOwn(paths,legacy)||location.pathname!==paths[key])
  history.replaceState(null,'',paths[key]+location.search)
 return key
}
function navigate(key){
 toggleMenu(false)
 if(location.pathname===paths[key]&&!location.hash)return
 history.pushState(null,'',paths[key]+location.search)
 route()
 fitPhoneMedia()
}
document.addEventListener('click',event=>{
 if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 const a=event.target.closest('a[href]')
 if(!a||a.target||a.origin!==location.origin||a.hash||a.hasAttribute('download'))return
 const key=sectionFor(a.pathname)
 if(key){event.preventDefault();navigate(key)}
})
window.addEventListener('popstate',()=>{route();fitPhoneMedia()})
window.addEventListener('hashchange',()=>{if(location.hash){route();fitPhoneMedia()}})
route()
const drivers=[48.05,65.82].map(x=>{
 const el=document.createElement('div');el.className='woofer';el.style.setProperty('--center',x+'cqw');room.append(el);return el
})
let last=0
function pulse(t){
 if(t-last>34){
 const v=(!reduce.matches&&!audio.paused&&!document.hidden&&!$('main').hidden&&bass[clips[idx]?.file]?.[Math.floor((audio.currentTime-lead)*25)])||0
 drivers.forEach(el=>el.style.transform='scale('+(1+v*.00031)+')')
 last=t
 }
 requestAnimationFrame(pulse)
}
requestAnimationFrame(pulse)

// A phone's browser bars may retract as the visitor scrolls. Refit on
// width or orientation changes, but never enlarge media mid-scroll.
let fittedWidth=0,entryHeight=0
function fitPhoneMedia(){
 if(!landscapeTouch.matches){
  if(fittedWidth){page.style.removeProperty('--entry-height');page.classList.remove('gutter');fittedWidth=0}
  return
 }
 if(fittedWidth!==innerWidth){fittedWidth=innerWidth;entryHeight=innerHeight}
 entryHeight=Math.min(entryHeight,innerHeight)
 page.style.setProperty('--entry-height',entryHeight+'px')
 const screen=page.querySelector('.scene #screen')
 page.classList.toggle('gutter',!!screen && screen.getBoundingClientRect().left>=128)
}
for(const event of ['resize','pageshow'])window.addEventListener(event,fitPhoneMedia)
landscapeTouch.addEventListener('change',fitPhoneMedia)
fitPhoneMedia()
