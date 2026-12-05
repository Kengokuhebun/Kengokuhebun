import json, re, sys
B="/home/user/Kengokuhebun/ads/video/vox-v1/build/"
SENT=json.load(open(B+"sentences.json"))
def build(v):
    sd=SENT[v]; sent={s["id"]:s for s in sd["sent"]}; dur=sd["dur"]+0.9
    els=[]; cuts=[0.0]
    def S(i): return sent[i]["start"]
    def E(i): return sent[i]["end"]
    def has(i): return i in sent
    def W(i,key):
        s=sent[i]; toks=s["text"].split(); tot=sum(len(t) for t in toks)+len(toks)
        for n,tk in enumerate(toks):
            if key.lower() in tk.lower():
                pre=sum(len(t)+1 for t in toks[:n]); return s["start"]+(s["end"]-s["start"])*pre/tot
        return s["start"]
    def add(type,t0,t1,**kw):
        e=dict(type=type,t0=round(t0,3),t1=round(t1,3),k=len(els)); e.update(kw); els.append(e); return e
    def nxt(i):  # start of the sentence after i
        ids=[x["id"] for x in sd["sent"]]; n=ids.index(i)
        return sent[ids[n+1]]["start"] if n+1<len(ids) else dur
    def cut(t): cuts.append(round(t,3))
    # ---------------- hooks ----------------
    if v in("V1","V2"):
        cut(S("h1")); add("photo",S("h1"),S("h2")+0.1,img="R1_lifestyle.jpg",x=150,y=250,w=780,h=1000,rot=-3,anim="drop",tape=True)
        add("pill",W("h1","name"),S("h2")+0.1,text="BY NAME",x=330,y=1200,rot=-4,anim="pop",fs=72)
        cut(S("h2")); add("svg",S("h2"),S("h3"),name="plug",x=130,y=520,anim="pop"); add("svg",W("h2","hand"),S("h3"),name="marker",x=520,y=600,anim="slideR",dist=700)
        add("stamp",W("h2","plug"),S("h3"),text="PLUG IN",x=120,y=900,rot=-4,anim="thump",fs=84)
        add("stamp",W("h2","markers"),S("h3"),text="HAND OVER MARKERS",x=150,y=1060,rot=3,anim="thump",fs=66)
        cut(S("h3")); add("stamp",S("h3"),nxt("h3"),text="THE WHOLE SETUP",x=110,y=800,rot=-3,anim="thump",fs=108)
    elif v=="V3":
        cut(S("h1")); add("svg",S("h1"),S("h2"),name="plug",x=380,y=420,anim="pop",scale=1.3); add("stamp",S("h1"),S("h2")+0.1,text="PLUG IN",x=260,y=980,rot=-4,anim="thump",fs=120)
        cut(S("h2")); add("svg",S("h2"),S("h3"),name="marker",x=360,y=470,anim="slideR",dist=700,scale=1.3); add("stamp",S("h2"),S("h3")+0.1,text="HAND OVER MARKERS",x=110,y=980,rot=3,anim="thump",fs=84)
        cut(S("h3")); add("stamp",W("h3","app"),S("h4"),text="NO APP",x=300,y=540,rot=-4,anim="thump",fs=120); add("stamp",W("h3","sound"),S("h4"),text="NO SOUND",x=240,y=800,rot=3,anim="thump",fs=120); add("svg",W("h3","sound"),S("h4"),name="speaker",x=380,y=1060,anim="pop")
        cut(S("h4")); add("stamp",S("h4"),nxt("h4"),text="THE WHOLE SETUP",x=110,y=800,rot=-3,anim="thump",fs=108)
    elif v=="V4":
        cut(S("h1")); add("strip",S("h1"),S("h2"),text="QUICK HEADS-UP",x=60,y=420,w=960,anim="type",dur=1.2,fs=76,rot=-1.5)
        add("cut",S("h1")+0.8,S("h2"),img="tablet.png",x=330,y=800,w=420,anim="slideB",rot=4)
        cut(S("h2")); [add("svg",S("h2")+0.15*i,S("h3"),name="card",x=110+i*300,y=620+(i%2)*60,anim="drop",rot=-6+6*i,dist=700) for i in range(3)]
        add("pill",W("h2","like"),S("h3"),text="LOOKS LIKE OURS",x=250,y=1100,rot=-3,anim="pop",fs=58)
        cut(S("h3")); add("stamp",S("h3"),S("h4"),text="NOT FROM GLOWLING",x=60,y=760,rot=-5,anim="thump",fs=96)
        cut(S("h4")); add("strip",S("h4"),nxt("h4"),text="THE REAL ONE SOLVES A PROBLEM",x=60,y=700,w=960,anim="type",dur=1.6,fs=58,rot=-1)
    elif v=="V5":
        cut(S("h1")); add("ctr",S("h1"),S("h2"),vals=[(0,"$0")]+[(S("h1")+0.12*i,"$%d"%int(847*min(1,i/8))) for i in range(1,9)],x=40,y=560,w=1000,fs=260,rot=-2,anim="pop",font="Anton",color="#b3261e")
        add("pill",W("h1","since"),S("h2"),text="SINCE JANUARY",x=300,y=1000,rot=-3,anim="pop",fs=64)
        cut(S("h2")); add("svg",S("h2"),S("h2")+4,name="clock",x=330,y=480,anim="pop"); add("pill",W("h2","fifty"),nxt("h2"),text="5:51 PM · WED",x=270,y=950,rot=-3,anim="pop",fs=64)
        add("cut",W("h2","trying"),nxt("h2"),img="tablet.png",x=290,y=1060,w=500,anim="slideB",rot=3); add("pill",W("h2","dinner"),nxt("h2"),text="BEFORE DINNER",x=280,y=1470,rot=2,anim="pop",fs=60)
    # ---------------- ledger ----------------
    sheet_until=S("b3")  if has("b3") else (S("b4"))
    cut(S("b1"))
    add("sheet",S("b1"),sheet_until,x=40,y=300,w=1000,anim="drop",rot=-1,dist=800)
    add("strip",S("b1")+0.2,sheet_until,text="TRIED",x=300,y=220,w=460,anim="drop",fs=80,rot=2,img="torn11.png")
    rows=[("kit.png","kit","HID IT",470),("easel.png","easel","NO ROOM",660),("tiles.png","tiles","ONE TOWER",850)]
    for img,key,stampt,yy in rows:
        tt=W("b1",key)
        if img=="tiles.png": add("photo",tt-0.05,sheet_until,img="tiles_card.jpg",x=140,y=yy-95,w=230,h=190,rot=-4,anim="pop",cap="")
        else: add("cut",tt-0.05,sheet_until,img=img,x=140,y=yy-100,w=210 if img=="kit.png" else 130,anim="pop",rot=-3)
        add("svg",tt+0.3,sheet_until,name="arrow",x=130,y=yy,anim="fade",scale=0.01)  # placeholder (hidden)
        add("stamp",tt+0.25,sheet_until,text=stampt,x=390,y=yy-40,rot=-6+3*rows.index((img,key,stampt,yy)),anim="thump",fs=62)
    cut(S("b2")); add("svg",S("b2"),S("b3") if has("b3") else S("b4"),name="garage",x=700,y=360,anim="drop",dist=500,draw=0.6,scale=0.75)
    add("stamp",W("b2","garage"),S("b3") if has("b3") else S("b4"),text="GARAGE",x=170,y=1010,rot=-8,anim="thump",fs=170)
    if has("b3"):
        cut(S("b3")); add("svg",S("b3"),S("b4"),name="clock",x=40,y=360,anim="pop",scale=1.25); add("cut",W("b3","pad")-0.1,S("b6"),img="tablet.png",x=250,y=640,w=760,anim="slideB",rot=3)
        add("pill",W("b3","right"),S("b4"),text="RIGHT THERE",x=300,y=1260,rot=-3,anim="pop",fs=64)
    else:
        add("cut",S("b4"),S("b6"),img="tablet.png",x=250,y=640,w=760,anim="slideB",rot=3)
    cut(S("b4")); add("stamp",W("b4","works"),S("b5"),text="IT WORKS",x=330,y=980,rot=-8,anim="thump",fs=100)
    cut(S("b5")); add("svg",S("b5"),S("b6"),name="marker",x=40,y=1120,anim="slideL",dist=500,scale=.001)
    add("svg",S("b5"),S("b6"),name="arrow",x=150,y=1120,anim="pop",draw=.5); add("pill",W("b5","over"),S("b6"),text="HANDED OVER",x=250,y=1350,rot=3,anim="pop",fs=60)
    cut(S("b6")); add("glitch",S("b6"),S("b6")+0.33,img="g1.jpg",anim="fade",dur=0.05)
    add("stamp",W("b6","never")+0.0,S("b7"),text="IT WAS NEVER YOU",x=60,y=740,rot=-4,anim="thump",fs=96)
    cut(S("b7")); add("photo",S("b7"),S("b8"),img="tiles_card.jpg",x=300,y=520,w=460,h=380,rot=-4,anim="drop"); add("pill",S("b7")+0.4,S("b8"),text="TOYS",x=430,y=1010,rot=2,anim="pop",fs=80)
    add("strip",W("b7","bring"),S("b8"),text="THE KID BRINGS THE INTEREST",x=60,y=1300,w=960,anim="type",dur=1.0,fs=50,rot=-1)
    cut(S("b8")); add("cut",S("b8"),S("b9"),img="tablet.png",x=230,y=600,w=640,anim="slideB",rot=3); add("svg",S("b8")+0.2,S("b9"),name="arrow",x=20,y=520,anim="pop",rot=-30,scale=1.1); add("svg",S("b8")+0.35,S("b9"),name="arrow",x=760,y=500,anim="pop",rot=35,scale=1.1)
    add("pill",W("b8","own"),S("b9"),text="BRINGS ITS OWN",x=280,y=1260,rot=-2,anim="pop",fs=68)
    cut(S("b9")); add("svg",S("b9"),S("b10"),name="panel",x=190,y=520,anim="pop",scale=1.0,draw=0.6); add("strip",W("b9","other"),S("b10"),text="THE OTHER WAY",x=100,y=1180,w=880,anim="drop",fs=64,rot=2)
    cut(S("b10")); add("svg",S("b10"),S("b11"),name="panel",x=190,y=500,anim="pop",scale=1.0,draw=1.4)
    add("pill",W("b10","clear"),S("b11"),text="CLEAR PANEL",x=330,y=1060,rot=-3,anim="pop",fs=64)
    add("svg",W("b10","marker"),S("b11"),name="marker",x=520,y=830,anim="slideR",dist=500,scale=.9,draw=.4,rot=-10)
    add("txt",W("b10","touches"),S("b11"),text="✦ ✦ ✦",x=250,y=660,w=300,anim="pop",fs=80,color="#e8a700")
    cut(S("b11")); add("photo",S("b11"),S("b15"),img="R4_panel_idle_crop.jpg",x=110,y=480,w=860,h=640,rot=-2,anim="drop",tape=True,cap="illustration")
    add("svg",S("b11")+0.3,S("b15"),name="dino",x=330,y=560,anim="fade",draw=1.2,scale=.95)
    cut(S("b12")); glowT=W("b12","glows")
    cut(S("b13")); add("stamp",W("b13","sits"),S("b14") if has("b14") else S("b15"),text="IT JUST SITS THERE",x=120,y=1220,rot=-3,anim="thump",fs=76)
    if has("b14"):
        cut(S("b14")); add("stamp",W("b14","app"),S("b15"),text="NO APP",x=330,y=520,rot=-4,anim="thump",fs=120); add("stamp",W("b14","sound"),S("b15"),text="NO SOUND",x=270,y=760,rot=3,anim="thump",fs=120); add("svg",W("b14","sound"),S("b15"),name="speaker",x=400,y=1020,anim="pop")
    cut(S("b15")); add("strip",W("b15","board"),S("b16"),text="DRAWING BOARD",x=60,y=520,w=960,anim="type",dur=0.6,fs=84,rot=-1.5); add("stamp",W("b15","babysitter"),S("b16"),text="NOT A BABYSITTER",x=150,y=880,rot=-5,anim="thump",fs=70)
    cut(S("b16")); add("photo",S("b16"),S("b17"),img="R1_lifestyle.jpg",x=170,y=300,w=740,h=950,rot=-2,anim="pop",tape=True)
    add("strip",W("b16","LED"),S("b17"),text="GLOWLING LED DRAWING BOARD",x=40,y=1290,w=1000,anim="type",dur=1.0,fs=52,rot=1)
    add("pill",W("b16","acrylic"),S("b17"),text="CLEAR ACRYLIC",x=560,y=420,rot=-4,anim="pop",fs=50); add("pill",W("b16","stand"),S("b17"),text="WHITE STAND",x=500,y=1050,rot=3,anim="pop",fs=50)
    cut(S("b17")); add("stamp",S("b17"),nxt("b17"),text="MARKERS SOLD SEPARATELY",x=70,y=820,rot=-3,anim="thump",fs=54)
    # ---------------- offer + wipe ----------------
    wipeT=W("b19","christmas") ; wipeEnd=wipeT+1.0
    if has("b18"):
        cut(S("b18")); add("sheet",S("b18"),wipeEnd,x=40,y=300,w=1000,anim="drop",rot=-1,dist=800)
        for i,(img,key,stampt,yy) in enumerate(rows):
            if img=="tiles.png": add("photo",S("b18")+.1*i,wipeEnd,img="tiles_card.jpg",x=140,y=yy-95,w=230,h=190,rot=-4,anim="pop")
            else: add("cut",S("b18")+.1*i,wipeEnd,img=img,x=140,y=yy-100,w=210 if img=="kit.png" else 130,anim="pop",rot=-3)
            add("stamp",S("b18")+.1*i,wipeEnd,text=stampt,x=390,y=yy-40,rot=-6+3*i,anim="pop",fs=62)
        add("stamp",W("b18","site"),wipeEnd,text="SOLD ONLY ON OUR SITE",x=60,y=1170,rot=-3,anim="thump",fs=70)
        add("strip",W("b18","site")+0.3,wipeEnd,text="tryglowling.store",x=200,y=1330,w=680,anim="drop",fs=56,rot=1.5)
    else:
        cut(wipeT-0.8); add("sheet",wipeT-0.8,wipeEnd,x=40,y=300,w=1000,anim="drop",rot=-1,dist=800)
        for i,(img,key,stampt,yy) in enumerate(rows):
            if img=="tiles.png": add("photo",wipeT-0.7,wipeEnd,img="tiles_card.jpg",x=140,y=yy-95,w=230,h=190,rot=-4,anim="pop")
            else: add("cut",wipeT-0.7,wipeEnd,img=img,x=140,y=yy-100,w=210 if img=="kit.png" else 130,anim="pop",rot=-3)
            add("stamp",wipeT-0.7,wipeEnd,text=stampt,x=390,y=yy-40,rot=-6+3*i,anim="pop",fs=62)
    cut(wipeT)
    add("wipe",wipeT,dur,x=40,y=300,w=1000,dur=0.9,rot=-1)   # paper-coloured wipe over the ledger
    add("photo",wipeT,wipeEnd,img="cloth_card.jpg",x=20,y=520,w=380,h=300,rot=-8,anim="sweep",dur=0.9,dist=600)
    add("txt",wipeEnd-0.05,dur,text="Glowling.",x=40,y=560,w=1000,anim="fade",fs=190,color="#f2a900",font="Caveat",glow=True)
    add("strip",W("b19","sale")-0.1,W("b19","buy"),text="CHRISTMAS SALE",x=60,y=1050,w=960,anim="drop",fs=76,rot=-1.5)
    cut(W("b19","buy")); tb=W("b19","buy"); tf=W("b19","free"); tbook=W("b19","book"); tg=W("b19","30")
    add("photo",tb,tbook,img="R3_boxstack.jpg",x=90,y=900,w=900,h=480,rot=-1.5,anim="slideB",dist=900)
    add("pill",tb,tf,text="BUY 2",x=100,y=960,rot=-4,anim="pop",fs=64)
    add("ctr",tb+0.4,tbook,vals=[(0,"2"),(tf-0.15,"2 + 1")],x=600,y=770,w=400,fs=120,anim="pop",font="Anton",color="#c8102e")
    add("stamp",tf,tbook,text="FREE",x=700,y=1160,rot=-9,anim="thump",fs=96,color="#c8102e")
    add("svg",tbook,tg,name="book",x=380,y=830,anim="drop",scale=0.9,draw=.8,dist=700); add("pill",tbook,tg,text="FREE TRACING BOOK",x=230,y=1330,rot=2,anim="pop",fs=60)
    nb=len(rows)
    add("ctr",tg,dur,vals=[(0,"1")]+[(tg+0.05*i,str(min(30,int(i*30/12)+1))) for i in range(1,13)],x=140,y=840,w=800,fs=260,font="Anton",anim="pop",color="#1d1a16")
    add("stamp",tg+0.7,dur,text="30-DAY MONEY-BACK GUARANTEE",x=40,y=1190,rot=-4,anim="thump",fs=62)
    cut(sd["dur"]-0.2); add("strip",sd["dur"]-0.3,dur,text="tryglowling.store",x=120,y=1420,w=840,anim="drop",fs=62,rot=1)
    return dict(dur=round(dur,2),cuts=sorted(set(cuts)),els=els,glowT=round(glowT,3))
for v in SENT: json.dump(build(v),open(f"/tmp/claude-0/-home-user-Kengokuhebun/8aadc6e6-93f1-5925-a984-2582c804173b/scratchpad/vox/{v}_tl.json","w")); print(v,"ok")
