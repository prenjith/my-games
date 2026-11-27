import subprocess,os,signal,time
def run(i,runjs):
    try: os.remove('/tmp/probe_out.txt')
    except: pass
    env=dict(os.environ); 
    if runjs: env['RUNJS']='1'
    else: env.pop('RUNJS',None)
    p=subprocess.Popen(['node','probe.js'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,env=env)
    try:
        p.wait(timeout=4); 
        txt=open('/tmp/probe_out.txt').read().strip().replace('\n','|') if os.path.exists('/tmp/probe_out.txt') else '<none>'
        print(i,'runjs' if runjs else 'noscript','rc',p.returncode,txt,flush=True)
    except subprocess.TimeoutExpired:
        p.kill(); p.wait()
        txt=open('/tmp/probe_out.txt').read().strip().replace('\n','|') if os.path.exists('/tmp/probe_out.txt') else '<none>'
        print(i,'runjs' if runjs else 'noscript','HANG',txt,flush=True)
for i in range(12):
    run(i,False)
print('--- with js ---',flush=True)
for i in range(12):
    run(i,True)
