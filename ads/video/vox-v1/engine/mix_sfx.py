import json, numpy as np, soundfile as sf, sys
SR=44100; D="/home/user/Kengokuhebun/ads/video/vox-v1/sfx/"
meta=json.load(open(D+"sfx.json")); FX={k:sf.read(D+k+".wav")[0].astype(np.float32) for k in meta}
def build(v):
    tl=json.load(open(f"{v}_tl2.json")); n=int((tl["dur"]+1.5)*SR); out=np.zeros(n,np.float32); log=[]
    def put(name,t,g):
        y=FX[name]; i=int(max(0,t)*SR); e=min(n,i+len(y)); out[i:e]+=y[:e-i]*g; log.append((round(t,2),name))
    # scene cuts: whoosh, peak aligned to the cut
    for k,c in enumerate(tl["cuts"][1:]):
        nm="whoosh1" if k%2==0 else "whoosh2"; put(nm,c-meta[nm]["peak_s"]-0.04,0.42)
    st=0
    for e in tl["els"]:
        t=e["t0"]; ty=e["type"]; a=e.get("anim")
        if ty=="stamp": put("stamp1" if st%2==0 else "stamp2",t+0.17,0.85); st+=1
        elif ty=="photo":
            put("paper",t,0.5)
            if e.get("tape"): put("tape",t+0.28,0.4)
            if a=="sweep": put("wipe",t,0.75)
        elif ty=="hex": put("shutter",t,0.5)
        elif ty=="flip":
            put("tick",t,0.5)
            for tt,_ in e["vals"][1:]:
                if tt>t: put("key",tt,0.55)
        elif ty=="head":
            put("pop",t,0.25)
            if e.get("hlT") is not None: put("scribble",e["hlT"],0.45)
        elif ty=="num": put("pop",t,0.35)
        elif ty=="strike" and e.get("draw",0.3)>0.05: put("scribble",t,0.45)
        elif ty=="pill": put("pop",t,0.3)
        elif ty=="glitch": put("glitch",t,0.7)
        elif ty=="strip": put("paper",t,0.4)
        elif ty=="svg": put("paper",t,0.35)
        elif ty=="img" and a in("pop","drop","slideR","slideB"): put("pop" if e.get("shadow")==False else "paper",t,0.32)
        elif ty=="txt" and e.get("glow"): put("swoosh_long",t-0.1,0.35)
    out=np.tanh(out*1.1)*0.9
    sf.write(f"{v}_sfx.wav",out,SR); return len(log)
for v in sys.argv[1:]: print(v,build(v),"sfx events")
