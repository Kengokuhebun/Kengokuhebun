import soundfile as sf, numpy as np, re, json, sys, os
from kokoro_onnx import Kokoro
TT="/tmp/claude-0/-home-user-Kengokuhebun/8aadc6e6-93f1-5925-a984-2582c804173b/scratchpad/tts/"
k=Kokoro(TT+"kokoro-v1.0.onnx",TT+"voices-v1.0.bin")
B={ # shared body sentences
"b1":"You have tried the kit, the easel, the tiles.","b2":"It all ended in the garage.","b3":"At 5:40, the iPad is right there.",
"b4":"You hate that it works.","b5":"You hand it over anyway.","b6":"It was never you.","b7":"Most toys need a kid to bring the interest.",
"b8":"A screen brings its own.","b9":"It works the other way.","b10":"The light stays inside the clear panel until a marker touches it.",
"b11":"He draws a dinosaur.","b12":"The tail glows.","b13":"If he stops, it just sits there.","b14":"No app, no sound.","b15":"A drawing board, not a babysitter.",
"b16":"This is the Glowling LED drawing board, clear acrylic on a white stand.","b17":"Markers are sold separately.","b18":"Sold only on our site.",
"b19":"Christmas Sale: buy two, get one free, plus a free tracing book and a 30-day money-back guarantee."}
HOOK={
"V1":("af_heart",1.02,[("h1","My five-year-old asks for this by name."),("h2","Plug it in, hand him the markers."),("h3","That's the whole setup.")]),
"V2":("bm_george",1.15,[("h1","A five-year-old who asks for the same toy by name."),("h2","Plug it in, hand him the markers."),("h3","That's the whole setup.")]),
"V3":("bm_george",1.15,[("h1","Plug it in."),("h2","Hand him the markers."),("h3","No app, no sound."),("h4","That's the whole setup.")]),
"V4":("bm_george",1.15,[("h1","Quick heads-up before you buy a glowing drawing board."),("h2","There are listings on Amazon that look a lot like ours."),("h3","They are not from Glowling."),("h4","The real one solves a specific problem.")]),
"V5":("bm_george",1.15,[("h1","$847 since January."),("h2","That is what one parent added up at 5:51 on a Wednesday, trying to keep the kids off the iPad before dinner.")]),
}
SKIP={"V3":{"b14"},"V4":{"b18"},"V5":{"b3"}}
def tts(t):
    t=t.replace("$847","Eight hundred and forty-seven dollars").replace("5:51","five fifty-one").replace("5:40","five forty").replace("iPad","eye pad").replace("Glowling","Glow-ling").replace("LED","L E D").replace("30-day","thirty-day")
    return t
out={}
for v,(voice,sp,hs) in HOOK.items():
    seq=hs+[(i,t) for i,t in B.items() if i not in SKIP.get(v,set())]
    wav=[];t0=0.35; wav.append(np.zeros(int(24000*t0))); cur=t0; meta=[]
    for sid,text in seq:
        a,sr=k.create(tts(text),voice=voice,speed=sp,lang="en-gb" if voice.startswith("b") else "en-us")
        # trim trailing silence
        thr=0.01; idx=np.where(np.abs(a)>thr)[0]; a=a[idx[0]:idx[-1]+int(sr*.05)] if len(idx) else a
        d=len(a)/sr; meta.append(dict(id=sid,text=text,start=round(cur,3),end=round(cur+d,3)))
        wav.append(a); gap=0.14 if text.endswith(".") else 0.06; wav.append(np.zeros(int(sr*gap))); cur+=d+gap
    y=np.concatenate(wav); sf.write(f"/home/user/Kengokuhebun/ads/video/vox-v1/build/{v}_voice.wav",y,24000)
    out[v]=dict(voice=voice,dur=round(len(y)/24000,2),sent=meta)
    print(v,voice,round(len(y)/24000,1),"s",flush=True)
json.dump(out,open("/home/user/Kengokuhebun/ads/video/vox-v1/build/sentences.json","w"),indent=1)
