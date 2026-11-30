(() => {
 // Only the browser's top-level refresh starts a new portfolio visit.
 if(window.top!==window||performance.getEntriesByType('navigation')[0]?.type!=='reload')return;
 try{sessionStorage.removeItem('portfolio-work-entrance-seen')}catch{}
 history.scrollRestoration='manual';
 const home=new URL('index.html#home',location.href);
 if(/\/project-[1-4]\.html$/.test(location.pathname)){
  location.replace(home.href);
  return;
 }
 history.replaceState(null,'',home.href);
 const root=document.documentElement;
 const behavior=root.style.scrollBehavior;
 root.style.scrollBehavior='auto';
 // A slow image can delay pageshow until the visitor is already browsing.
 // Once they interact, their position takes priority over the refresh reset.
 let userInteracted=false;
 const inputEvents=['wheel','touchstart','pointerdown','keydown'];
 const stopListening=()=>inputEvents.forEach(type=>window.removeEventListener(type,onInput,true));
 const onInput=()=>{
  userInteracted=true;
  root.style.scrollBehavior=behavior;
  stopListening();
 };
 inputEvents.forEach(type=>window.addEventListener(type,onInput,{capture:true,passive:true}));
 const reset=()=>{if(!userInteracted)window.scrollTo({top:0,behavior:'instant'})};
 reset();
 window.addEventListener('DOMContentLoaded',reset,{once:true});
 window.addEventListener('pageshow',()=>{reset();root.style.scrollBehavior=behavior;stopListening()},{once:true});
})();
