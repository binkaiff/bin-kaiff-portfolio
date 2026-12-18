(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)], root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const icons={linkedin:'<svg class="share-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3z" fill="currentColor"/><path d="M7 10v7m0-10v1m4 9v-7m0 3c0-4 6-4 6 0v4" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',x:'<svg class="share-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h5l13 18h-5z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 3 4 21" stroke="currentColor" stroke-width="1.5"/></svg>',facebook:'<svg class="share-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M13 22v-9h3l.4-3H13V8c0-1 1-2 3-1V4c-5-1-7 1-7 4v2H7v3h2v9" fill="#222"/></svg>',link:'<svg class="share-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 7H7a5 5 0 0 0 0 10h3m4-10h3a5 5 0 0 1 0 10h-3m-6-5h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'};
const dock=document.createElement('div');dock.className='page-share-dock';dock.setAttribute('aria-label','Page progress and sharing');dock.innerHTML=`<div class="share-ring" role="progressbar" aria-label="Reading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="track" cx="22" cy="22" r="18"/><circle class="value" cx="22" cy="22" r="18"/></svg><strong>0%</strong></div><a aria-label="Share on LinkedIn" title="Share on LinkedIn" target="_blank" rel="noopener noreferrer">${icons.linkedin}</a><a aria-label="Share on X" title="Share on X" target="_blank" rel="noopener noreferrer">${icons.x}</a><a aria-label="Share on Facebook" title="Share on Facebook" target="_blank" rel="noopener noreferrer">${icons.facebook}</a><button type="button" aria-label="Copy page link" title="Copy page link">${icons.link}</button>`;document.body.append(dock);
const shareUrl=()=>location.protocol==='file:'?($('link[rel=canonical]')?.href||location.href):location.href;
const updateShare=()=>{const u=encodeURIComponent(shareUrl()),t=encodeURIComponent(document.title);const a=$$('a',dock);a[0].href='https://www.linkedin.com/sharing/share-offsite/?url='+u;a[1].href='https://twitter.com/intent/tweet?url='+u+'&text='+t;a[2].href='https://www.facebook.com/sharer/sharer.php?u='+u};updateShare();window.addEventListener('hashchange',updateShare);
let toastTimer;function toast(msg){$('.share-toast')?.remove();const el=document.createElement('div');el.className='share-toast';el.setAttribute('role','status');el.textContent=msg;document.body.append(el);clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),2200)}
$('button',dock).addEventListener('click',async()=>{let ok=false;try{await navigator.clipboard.writeText(shareUrl());ok=true}catch{const t=document.createElement('textarea');t.value=shareUrl();t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove()}toast(ok?'Page link copied':'Unable to copy link — use the address bar')});
const progressLine=document.createElement('div');
progressLine.className='bk-reading-line';
progressLine.setAttribute('aria-hidden','true');
document.body.append(progressLine);
let frame=false;function update(){frame=false;const range=root.scrollHeight-innerHeight;
progressLine.style.transform='scaleX('+(range>0 ? Math.min(1,Math.max(0,scrollY/range)) : 0)+')';
const p=range>0?Math.max(0,Math.min(100,Math.round(scrollY/range*100))):0;$('.header')?.classList.toggle('is-floating',scrollY>35);const show=range>80&&scrollY>80&&!root.classList.contains('viewer-open');dock.classList.toggle('visible',show);dock.inert=!show;$('.share-ring strong',dock).textContent=p+'%';$('.share-ring',dock).setAttribute('aria-valuenow',p);$('.share-ring .value',dock).style.strokeDashoffset=113.097*(1-p/100);const toc=$$('.detail-toc a');let current=toc[0];for(const a of toc){const sec=document.getElementById(a.hash.slice(1));if(sec&&sec.getBoundingClientRect().top<160)current=a}toc.forEach(a=>a.classList.toggle('active',a===current));}
const schedule=()=>{if(!frame){frame=true;requestAnimationFrame(update)}};addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('load',schedule);update();
// Show the three-dot loader on forward navigation.
const TRANSITION_MS=1200;
const loader=document.createElement('div');loader.className='nav-loading';loader.setAttribute('aria-hidden','true');loader.innerHTML='<div class="loader-center" role="status" aria-label="Opening page"><div class="pulsing-loader" aria-hidden="true"><span></span><span></span><span></span></div></div>';document.body.append(loader);let navTimer=0,navStarted=false;
function resetLoader(){clearTimeout(navTimer);loader.classList.remove('active');loader.setAttribute('aria-hidden','true');navStarted=false}
function startLoader(url){if(navStarted)return;navStarted=true;loader.classList.add('active');loader.setAttribute('aria-hidden','false');navTimer=setTimeout(()=>{if(navStarted)location.assign(url)},reduced.matches ? 250 : TRANSITION_MS)}
// Only genuine internal page changes; preserve hashes, downloads, external links and document dialogs.
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href]');if(!a||a.hasAttribute('data-document-viewer')||a.hasAttribute('download')||a.target&&a.target!=='_self')return;if(a.matches('.breadcrumb,.back-to-portfolio,[data-no-loader]')||/^(?:[←‹↩]\s*)?(?:back(?:\s|$)|return to\s)/i.test(a.textContent.trim()))return;const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.protocol!==location.protocol||u.pathname===location.pathname||!(/\.html$/i.test(u.pathname)||u.pathname.endsWith('/')))return;e.preventDefault();
  if (e.detail > 0 && a.matches('.category-card-link')) a.blur();
  if (!navStarted) startLoader(u.href)});
