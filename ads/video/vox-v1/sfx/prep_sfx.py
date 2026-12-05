import subprocess, numpy as np, json, soundfile as sf, os
os.chdir("/home/user/Kengokuhebun/ads/video/vox-v1/sfx")
SR=44100
def load(f):
    raw=subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32).copy()
def env(x,win=441):
    n=len(x)//win; return np.sqrt((x[:n*win].reshape(n,win)**2).mean(1)+1e-12)
def events(x):
    e=env(x); thr=max(e.max()*0.25,1e-4); on=[]; i=0
    while i<len(e):
        if e[i]>thr and (i==0 or e[i-1]<=thr): on.append(i); i+=10
        else: i+=1
    return e,on
def cut(x,start_s,length_s,fade=0.04):
    a=int(max(0,start_s)*SR); y=x[a:a+int(length_s*SR)].copy()
    if len(y)==0: return y
    f=int(fade*SR); y[-f:]*=np.linspace(1,0,min(f,len(y)))
    y[:64]*=np.linspace(0,1,min(64,len(y)))
    return y/ (np.abs(y).max()+1e-9)*0.89
PICK={  # name: (candidate, length_s, event index to take or 'loudest')
 "whoosh1":("whoosh_582896.mp3",0.9,"first"),"whoosh2":("whoosh_877976.mp3",0.95,"first"),"swoosh_short":("swoosh_786514.mp3",0.34,"first"),"swoosh_long":("swoosh_632763.mp3",1.2,"first"),
 "paper":("paper_140463.mp3",0.6,"loudest"),"stamp1":("stamp_470710.mp3",0.6,"first"),"stamp2":("stamp_448474.mp3",0.6,"loudest"),
 "key":("typewriter_550340.mp3",0.16,"loudest"),"tick":("tick_534094.mp3",0.25,"first"),"scribble":("scribble_761665.mp3",0.46,"first"),
 "glitch":("glitch_657824.mp3",0.6,"first"),"pop":("pop_730488.mp3",0.3,"first"),"tape":("tape_467721.mp3",0.7,"first"),
 "wipe":("wipe_540972.mp3",0.9,"loudest"),"shutter":("shutter_271010.mp3",0.45,"first")}
meta=json.load(open("candidates/meta.json")); out={}
for name,(f,L,mode) in PICK.items():
    x=load("candidates/"+f); e,on=events(x)
    if not on: print("no onset",name); continue
    i=on[0] if mode=="first" else max(on,key=lambda o:e[o:o+20].max())
    if "whoosh" in name or "swoosh" in name or name=="wipe":
        j=i
        while j>0 and e[j-1]>e.max()*0.03: j-=1
        i=j
    y=cut(x,i*441/SR-0.01,L); sf.write(name+".wav",y,SR)
    pk=int(np.argmax(env(y)))*441/SR
    out[name]=dict(src=meta["candidates/"+f]["page"],user=meta["candidates/"+f]["user"],license="CC0",len=round(len(y)/SR,2),peak_s=round(pk,3))
    print(name,out[name]["len"],"peak",out[name]["peak_s"],len(on),"events in source")
json.dump(out,open("sfx.json","w"),indent=1)
open("CREDITS.md","w").write("# Sound effects (all CC0 from Freesound, no attribution required; listed for provenance)\n"+"\n".join(f"- {k}: {v['src']} by {v['user']}" for k,v in out.items())+"\n")
