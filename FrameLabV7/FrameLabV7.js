(()=>{
'use strict';
const KEY='__frameLabV7Local';
if(window[KEY]){window[KEY].stop();return;}
const candidates=Array.from(document.querySelectorAll('video')).filter(v=>v.videoWidth>0&&v.videoHeight>0&&!v.paused&&v.getBoundingClientRect().width>20&&v.getBoundingClientRect().height>20).sort((a,b)=>b.getBoundingClientRect().width*b.getBoundingClientRect().height-a.getBoundingClientRect().width*a.getBoundingClientRect().height);
const v=candidates[0];
if(!v||!v.requestVideoFrameCallback){alert('Frame Lab: start Xbox gameplay first, then click this favorite.');return;}
const sample=document.createElement('canvas');sample.width=64;sample.height=36;
const sc=sample.getContext('2d',{alpha:false,willReadFrequently:true});
const canvas=document.createElement('canvas');const cc=canvas.getContext('2d',{alpha:false});
if(!sc||!cc){alert('Frame Lab: canvas is unavailable.');return;}
canvas.style.cssText='position:fixed;display:none;pointer-events:none;z-index:2147483000;background:black;object-fit:contain;';canvas.setAttribute('aria-hidden','true');
const hud=document.createElement('div');hud.style.cssText='position:fixed;pointer-events:none;z-index:2147483001;font:600 13px monospace;color:#9bffa9;text-shadow:0 1px 2px black,1px 0 2px black;white-space:nowrap;';hud.textContent='FL: starting';
let active=true,filter=false,cb=0,timer=0,last=performance.now(),n=0,unique=0,skipped=0,draws=0,previous=null,errors=0,lastPresented=null,stats={input:0,accepted:0,skipped:0,draws:0,filter:false},message='';
const threshold=0.35;
function parent(){const fs=document.fullscreenElement;if(fs&&fs!==v&&fs.contains(v))return fs;return document.body;}
function mount(){const p=parent();if(canvas.parentNode!==p)p.appendChild(canvas);if(hud.parentNode!==p)p.appendChild(hud);}
function geometry(){mount();const r=v.getBoundingClientRect();const s=getComputedStyle(v);Object.assign(canvas.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',objectFit:s.objectFit==='fill'?'fill':s.objectFit,objectPosition:s.objectPosition,borderRadius:s.borderRadius});hud.style.left=(Math.max(0,r.left)+8)+'px';hud.style.top=(Math.max(0,r.top)+28)+'px';}
function restore(msg){filter=false;canvas.style.display='none';message=msg||'';previous=null;}
function draw(){if(canvas.width!==v.videoWidth||canvas.height!==v.videoHeight){canvas.width=v.videoWidth;canvas.height=v.videoHeight;}cc.drawImage(v,0,0,canvas.width,canvas.height);draws++;canvas.style.display='block';}
function toggle(){if(!active)return;if(filter){restore('');return;}if(errors){message='Sampling unavailable';return;}if(document.fullscreenElement===v){message='Use F11, not video fullscreen';return;}try{geometry();draw();filter=true;previous=null;message='';}catch(e){restore('Filter unavailable');}}
function frame(now,meta){if(!active)return;if(!v.isConnected||v.ended){stop();return;}try{const m=meta.presentedFrames;n+=Number.isFinite(m)&&lastPresented!==null?Math.max(0,m-lastPresented):1;lastPresented=Number.isFinite(m)?m:null;sc.drawImage(v,0,0,sample.width,sample.height);const a=sc.getImageData(0,0,sample.width,sample.height).data;let changed=true;if(previous){let sum=0;for(let i=0;i<a.length;i+=4)sum+=Math.abs(a[i]-previous[i])+Math.abs(a[i+1]-previous[i+1])+Math.abs(a[i+2]-previous[i+2]);changed=sum/(sample.width*sample.height*3)>threshold;}if(changed){previous=a;unique++;if(filter)draw();}else skipped++;}catch(e){errors++;restore('Video sampling blocked');if(errors>=2){hud.textContent='FL: video sampling blocked';return;}}cb=v.requestVideoFrameCallback(frame);}
function tick(){if(!active)return;if(!v.isConnected||v.ended){stop();return;}if(document.fullscreenElement===v&&filter)restore('Use F11, not video fullscreen');geometry();const now=performance.now(),dt=(now-last)/1000;if(dt<=0)return;stats={input:n/dt,accepted:unique/dt,skipped:skipped/dt,draws:draws/dt,filter,errors};hud.textContent='FL '+Math.round(stats.input)+' / '+Math.round(stats.accepted)+(filter?' F':' M')+(message?' · '+message:'');n=unique=skipped=draws=0;last=now;}
function keys(e){if(e.altKey&&e.shiftKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat){if(e.code==='KeyF'){e.preventDefault();toggle();}if(e.code==='KeyX'){e.preventDefault();stop();}}}
function stop(){if(!active)return;active=false;v.cancelVideoFrameCallback(cb);clearInterval(timer);window.removeEventListener('keydown',keys,true);window.removeEventListener('resize',geometry);document.removeEventListener('fullscreenchange',geometry);canvas.remove();hud.remove();delete window[KEY];}
window[KEY]={stop,toggle,getStats:()=>({...stats}),get mode(){return filter?'filter':'monitor';}};
geometry();window.addEventListener('keydown',keys,true);window.addEventListener('resize',geometry);document.addEventListener('fullscreenchange',geometry);cb=v.requestVideoFrameCallback(frame);timer=setInterval(tick,1000);
})();
