const fs=require('fs');const {JSDOM,VirtualConsole}=require('jsdom');
const file=process.env.FILE||'/tmp/nostyle.html';
const html=fs.readFileSync(file,'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'http://localhost/'});
const w=dom.window,d=w.document;
function click(txt){const b=[...d.querySelectorAll('button')].find(x=>x.textContent.includes(txt)); if(b){b.click();return true;} return false;}
click('Start');
setTimeout(()=>{process.stdout.write('OK '+d.getElementById('clock').textContent+'\n'); dom.window.close(); process.exit(0);},1500);
