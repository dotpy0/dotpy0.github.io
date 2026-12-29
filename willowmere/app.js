const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const cast=[
 [['Mira · Mistrzyni herbaty','Wita Cię na przystani. Przy dwóch filiżankach herbaty zdradzi, co dawniej zasilało Wielką Latarnię.','Zielona herbata, miodowa bułeczka, napar z rumianku'],['Mira · Tea master','She welcomes you at the dock. Over two cups of tea, she reveals what once kept the Great Lantern burning.','Green tea, honey bun, chamomile tea']],
 [['Bram · Piekarz','Niedźwiedź z workiem mąki trafił do osady za światłem Latarni. Wystarczy mu piec, żeby nakarmić całą wyspę.','Chleb, miód, ciasto marchewkowe'],['Bram · Baker','A bear with a sack of flour followed the light home. Give him an oven and he’ll feed the whole island.','Bread, honey, carrot cake']],
 [['Pip · Mała ogrodniczka','Zgubiła się we Mgle podczas wyprawy po truskawki. Daj jej łopatkę, a z radością zajmie się grządkami.','Truskawki, ciasto marchewkowe, dżem truskawkowy'],['Pip · Little gardener','She lost her way in the Mist while hunting for strawberries. Give her a trowel and she’ll happily tend your crops.','Strawberries, carrot cake, strawberry jam']],
 [['Olwen · Kronikarka','W dziupli starego dębu spisuje dzieje Willowmere. Ciepły napar pomaga jej odzyskać wspomnienia, które zabrała Mgła.','Herbata lawendowa, świeca, suszone zioła'],['Olwen · Chronicler','She writes the history of Willowmere inside an ancient oak. A hot drink helps bring back memories stolen by the Mist.','Lavender tea, candle, dried herbs']]
]
const shots=[['Przygoda na wyspie','Island adventure'],['Budowanie','Building'],['Zamówienia mieszkańców','Villager orders'],['Tajemnice Latarni','The Lantern’s secret']]
let en=new URLSearchParams(location.search).get('lang')==='en', who=0, slide=0
const dialog=$('dialog')
// Keep existing store links and device ordering for visitors arriving from the game.
const badges=$('#badges')
const stores=$('.stores')
const links=all('.intro .stores a')
const ids=['ios','android']
badges.className='stores'
links.forEach((link,i)=>$('#'+ids[i]).append(link.cloneNode(true)))
const ua=navigator.userAgent
const preferred=/Android/i.test(ua)?1:/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?0:-1
if(preferred>=0){
 const target=$('#'+ids[preferred])
 stores.prepend(links[preferred])
 badges.prepend(target)
 links[preferred].classList.add('preferred')
 target.querySelector('a').classList.add('preferred')
}
const code=new URLSearchParams(location.search).get('ref')
if(code && /^[a-zA-Z0-9]{4,8}$/.test(code)){
 const value=code.toUpperCase()
 $('#refcode').textContent=value
 $('#ref').hidden=false
 if(location.hash==='#pobierz')$('#badges').before($('#ref'))
 $('#refcopy').onclick=async()=>{
  try{
   await navigator.clipboard.writeText(value)
   $('#copy-status').textContent=en?'Copied!':'Skopiowano!'
  }catch{
   const range=document.createRange()
   range.selectNodeContents($('#refcode'))
   const selection=window.getSelection()
   selection.removeAllRanges()
   selection.addRange(range)
   $('#copy-status').textContent=en?'Copy the selected code.':'Skopiuj zaznaczony kod.'
  }
 }
}
for(const el of all('[data-en]')) el.dataset.pl=el.textContent
for(const el of all('[data-label]')) el.dataset.original=el.ariaLabel
function person(n){
 who=n
 all('[data-who]').forEach((el,i)=>el.setAttribute('aria-pressed',i===who))
 const [name,desc,favs]=cast[who][+en]
 $('#bio h3').textContent=name
 $('#bio p').textContent=desc
 $('#bio strong').textContent=(en?'Favorites · ':'Lubi · ')+favs[0].toLowerCase()+favs.slice(1)
}
all('[data-who]').forEach((b,i)=>b.onclick=()=>person(i))
const src=i=>'assets/'+(en?'en':'shot')+(i+1)+'.webp'
function show(n){
 slide=(n+shots.length)%shots.length
 $('dialog img').src=src(slide)
 $('dialog img').alt=shots[slide][+en]
 $('output').textContent=(slide+1)+' / '+shots.length
 if(!dialog.open)dialog.showModal()
}
$('.x').onclick=()=>dialog.close()
$('.next').onclick=()=>show(slide+1)
$('.prev').onclick=()=>show(slide-1)
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(slide+1);if(e.key==='ArrowLeft')show(slide-1)}
let start
dialog.ontouchstart=e=>start=e.touches[0].clientX
dialog.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)show(slide-Math.sign(dx))}
function render(){
 document.documentElement.lang=en?'en':'pl'
 document.title=en?'Willowmere — Lantern Isles':'Willowmere — Wyspy Latarni'
 all('[data-en]').forEach(e=>e.textContent=en?e.dataset.en:e.dataset.pl)
 all('[data-label]').forEach(e=>e.ariaLabel=en?e.dataset.label:e.dataset.original)
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===document.documentElement.lang))
 $('#copy-status').textContent=''
 $('footer a[href^="privacy.html"]').href=en?'privacy.html#en':'privacy.html'
 $('.shots').replaceChildren()
 shots.forEach((v,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<img loading="lazy" width="600" height="1200"><svg><use href="#expand"/></svg>'
  b.firstChild.src=src(i);b.firstChild.alt=v[+en]
  b.onclick=()=>show(i)
  $('.shots').append(b)
 })
 person(who)
}
all('[data-lang]').forEach(b=>b.onclick=()=>{
 en=b.dataset.lang==='en'
 const u=new URL(location.href)
 if(en)u.searchParams.set('lang','en');else u.searchParams.delete('lang')
 history.replaceState(null,'',u);render()
})
function menu(v){$('#menu').setAttribute('aria-expanded',v);$('#links').classList.toggle('open',v)}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#links').classList.contains('open')){menu(false);$('#menu').focus()}})
for(let i=1;i<=27;i++){
 const a=document.createElement('i')
 a.style.cssText='left:'+((i*37)%99)+'%;top:'+((i*53)%94)+'%;animation-delay:-'+i*1.71+'s;animation-duration:'+(5+i%6)+'s'
 $('.motes').append(a)
}
render()