addEventListener('pagehide',resetLoader);addEventListener('pageshow', () => {
  resetLoader();
  const focused = document.activeElement;
  if (focused?.matches('.category-card-link:not(:focus-visible)')) focused.blur();
  schedule();
});
// Short summaries from the existing case studies. Add before duplicating cards.
const summaries = {
  'mentora-ai': 'Turn study notes into revision material and practice sessions.',
  'uta-system': 'Manage candidate records, accounts and invoices in one place.',
  'fraud-detection': 'Check receipts for duplicates and explain flagged transactions.',
  'uta-website': 'A responsive recruitment website with an online enquiry form.',
  'photo-gallery': 'Filter photos in a responsive JavaScript gallery.',
  'taskflow': 'Sort and filter tasks saved in the browser.',
  'react-calculator': 'A React calculator built with reusable components.',
  'kyndkart': 'Find surplus food and track the impact of sharing it.',
  'eventhub': 'Review events, attendance and registrations in one dashboard.',
  'wastenot': 'Share surplus food and follow each donation.',
  'travel': 'Discover destinations and plan trips on iPhone.',
  'general-management': 'Coursework on management and labour migration.',
  'labour-migration-research': 'Research on labour migration at UTA Manpower Service.',
  'labour-migration-report': 'A report on recruitment agencies and labour migration.'
};
$$('.showcase-link').forEach(link => {
  const key = link.pathname.split('/').pop().replace(/\.html$/, '');
  const art = $('.showcase-image',link);
  if (!art || !summaries[key]) return;
  const panel = document.createElement('span');
  panel.className = 'bk-summary';
  panel.textContent = summaries[key];
  art.append(panel);
});
// Continuous project tracks with native horizontal scrolling and a keyboard-accessible pause.
$$('[data-marquee="projects"]').forEach(track=>{const cards=$$('.showcase-card',track);if(!cards.length)return;const controls=track.previousElementSibling;const toggle=$('.marquee-toggle',controls);let paused=false,hover=false,focus=false,touch=false,last=0,visible=true,loop=0,offset=track.scrollLeft,manualUntil=0,raf=0;
const clones=cards.map(c=>{const n=c.cloneNode(true);n.removeAttribute('id');n.dataset.clone='true';n.setAttribute('aria-hidden','true');$$('[id]',n).forEach(el=>el.removeAttribute('id'));$$('a',n).forEach(a=>{a.tabIndex=-1;a.removeAttribute('data-restore-scroll')});track.append(n);return n});
function measure(){loop=clones[0].offsetLeft-cards[0].offsetLeft;for(let extra=0;extra<5&&!reduced.matches&&track.scrollWidth<loop+track.clientWidth&&loop>0;extra++){cards.forEach(c=>{const n=c.cloneNode(true);n.removeAttribute('id');n.dataset.clone='true';n.setAttribute('aria-hidden','true');$$('[id]',n).forEach(el=>el.removeAttribute('id'));$$('a',n).forEach(a=>{a.tabIndex=-1;a.removeAttribute('data-restore-scroll')});n.style.pointerEvents='auto';track.append(n)})}offset=track.scrollLeft}measure();addEventListener('resize',measure);new ResizeObserver(measure).observe(track);if('IntersectionObserver'in window)new IntersectionObserver(entries=>visible=entries[0].isIntersecting).observe(track);
function step(time){const dt=Math.min(50,time-(last||time));last=time;if(!paused&&!hover&&!focus&&!touch&&visible&&!document.hidden&&!reduced.matches&&loop>0&&time>0&&performance.now()>manualUntil){offset+=dt*.0165;if(offset>=loop)offset-=loop;track.scrollLeft=offset}else offset=track.scrollLeft;raf=requestAnimationFrame(step)}raf=requestAnimationFrame(step);
track.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});track.addEventListener('pointerleave',()=>hover=false);track.addEventListener('focusin',()=>focus=true);track.addEventListener('focusout',e=>{if(!track.contains(e.relatedTarget))focus=false});track.addEventListener('touchstart',()=>touch=true,{passive:true});track.addEventListener('touchend',()=>{touch=false;manualUntil=performance.now()+2500},{passive:true});track.addEventListener('touchcancel',()=>touch=false,{passive:true});track.addEventListener('wheel',()=>manualUntil=performance.now()+2000,{passive:true});
function move(dir){manualUntil=performance.now()+2200;let target=track.scrollLeft+dir*(cards[0].getBoundingClientRect().width+22);if(target<0)target=loop-(cards[0].getBoundingClientRect().width+22);if(target>=loop)target-=loop;track.scrollTo({left:Math.max(0,target),behavior:reduced.matches?'instant':'smooth'})}
$('.marquee-prev',controls)?.addEventListener('click',()=>move(-1));$('.marquee-next',controls)?.addEventListener('click',()=>move(1));toggle?.addEventListener('click',()=>{paused=!paused;toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'Resume scrolling':'Pause scrolling'});
// Duplicate visual cards remain clickable for pointer users without duplicating keyboard stops.
clones.forEach((clone,i)=>{clone.style.pointerEvents='auto';clone.addEventListener('click',e=>{if(e.target.closest('a'))return;cards[i].querySelector('a').click()})});
});
$$('.tech-track').forEach((track,i)=>{const originals=[...track.children];const gap=12;const clones=originals.map(n=>{const c=n.cloneNode(true);c.setAttribute('aria-hidden','true');track.append(c);return c});for(let i=0;i<2;i++)originals.forEach(n=>{const c=n.cloneNode(true);c.setAttribute('aria-hidden','true');track.append(c)});function size(){const distance=clones[0].offsetLeft-originals[0].offsetLeft;track.style.setProperty('--distance',-distance+'px');track.style.setProperty('--duration',Math.max(50,distance/15)+'s')}size();addEventListener('resize',size);track.classList.add('animated');if(i%2)track.classList.add('reverse')});$('.tech-pause')?.addEventListener('click',e=>{const b=e.currentTarget,p=b.closest('.tech-section').classList.toggle('paused');b.setAttribute('aria-pressed',String(p));b.textContent=p?'Resume scrolling':'Pause scrolling'});
// Start once the intro is gone and the statistics are actually visible.
const stats = $('.professional-stats');
if (stats && !reduced.matches && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
  const counters = $$('[data-counter]', stats);
  function count() {
    if (reduced.matches) return;
    const start = performance.now();
    function tick(now) {
      const t = reduced.matches ? 1 : Math.max(0, Math.min(1, (now - start) / 1900));
      const progress = 1 - (1 - t) ** 2;
      counters.forEach(el => {
        const value = Math.floor(Number(el.dataset.counter) * progress);
        el.textContent = String(value) + (el.dataset.counterSuffix || '');
      });
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function observeStats() {
    if (!('IntersectionObserver' in window)) return count();
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      count();
    });
    observer.observe(stats);
  }
  if (root.classList.contains('bk-intro-active')) {
    document.addEventListener('bk:intro-finished', observeStats, { once: true });
  } else observeStats();
}
// Native full-screen dialog gallery, original files retained.
const gallery=document.createElement('dialog');gallery.className='photo-gallery';gallery.setAttribute('aria-label','Photo gallery');gallery.innerHTML='<header class="photo-header"><span class="photo-count"></span><strong class="photo-title"></strong><button type="button" class="photo-close" aria-label="Close photo gallery">×</button></header><div class="photo-stage"><button type="button" class="photo-nav photo-prev" aria-label="Previous photo">‹</button><div class="bk-photo-window" tabindex="0" role="region" aria-label="Photo. Use plus or minus to zoom and arrow keys to pan."><img class="photo-main" alt=""></div><button type="button" class="bk-zoom" aria-pressed="false">Zoom 2×</button><button type="button" class="photo-nav photo-next" aria-label="Next photo">›</button></div><div class="photo-strip" aria-label="Photo thumbnails"></div>';document.body.append(gallery);let photos=[],index=0,origin=null,savedScroll=0,touchStart=0;
const viewport=$('.bk-photo-window', gallery);
const zoomButton=$('.bk-zoom', gallery);
const photo=$('.photo-main', gallery);
function zoomPhoto(on) {
  viewport.classList.toggle('is-zoomed',on);
  zoomButton.setAttribute('aria-pressed',String(on));
  zoomButton.textContent=on?'Fit image':'Zoom 2×';
  viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2;
  viewport.scrollTop=(viewport.scrollHeight-viewport.clientHeight)/2;
}
zoomButton.addEventListener('click',()=>zoomPhoto(!viewport.classList.contains('is-zoomed')));
photo.addEventListener('click',()=>zoomPhoto(!viewport.classList.contains('is-zoomed')));
gallery.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(['+','=','-','0'].includes(e.key)){
    e.preventDefault();
    zoomPhoto(e.key==='+'||e.key==='=');
    viewport.focus({preventScroll:true});
  }
});
function renderPhoto(){zoomPhoto(false);const p=photos[index];if(!p)return;const img=$('.photo-main',gallery);img.src=p.dataset.photo;img.alt=p.dataset.caption||'Project image';$('.photo-title',gallery).textContent=p.dataset.caption||'Photo';$('.photo-count',gallery).textContent=String(index+1).padStart(2,'0')+' / '+String(photos.length).padStart(2,'0');$$('.photo-strip button',gallery).forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-current',i===index?'true':'false')});$('.photo-prev',gallery).disabled=photos.length<2;$('.photo-next',gallery).disabled=photos.length<2}
function openGallery(trigger,id){photos=$$('[data-gallery]').filter(p=>p.dataset.gallery===id);if(!photos.length)return;origin=trigger;index=Math.max(0,photos.indexOf(trigger));savedScroll=scrollY;$('.photo-strip',gallery).replaceChildren();photos.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','View photo '+(i+1));const img=document.createElement('img');img.src=$('img',p)?.src||p.dataset.photo;img.alt='';b.append(img);b.addEventListener('click',()=>{index=i;renderPhoto()});$('.photo-strip',gallery).append(b)});root.classList.add('viewer-open');gallery.showModal();renderPhoto();schedule()}
function closeGallery(){gallery.close();root.classList.remove('viewer-open');scrollTo({top:savedScroll,behavior:'instant'});origin?.focus({preventScroll:true});schedule()}function stepPhoto(n){if(photos.length){index=(index+n+photos.length)%photos.length;renderPhoto()}}
$$('[data-gallery]').forEach(b=>b.addEventListener('click',()=>openGallery(b,b.dataset.gallery)));$$('[data-open-gallery]').forEach(b=>b.addEventListener('click',()=>openGallery(b,b.dataset.openGallery)));$('.photo-close',gallery).addEventListener('click',closeGallery);$('.photo-prev',gallery).addEventListener('click',()=>stepPhoto(-1));$('.photo-next',gallery).addEventListener('click',()=>stepPhoto(1));gallery.addEventListener('cancel',e=>{e.preventDefault();closeGallery()});gallery.addEventListener('keydown',e=>{if(viewport.classList.contains('is-zoomed'))return;if(e.key==='ArrowLeft')stepPhoto(-1);if(e.key==='ArrowRight')stepPhoto(1)});$('.photo-stage',gallery).addEventListener('touchstart',e=>touchStart=e.changedTouches[0].clientX,{passive:true});$('.photo-stage',gallery).addEventListener('touchend',e=>{if(viewport.classList.contains('is-zoomed'))return;const dx=e.changedTouches[0].clientX-touchStart;if(Math.abs(dx)>45)stepPhoto(dx>0?-1:1)},{passive:true});$('.photo-stage',gallery).addEventListener('click',e=>{if(e.target===$('.photo-stage',gallery))closeGallery()});
})();