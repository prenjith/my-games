const {spawn}=require('child_process');
const file=process.argv[2]||'/tmp/nostyle.html';
const N=parseInt(process.argv[3]||'30',10);
function once(){return new Promise(res=>{
  const p=spawn('node',['probe.js'],{stdio:['ignore','pipe','ignore'],env:Object.assign({},process.env,{FILE:file})});
  let out='';p.stdout.on('data',b=>out+=b.toString());
  let done=false;const fin=(r)=>{if(done)return;done=true;try{p.kill('SIGKILL');}catch(e){}res(r);};
  const t=setTimeout(()=>fin({hang:true,out}),4000);
  p.on('exit',()=>{clearTimeout(t);fin({hang:false,out});});
});}
(async()=>{let h=0;for(let i=0;i<N;i++){const r=await once();if(r.hang||!/OK/.test(r.out)){h++;console.log(i,r.hang?'HANG':'BAD',JSON.stringify(r.out.slice(0,60)));}else{process.stdout.write('.');}}
console.log('\nhangs',h,'/',N);process.exit(0);})();
