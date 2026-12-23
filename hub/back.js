// "הכל באחד": כפתור חזרה למסך הבית, רק כשהאפליקציה נפתחה ממנו.
// באפליקציה שמותקנת בנפרד מוצע פעם אחת להעתיק ממנה את הנתונים.
(()=>{
  const HUB='/ha-derech-sheli/hub/';
  const css='position:fixed;z-index:5000;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + '+(/^\/ha-derech-sheli\/(index\.html)?$/.test(location.pathname)?92:20)+'px);display:flex;align-items:center;font:500 15px Heebo,Rubik,Arial,sans-serif;background:#121a28;color:#fff;border:1px solid #ffffff59;border-radius:99px;box-shadow:0 2px 12px #0005;text-decoration:none;';
  let from=false,done=false;
  try{from=sessionStorage.getItem('hub')==='1';done=localStorage.getItem('hub-moved')==='1'}catch(e){}
  if(from){
    const a=document.createElement('a');a.href=HUB;a.setAttribute('aria-label','חזרה למסך הבית');
    a.style.cssText=css+'width:50px;height:50px;justify-content:center;';
    a.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/></svg>';
    document.body.append(a);return;
  }
  const alone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
  if(!alone||done)return;
  const w=document.createElement('div');w.dir='rtl';w.style.cssText=css+'left:12px;padding:6px 14px;gap:8px;';
  const b=document.createElement('button'),x=document.createElement('button');
  const bs='background:none;border:0;color:#fff;font:inherit;min-height:44px;cursor:pointer;';
  b.style.cssText=bs+'flex:1;text-align:right';x.style.cssText=bs+'width:44px';
  b.textContent='העתק נתונים ל"הכל באחד"';x.textContent='✕';x.setAttribute('aria-label','סגור');
  const end=()=>{try{localStorage.setItem('hub-moved','1')}catch(e){}w.remove()};
  x.onclick=end;
  b.onclick=async()=>{
    const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(dms_|wx-|eng-trip|shoplist)/.test(k))d[k]=localStorage.getItem(k)}
    try{await navigator.clipboard.writeText(JSON.stringify({hub:1,d}));b.textContent='הועתק. עכשיו הדבק ב"הכל באחד"';setTimeout(end,5000)}
    catch(e){b.textContent='ההעתקה לא הצליחה, נסה שוב'}
  };
  w.append(b,x);document.body.append(w);
})();
