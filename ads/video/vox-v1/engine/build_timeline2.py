import json, re
B="/home/user/Kengokuhebun/ads/video/vox-v1/build/"
SENT=json.load(open(B+"sentences.json"))
def Y(y): return y-110   # engine adds +110 to non-base elements
def build(v):
    sd=SENT[v]; sent={s["id"]:s for s in sd["sent"]}; ids=[s["id"] for s in sd["sent"]]; dur=sd["dur"]+0.9
    els=[]; cuts=[0.0]; caps=[]
    S=lambda i: sent[i]["start"]; E=lambda i: sent[i]["end"]; has=lambda i: i in sent
    def nxt(i): n=ids.index(i); return sent[ids[n+1]]["start"] if n+1<len(ids) else dur
    def W(i,key):
        s=sent[i]; toks=s["text"].split(); tot=sum(len(t)+1 for t in toks)
        for n,tk in enumerate(toks):
            if key.lower() in tk.lower(): return s["start"]+(s["end"]-s["start"])*sum(len(t)+1 for t in toks[:n])/tot
        return s["start"]
    def add(type,t0,t1,**kw):
        e=dict(type=type,t0=round(t0,3),t1=round(t1,3),k=len(els)); e.update(kw); els.append(e); return e
    def base(t0,t1,img=None,kb=(1.0,1.08,0,0,0,0),color=None,anim="cut",**kw):
        cuts.append(round(t0,3)); return add("base",t0,t1,img=img,kb=list(kb) if img else None,color=color,anim=anim,**kw)
    # ---- captions: 1-2 words, char-proportional inside each sentence
    for s in sd["sent"]:
        toks=s["text"].split(); tot=sum(len(t)+1 for t in toks); i=0; chunks=[]
        STOP={"the","a","an","and","on","of","to","if","it","is","he","your","our","in","at","for","that","this","be","by","who","was","what","you","no","not","with","from","one","plus","are","has"}
        while i<len(toks):
            j=i+1
            while j<len(toks) and toks[j-1].lower().strip(".,:?") in STOP and not re.search(r"[.,:?]$",toks[j-1]) and j-i<3: j+=1
            if j-i==1 and j<len(toks) and len(toks[i])+len(toks[j])<=12 and not re.search(r"[.,:?]$",toks[i]) and toks[j].lower().strip(".,:?") not in STOP: j+=1
            chunks.append((i,toks[i:j])); i=j
        merged=[]
        for (i,ws) in chunks:
            if merged and len(ws)==1 and len(ws[0].strip(".,:?"))<=4 and len(merged[-1][1])<=3 and not re.search(r"[.,:?]$",merged[-1][1][-1]): merged[-1]=(merged[-1][0],merged[-1][1]+ws)
            else: merged.append((i,ws))
        chunks=merged
        for n,(i,ws) in enumerate(chunks):
            t0=s["start"]+(s["end"]-s["start"])*sum(len(t)+1 for t in toks[:i])/tot
            t1=s["start"]+(s["end"]-s["start"])*sum(len(t)+1 for t in toks[:chunks[n+1][0]])/tot if n+1<len(chunks) else s["end"]+0.08
            txt=re.sub(r"[.,:?!]+$",""," ".join(ws)).upper()
            caps.append(dict(t0=round(t0,3),t1=round(t1,3),text=txt))
    # ================= HOOKS =================
    if v=="V2":
        base(S("h1"),S("h2"),img="cl1.jpg",kb=(1.0,1.1,0,0,0,30))
        add("head",S("h1")+.1,S("h2"),html='asks for the same toy<br><span class="hl"><i>by name</i></span>',x=60,y=Y(240),w=960,fs=96,plate=True,anim="pop",hlT=W("h1","name")-.1,align="center")
        base(S("h2"),nxt("h3"),color="#0d0d10",img="crumple_dark.jpg",kb=(1,1.04,0,0,0,0))
        add("img",S("h2"),nxt("h3"),img="../v2a_boards/b2A2.jpg",x=-60,y=Y(230),w=1200,anim="pop",shadow=False)
        add("stamp",S("h3"),nxt("h3"),text="THE WHOLE SETUP",x=110,y=Y(1180),rot=-4,anim="thump",fs=96)
    elif v=="V1":
        base(S("h1"),S("h2"),color="#0d0d10",img="crumple_dark.jpg",kb=(1,1.04,0,0,0,0))
        add("img",S("h1"),S("h2"),root="R",img="",x=0,y=0,w=1) if False else None
        add("img",S("h1"),S("h2"),img="../v2a_boards/b2A1.jpg",x=-60,y=Y(230),w=1200,anim="pop",shadow=False)
        base(S("h2"),nxt("h3"),color="#0d0d10",img="crumple_dark.jpg",kb=(1,1.04,0,0,0,0))
        add("img",S("h2"),nxt("h3"),img="../v2a_boards/b2A2.jpg",x=-60,y=Y(230),w=1200,anim="pop",shadow=False)
        add("stamp",S("h3"),nxt("h3"),text="THE WHOLE SETUP",x=110,y=Y(1180),rot=-4,anim="thump",fs=96)
    elif v=="V3":
        base(S("h1"),S("h3"),color="#0d0d10",img="crumple_dark.jpg",kb=(1,1.04,0,0,0,0))
        add("img",S("h1"),S("h3"),img="../v2a_boards/b2A2.jpg",x=-60,y=Y(230),w=1200,anim="pop",shadow=False)
        add("img",W("h2","markers"),S("h3"),img="markers_label.jpg",x=640,y=Y(980),w=360,anim="slideR",rot=6)
        base(S("h3"),S("h4"),img="cl2.jpg",kb=(1.05,1.12,0,0,0,-40))
        add("stamp",W("h3","app"),S("h4"),text="NO APP",x=330,y=Y(380),rot=-5,anim="thump",fs=120); add("stamp",W("h3","sound"),S("h4"),text="NO SOUND",x=260,y=Y(600),rot=4,anim="thump",fs=120)
        base(S("h4"),nxt("h4"),color="#0d0d10",img="crumple_dark.jpg",kb=(1,1.04,0,0,0,0))
        add("img",S("h4"),nxt("h4"),img="../v2a_boards/b2A2.jpg",x=-60,y=Y(230),w=1200,anim="cut",shadow=False)
        add("stamp",S("h4")+.1,nxt("h4"),text="THE WHOLE SETUP",x=110,y=Y(1180),rot=-4,anim="thump",fs=96)
    elif v=="V4":
        base(S("h1"),S("h2"),img="grid.png",kb=(1,1.03,0,0,0,0))
        add("head",S("h1"),S("h2"),html='Quick <span class="hl">heads-up</span><br>before you buy a<br><i>glowing</i> drawing board.',x=70,y=Y(420),w=940,fs=92,anim="fade",dur=.3,hlT=W("h1","heads")+.1)
        add("img",S("h1")+.9,S("h2"),img="arrows/r020.png",x=640,y=Y(980),w=300,anim="pop",shadow=False,rot=10)
        base(S("h2"),S("h3"),img="i4_a.jpg",kb=(1.15,1.25,0,0,-60,-60),fit="cover")
        for i in range(3): add("svg",S("h2")+0.2*i+.3,S("h4"),name="card",x=60+i*330,y=Y(380+(i%2)*70),anim="drop",rot=-6+6*i,dist=900,scale=1.25)
        add("head",W("h2","like"),S("h3"),html='look a lot <i>like ours</i>',x=90,y=Y(900),w=900,fs=86,plate=True,anim="pop",align="center")
        add("stamp",S("h3"),S("h4"),text="NOT FROM GLOWLING",x=60,y=Y(900),rot=-6,anim="thump",fs=96)
        base(S("h4"),nxt("h4"),img="cl1.jpg",kb=(1.0,1.1,0,0,0,30))
        add("head",S("h4")+.15,nxt("h4"),html='The real one solves<br>a <span class="hl">specific</span> problem.',x=60,y=Y(1050),w=960,fs=84,plate=True,anim="pop",hlT=W("h4","specific"),align="center")
    elif v=="V5":
        base(S("h1"),S("h2"),color="#0d0d10",img="crumple_dark.jpg",kb=(1,1.04,0,0,0,0))
        add("img",S("h1"),S("h2"),img="../v2a_boards/b2B1.jpg",x=-60,y=Y(230),w=1200,anim="pop",shadow=False)
        base(S("h2"),nxt("h2"),img="pain_cold_a_ht.jpg",kb=(1.0,1.12,0,0,0,0))
        add("flip",S("h2"),nxt("h2"),vals=[(0,"5:50"),(W("h2","fifty")-.2,"5:51")],br=True,brc="#efe5cf",x=90,y=Y(260),w=900,fs=150,anim="pop")
        add("head",W("h2","Wednesday"),nxt("h2"),html='on a <i>Wednesday</i>',x=240,y=Y(520),w=600,fs=70,plate=True,anim="pop",align="center")
    # ================= BODY =================
    led_end=S("b2")
    base(S("b1"),led_end,img="grid.png",kb=(1,1.03,0,0,0,0))
    add("head",S("b1"),led_end,html='You have <i>tried</i>',x=80,y=Y(250),w=900,fs=96,anim="fade",dur=.25)
    rows=[("kit","kit.png",250),("easel","easel.png",200),("tiles","tiles_card.jpg",250)]
    for n,(key,img,w) in enumerate(rows):
        t=W("b1",key); y=430+n*300
        add("num",t-.05,led_end,n=n+1,text="the "+key,x=80,y=Y(y+60),w=600,anim="pop")
        if img.endswith(".jpg"): add("photo",t,led_end,root="C",img=img,x=690,y=Y(y-10),w=260,h=210,rot=4,anim="pop")
        else: add("img",t,led_end,root="C",img=img,x=700,y=Y(y-40),w=w,anim="pop",rot=-4)
        add("strike",t+.25,led_end,x=90,y=Y(y+95),w=560,draw=.3)
    base(S("b2"),nxt("b2"),img="bin_ht.jpg",kb=(1.0,1.12,0,0,0,-40))
    add("stamp",W("b2","garage")-.05,nxt("b2"),text="GARAGE",x=170,y=Y(760),rot=-8,anim="thump",fs=190)
    if has("b3"):
        base(S("b3"),S("b4"),img="pain_cold_a_ht.jpg",kb=(1.0,1.14,0,0,0,0))
        add("flip",S("b3"),S("b4"),vals=[(0,"5:38"),(S("b3")+.25,"5:39"),(W("b3","5:40")+.05,"5:40")],br=True,brc="#efe5cf",x=90,y=Y(250),w=900,fs=150,anim="pop")
    base(S("b4"),S("b6"),img="pain_cold_b_ht.jpg",kb=(1.05,1.25,0,0,0,60))
    add("photo",S("b4")-.15,S("b6"),root="A",img="zombie.jpg",x=500,y=Y(700),w=480,h=560,rot=5,anim="drop",tape=True,dur=.35)
    add("head",W("b5","over"),S("b6"),html='You hand it over<br><span class="hl"><i>anyway.</i></span>',x=60,y=Y(300),w=960,fs=100,plate=True,anim="pop",hlT=W("b5","anyway"),align="center")
    # turn
    add("glitch",S("b6"),S("b6")+0.33,img="g1.jpg",anim="fade",dur=.05)
    base(S("b6"),nxt("b6"),color="#111")
    add("img",S("b6")+.05,nxt("b6"),img="pain_cold_a_ht.jpg",x=0,y=Y(0),w=1080,anim="cut",shadow=False)
    add("img",S("b6")+.3,nxt("b6"),img="pain_warm_a.jpg",x=0,y=Y(960),w=1080,anim="slideB",dist=900,shadow=False)
    add("stamp",W("b6","never"),nxt("b6"),text="IT WAS NEVER YOU",x=90,y=Y(880),rot=-4,anim="thump",fs=82)
    base(S("b7"),S("b8"),img="grid.png",kb=(1,1.03,0,0,0,0))
    add("img",S("b7"),S("b8"),root="C",img="kit.png",x=250,y=Y(560),w=600,anim="drop",rot=-3)
    add("head",S("b7")+.1,S("b8"),html='Most toys need a kid<br>to bring <span class="hl"><i>the interest.</i></span>',x=60,y=Y(260),w=960,fs=86,anim="fade",dur=.25,hlT=W("b7","interest"),align="center")
    base(S("b8"),S("b9"),img="i4_a.jpg",kb=(1.35,1.55,180,220,-120,-160))
    add("head",S("b8")+.05,S("b9"),html='A screen brings<br><i>its own.</i>',x=60,y=Y(260),w=960,fs=110,plate=True,anim="pop",align="center")
    base(S("b9"),S("b10"),img="pain_warm_a.jpg",kb=(1.0,1.12,0,0,0,30))
    add("head",W("b9","other")-.1,S("b10"),html='It works<br><span class="hl"><i>the other way.</i></span>',x=60,y=Y(240),w=960,fs=104,plate=True,anim="pop",hlT=W("b9","way"),align="center")
    # mechanism: photo -> sketch
    tcl=W("b10","clear")
    base(S("b10"),nxt("b10"),img="side.jpg",kb=(1.0,1.06,0,0,0,0))
    add("base",tcl-.2,nxt("b10"),img="side_sketch.jpg",kb=[1.0,1.04,0,0,0,0],anim="fade",dur=.5)
    add("img",W("b10","marker")-.1,nxt("b10"),img="arrows/r010.png",x=520,y=Y(980),w=330,anim="pop",shadow=False,rot=160)
    add("head",S("b10")+.1,nxt("b10"),html='The light stays <i>inside</i><br>the clear panel.',x=60,y=Y(1130),w=960,fs=80,plate=True,anim="pop",align="center")
    # dinosaur
    base(S("b11"),S("b13"),img="g2_dino.jpg",kb=(1.0,1.22,0,60,0,0),fit="contain",color="#1d2542")
    gt=W("b12","glows")
    add("img",gt-.05,S("b13"),img="arrows/r032.png",x=150,y=Y(560),w=170,anim="drop",shadow=False,rot=35)
    base(S("b13"),nxt("b13"),img="cl2.jpg",kb=(1.0,1.1,0,0,0,0))
    add("head",W("b13","sits")-.1,nxt("b13"),html='it just <i>sits there.</i>',x=120,y=Y(250),w=840,fs=96,plate=True,anim="pop",align="center")
    if has("b14"):
        base(S("b14"),S("b15"),img="cheer.jpg",kb=(1.05,1.12,0,0,0,0))
        add("stamp",W("b14","app"),S("b15"),text="NO APP",x=90,y=Y(300),rot=-6,anim="thump",fs=110); add("stamp",W("b14","sound"),S("b15"),text="NO SOUND",x=330,y=Y(470),rot=5,anim="thump",fs=110)
    base(S("b15"),S("b16"),img="p8.jpg",kb=(1.0,1.1,0,0,0,0))
    add("head",S("b15")+.1,S("b16"),html='A drawing board,<br><span class="hl"><i>not a babysitter.</i></span>',x=60,y=Y(240),w=960,fs=92,plate=True,anim="pop",hlT=W("b15","babysitter"),align="center")
    # product: hex montage then hero
    t16=S("b16"); tled=W("b16","LED")
    base(t16,tled,img="crumple_heavy.jpg",kb=(1,1.03,0,0,0,0))
    step=max(0.18,(tled-t16)/6)
    for i in range(6): add("hex",t16+i*step,tled,img=f"pm{i}.jpg",x=[60,580][i%2],y=Y([230,600,970][i//2]),w=440,anim="pop")
    base(tled,S("b17"),img="cl1.jpg",kb=(1.0,1.1,0,0,0,40))
    add("head",tled,S("b17"),html='Glowling LED<br><i>drawing board</i>',x=60,y=Y(230),w=960,fs=100,plate=True,anim="pop",align="center")
    add("pill",W("b16","acrylic"),S("b17"),text="CLEAR ACRYLIC",x=520,y=Y(700),rot=-4,anim="pop",fs=56)
    add("pill",W("b16","stand"),S("b17"),text="WHITE STAND",x=420,y=Y(1180),rot=3,anim="pop",fs=56)
    base(S("b17"),nxt("b17"),img="crumple_heavy.jpg",kb=(1,1.03,0,0,0,0))
    add("photo",S("b17"),nxt("b17"),img="markers_label.jpg",x=200,y=Y(250),w=680,h=900,rot=-3,anim="drop",tape=True)
    add("stamp",S("b17")+.35,nxt("b17"),text="MARKERS SOLD SEPARATELY",x=60,y=Y(1100),rot=-4,anim="thump",fs=62)
    # ---- callback ledger + wipe + offer
    wipeT=W("b19","christmas"); wipeEnd=wipeT+0.95
    led0=S("b18") if has("b18") else wipeT-0.9
    base(led0,wipeEnd+0.05,img="grid.png",kb=(1,1.02,0,0,0,0))
    for n,(key,img,w) in enumerate(rows):
        y=430+n*300
        add("num",led0+.05*n,wipeEnd,n=n+1,text="the "+key,x=80,y=Y(y+60),w=600,anim="pop")
        add("strike",led0+.05*n,wipeEnd,x=90,y=Y(y+95),w=560,draw=.01)
    if has("b18"):
        add("head",W("b18","site")-.2,wipeEnd,html='Sold only on <span class="hl"><i>our site</i></span>',x=60,y=Y(250),w=960,fs=92,plate=True,anim="pop",hlT=W("b18","site"),align="center")
        add("strip",W("b18","site")+.2,wipeEnd,text="tryglowling.store",x=170,y=Y(1250),w=740,anim="drop",fs=58,rot=1.5)
    add("base",wipeT,dur,img="grid.png",kb=[1,1.02,0,0,0,0],anim="wipe")   # clean page sliding in
    els[-1]["type"]="wipe"; els[-1].update(x=0,y=Y(0),w=1080,h=1920,dur=.9)
    add("photo",wipeT,wipeEnd,root="C",img="cloth_card.jpg",x=-60,y=Y(700),w=420,h=330,rot=-8,anim="sweep",dur=.9,dist=900)
    add("txt",wipeEnd-.05,W("b19","buy"),text="Glowling.",x=40,y=Y(620),w=1000,anim="fade",fs=210,color="#f2a900",font="Caveat",glow=True)
    tb=W("b19","buy"); tf=W("b19","free"); tbook=W("b19","book"); tg=W("b19","30")
    base(tb,tbook,img="../v2a_boards/g2_full.jpg",kb=(1.02,1.1,0,0,-80,-80),fit="contain",color="#1b2541")
    add("flip",tb+.1,tbook,vals=[(0,"2"),(tf-.2,"3")],x=390,y=Y(230),w=300,fs=150,anim="pop")
    add("stamp",tf,tbook,text="FREE",x=620,y=Y(250),rot=-8,anim="thump",fs=110)
    base(tbook,tg,img="crumple_heavy.jpg",kb=(1,1.03,0,0,0,0))
    add("photo",tbook,dur,img="tracing_book.jpg",x=230,y=Y(260),w=620,h=820,rot=3,anim="drop",tape=True)
    add("head",tbook+.2,tg,html='+ a free<br><i>tracing book</i>',x=60,y=Y(1150),w=960,fs=92,plate=True,anim="pop",align="center")
    add("flip",tg,dur,vals=[(0,"1")]+[(tg+.05*i,str(min(30,1+int(i*29/12)))) for i in range(1,13)],x=160,y=Y(1100),w=760,fs=150,anim="pop")
    add("head",tg+.5,dur,html='DAY <i>money-back</i> guarantee',x=60,y=Y(1310),w=960,fs=62,plate=True,anim="pop",align="center")
    add("strip",sd["dur"]-.4,dur,text="tryglowling.store",x=170,y=Y(200),w=740,anim="drop",fs=58,rot=-1.5)
    caps=[c for c in caps]
    return dict(dur=round(dur,2),cuts=sorted(set(cuts)),els=[e for e in els if e],caps=caps,glowT=0)
for v in SENT:
    tl=build(v); json.dump(tl,open(f"{v}_tl2.json","w")); print(v,len(tl["els"]),"els",len(tl["caps"]),"caps")
