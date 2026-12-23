(() => {
 const shots=document.querySelector('.shots'), controls=[...document.querySelectorAll('[data-dir]')];
 const buttons=[...document.querySelectorAll('[data-shot]')], dialog=document.querySelector('#lightbox');
 const expanded=document.querySelector('#expanded'), caption=document.querySelector('#caption');
 let index=0,previous=null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function arrows(){const max=shots.scrollWidth-shots.clientWidth;controls[0].disabled=shots.scrollLeft<2;controls[1].disabled=shots.scrollLeft>=max-2}
 for(const btn of controls)btn.addEventListener('click',()=>shots.scrollBy({left:Number(btn.dataset.dir)*(shots.querySelector('.shot').offsetWidth+15),behavior:reduced.matches?'auto':'smooth'}));
 shots.addEventListener('scroll',arrows,{passive:true});addEventListener('resize',arrows);arrows();
 function select(i){index=(i+buttons.length)%buttons.length;let img=buttons[index].querySelector('img');expanded.src=img.src;expanded.alt=img.alt;caption.textContent=img.alt;}
 for(const [i,btn] of buttons.entries())btn.addEventListener('click',()=>{previous=btn;select(i);dialog.showModal()});
 dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
 dialog.querySelectorAll('[data-light]').forEach(btn=>btn.addEventListener('click',()=>select(index+Number(btn.dataset.light))));
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();select(index+1)}if(e.key==='ArrowLeft'){e.preventDefault();select(index-1)}});
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>previous?.focus());
})();

// Retain the existing campaign attribution and preferred OS button order.
(() => {
 const source=(new URLSearchParams(location.search).get('s')||'web').replace(/[^a-z0-9_-]/gi,'').slice(0,20)||'web';
 document.querySelectorAll('a[href*="apps.apple.com/"]').forEach(a=>{const url=new URL(a.href);url.searchParams.set('ct',source);a.href=url.href});
 document.querySelectorAll('a[href*="play.google.com/store/"]').forEach(a=>{const url=new URL(a.href);url.searchParams.set('referrer','utm_source='+source);a.href=url.href});
 if(source!=='web')document.querySelectorAll('.locale a').forEach(a=>{const url=new URL(a.href);url.searchParams.set('s',source);a.href=url.href});
 if(/Android/i.test(navigator.userAgent))document.querySelectorAll('.store-row').forEach(row=>row.prepend(row.querySelector('.google')));
})();
