const fs=require('fs');
const {JSDOM}=require('jsdom');
const dom=new JSDOM('<!doctype html><html><body><div id="x"></div></body></html>');
const el=dom.window.document.getElementById('x');
let worst=0,worstv='';
for(let i=0;i<200000;i++){
  const frac=Math.random();
  const v=(frac*100)+'%';
  fs.writeFileSync('/tmp/wcur.txt',v);
  const t=Date.now();
  el.style.width=v;
  const dt=Date.now()-t;
  if(dt>worst){worst=dt;worstv=v;if(dt>50)console.log('worst',dt+'ms',JSON.stringify(v),'at',i,flush=true);}
}
console.log('done worst',worst+'ms',JSON.stringify(worstv));
