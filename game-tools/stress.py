import subprocess,os,sys
f=sys.argv[1] if len(sys.argv)>1 else '/tmp/nostyle.html'
env=dict(os.environ); env['FILE']=f
hangs=0; N=int(sys.argv[2]) if len(sys.argv)>2 else 30
for i in range(N):
    p=subprocess.Popen(['node','probe.js'],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,env=env)
    try:
        out,_=p.communicate(timeout=4)
        if b'OK' not in out: print(i,'BAD',out[:80],flush=True); hangs+=1
    except subprocess.TimeoutExpired:
        p.kill()
        try: p.communicate(timeout=2)
        except: pass
        print(i,'HANG',flush=True); hangs+=1
print('hangs',hangs,'/',N,flush=True)
