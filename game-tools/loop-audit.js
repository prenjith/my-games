const { execFile } = require('child_process');
const file = '/Users/pranav/dev/games/keep-a-secret-for-as-long-as-you-can.html';
let hangs=0, ok=0, other=0;
function run(i){
  return new Promise(res=>{
    execFile(process.execPath,[__filename.replace('loop-audit.js','audit.js'),'--single',file],{timeout:8000,killSignal:'SIGKILL'},(err,stdout)=>{
      if(!stdout){ hangs++; console.log(i,'HANG/TIMEOUT',err&&err.killed); }
      else { try{const r=JSON.parse(stdout); if(r.ok)ok++; else {other++; console.log(i,'ERR',r.errors);} }catch(e){other++;console.log(i,'badjson');} }
      res();
    });
  });
}
(async()=>{ for(let i=0;i<40;i++){ await run(i);} console.log({hangs,ok,other}); })();
