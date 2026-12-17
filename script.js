const end=document.body.classList.contains('outro');
const a=new Audio(end?'https://archive.org/download/BeethovenFrElise-Schnabel/Beethoven-FrEliseWoo59.mp3':'assets/music.mp3');
a.loop=true;a.volume=.6;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const b=document.getElementById('snd');let on=get('snd')!=='off';
if(!end)a.currentTime=+get('t')||0;
function play(){if(on)a.play().then(label).catch(label);else{a.pause();label()}}
function label(){b.textContent='Music: '+(!a.paused?'On':'Off')}
b.onclick=e=>{e.stopPropagation();on=a.paused;set('snd',on?'on':'off');play()};
const v=document.querySelector('video');
function first(){if(on&&a.paused)play();if(v)v.play().catch(()=>{})}
addEventListener('click',first);addEventListener('keydown',first);
addEventListener('pagehide',()=>{if(!end)set('t',a.currentTime)});
if(v)v.onerror=()=>{const w=document.createElement('div');w.id='warn';w.textContent='Live wallpaper not loaded. Extract the whole zip, then open index.html.';document.body.append(w)};
play();
