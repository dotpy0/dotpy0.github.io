const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const menu=v=>{$('#menu').setAttribute('aria-expanded',v);$('#links').classList.toggle('open',v)}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#links').classList.contains('open')){menu(false);$('#menu').focus()}})
const orbit=document.body.classList.contains('orbit')
const params=new URLSearchParams(location.search)
const source=(params.get('s')||'web').replace(/[^a-z0-9_-]/gi,'').slice(0,20)||'web'
for(const a of all('.languages a')){
 const u=new URL(a.href)
 if(source!=='web')u.searchParams.set('s',source)
 u.hash=location.hash
 a.href=u.href
}
if(orbit||source!=='web'){
 for(const a of all('.ios,.android')){
  const url=new URL(a.href)
  if(a.classList.contains('ios')){if(orbit)url.searchParams.set('ct',source)}
  else url.searchParams.set('referrer','utm_source='+source+(!orbit&&source==='tiktok'?'&utm_medium=video':''))
  a.href=url.href
 }
}
if(orbit){
 for(let i=1;i<=27;i++){
  const star=document.createElement('i')
  star.style.cssText='left:'+((i*37)%99)+'%;top:'+((i*53)%94)+'%;animation-delay:-'+i*1.71+'s;animation-duration:'+(5+i%6)+'s'
  $('.motes').append(star)
 }
}
if(/Android/i.test(navigator.userAgent))all('.stores').forEach(row=>row.prepend(row.querySelector('.android')))
const choices=all('.choice')
choices.forEach((btn,i)=>btn.onclick=()=>{
 choices.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
 $('.planet').className='planet p'+i
 $('.answer').textContent=btn.dataset.info
})
const list=$('.shots'),buttons=all('.shots button'),dialog=$('dialog')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const adjust=()=>{
 $('.back').disabled=list.scrollLeft<2
 $('.forward').disabled=list.scrollWidth-list.clientWidth-list.scrollLeft<2
}
function move(dir){list.scrollBy({left:dir*(buttons[1].offsetLeft-buttons[0].offsetLeft),behavior:motion.matches?'instant':'smooth'})}
$('.back').onclick=()=>move(-1)
$('.forward').onclick=()=>move(1)
list.addEventListener('scroll',adjust,{passive:true})
new ResizeObserver(adjust).observe(list)
adjust()
let slide=0,start=0
function show(n){
 slide=(n+buttons.length)%buttons.length
 const src=buttons[slide].querySelector('img')
 $('dialog img').src=src.src
 $('dialog img').alt=src.alt
 $('output').textContent=(slide+1)+' / '+buttons.length
 if(!dialog.open)dialog.showModal()
}
buttons.forEach((btn,i)=>btn.onclick=()=>show(i))
$('.x').onclick=()=>dialog.close()
$('.next').onclick=()=>show(slide+1)
$('.prev').onclick=()=>show(slide-1)
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(slide+1);if(e.key==='ArrowLeft')show(slide-1)}
dialog.ontouchstart=e=>start=e.touches[0].clientX
dialog.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)show(slide-Math.sign(dx))}
