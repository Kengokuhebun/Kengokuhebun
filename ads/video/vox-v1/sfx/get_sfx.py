import subprocess, re, json, urllib.parse, os
os.chdir("/home/user/Kengokuhebun/ads/video/vox-v1/sfx")
Q={"whoosh":"whoosh short","swoosh":"swoosh transition","paper":"paper slide","stamp":"rubber stamp","flip":"flip clock","typewriter":"typewriter key","scribble":"pencil scribble","glitch":"glitch short","pop":"pop click","tape":"tape rip","wipe":"cloth wipe","shutter":"camera shutter","tick":"clock tick"}
meta={}
def sh(u,out=None):
    a=["curl","-s","-A","Mozilla/5.0","-m","40","-L"]+(["-o",out] if out else [])+[u]
    return subprocess.run(a,capture_output=True,text=out is None).stdout
for k,q in Q.items():
    url="https://freesound.org/search/?q="+urllib.parse.quote_plus(q)+"&f="+urllib.parse.quote('license:"Creative Commons 0"')+"&s=Downloads+desc"
    h=sh(url)
    ids=[]
    for m in re.finditer(r'href="/people/([^/"]+)/sounds/(\d+)/"',h):
        if m.group(2) not in [i[1] for i in ids]: ids.append((m.group(1),m.group(2)))
    pv={re.search(r'/(\d+)_',p).group(1):p for p in re.findall(r'https://cdn\.freesound\.org/previews/[^"]*-lq\.mp3',h)}
    got=0
    for user,sid in ids:
        if sid not in pv: continue
        f=f"candidates/{k}_{sid}.mp3"; sh(pv[sid].replace("-lq.mp3","-hq.mp3"),f)
        if os.path.exists(f) and os.path.getsize(f)>2000:
            d=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout or 0)
            meta[f]=dict(kind=k,id=sid,user=user,dur=round(d,2),page=f"https://freesound.org/people/{user}/sounds/{sid}/",license="CC0 (search filtered)")
            got+=1
        if got>=4: break
    print(k,got,flush=True)
json.dump(meta,open("candidates/meta.json","w"),indent=1)
