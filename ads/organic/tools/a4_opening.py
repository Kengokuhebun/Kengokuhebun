import cv2,numpy as np,subprocess,sys
W,H=1536,2752
N=cv2.imread('n2f.jpg').astype('f4');T=cv2.imread('t0.jpg').astype('f4')
F=[cv2.resize(cv2.imread(f'sf/{i:03d}.png'),(W,H),interpolation=cv2.INTER_CUBIC) for i in range(1,97)]
f=np.mean([x.astype('f4') for x in F[:4]],0)
def poly(ps,b=0):
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(ps,np.int32)],255)
    return cv2.GaussianBlur(m,(0,0),b).astype('f4')/255 if b else m
def fit(src,dst,m):
    k=m>0;o=src.copy()
    for c in range(3):
        a,b=src[...,c][k],dst[...,c][k];g=np.clip(b.std()/max(a.std(),1),.85,1.15);o[...,c]=(src[...,c]-a.mean())*g+b.mean()
    return o
mix=lambda a,b,w:a*(1-w[...,None])+b*w[...,None]
# 1 couch and table where the girl was
P=N.copy()
cl=fit(T,f,poly([(705,1710),(770,1710),(770,1935),(705,1935)]))
cp=fit(T,f,poly([(820,1720),(860,1720),(860,1850),(830,1850)]))
girl=poly([(600,1300),(888,1300),(888,1715),(905,1720),(905,1800),(985,1810),(1000,1850),(1000,1945),(600,1945)])
Tin=fit(T,N,poly([(1010,1760),(1130,1740),(1130,1880),(1000,1880)])*0+poly([(888,1720),(960,1720),(960,1800),(888,1800)]))
girl[1770:1908,:826]=0
Tin[1580:1640,862:900]=N[1580:1640,892:930]
Tin[1900:1945,700:780]=f[1900:1945,700:780];Tin[1900:1945,780:850]=f[1900:1945,708:778]
Tin[1880:1945,948:1003]=Tin[1880:1945,890:945]
P=mix(P,Tin,cv2.GaussianBlur(girl,(0,0),4).astype('f4')/255)
rng=np.random.default_rng(3);tb=P.copy()
for y in range(1938,2150):
    x0,x1=765,935
    l=f[y,738:764].mean(0);a=N[1955:1985,938:950].mean((0,1));b=N[2060:2090,895:915].mean((0,1));q=np.clip((y-1975)/90,0,1);r=a*(1-q)+b*q
    if y>2075: r=N[y,890:915].mean(0)
    u=np.linspace(0,1,x1-x0)[:,None];tb[y,x0:x1]=l*(1-u)+r*u+cv2.GaussianBlur(rng.normal(0,5,(x1-x0,1)).astype('f4'),(1,5),0)
    tb[y,:x0]=f[y,:x0]
tm=poly([(600,1944),(938,1944),(929,1979),(900,1985),(897,2030),(890,2060),(890,2150),(600,2150)])
P=mix(P,tb,cv2.GaussianBlur(tm,(0,0),1.5).astype('f4')/255)
# 2 blank panel: jeans from the empty board picture instead of the cat
pan=[(983,1548),(1226,1587),(1172,2060),(915,2000)]
hsv=cv2.cvtColor(N.astype('u1'),cv2.COLOR_BGR2HSV);cat=((hsv[...,0]>45)&(hsv[...,0]<90)&(hsv[...,1]>45)).astype('u1')*255
cat&=poly([(985,1575),(1215,1610),(1190,1975),(990,1975)]);cat0=cat.copy();cat=cv2.dilate(cat,np.ones((13,13)))
inside=poly([(1000,1580),(1200,1610),(1170,1890),(1000,1890)]);good=inside.copy();good[cat>0]=0
J=fit(T,N,good);w=cv2.GaussianBlur(cat,(0,0),3).astype('f4')/255;w[1892:]=0
P=mix(P,J,w);low=cv2.dilate(cat0,np.ones((9,9)));low[:1874]=0;low[:,:1003]=0
lg=poly([(985,1888),(1132,1888),(1132,1944),(985,1944)])
P=mix(P,np.roll(J,58,0),cv2.GaussianBlur(lg,(0,0),2).astype('f4')/255*(np.arange(H)<1945)[:,None])
low[:1945]=0
P=cv2.inpaint(P.clip(0,255).astype('u1'),low,5,cv2.INPAINT_TELEA).astype('f4')
h=poly([(960,1700),(1215,1700),(1190,1985),(940,1985)],3);gx=np.clip(P[...,1]-np.maximum(P[...,0],P[...,2]),0,None);P[...,1]-=gx*h
P[1945:1962,1090:1134]=P[1963:1980,1090:1134]
# 3 left edge of the small board that her hand covered
e=np.zeros((H,W),np.uint8);cv2.line(e,(962,1800),(924,1992),255,5,cv2.LINE_AA)
P=mix(P,np.full_like(P,205),cv2.GaussianBlur(e,(0,0),1)/255*.6)
# 4 put it over the big board in every frame
R=poly([(765,1990),(765,1800),(835,1780),(900,1470),(935,1462),(1362,1525),(1372,1560),(1330,1935),(1350,1985),(1350,2040),(1290,2050),(1290,2130),(1235,2130),(765,2090)])
R=cv2.GaussianBlur(R,(0,0),5).astype('f4')/255
ring=((cv2.dilate((R>.02).astype('u1'),np.ones((61,61)))>0)&(R<.01))
D=np.where(ring[...,None],f-P,0);k=cv2.GaussianBlur(ring.astype('f4'),(0,0),70)
D=cv2.GaussianBlur(D.astype('f4'),(0,0),70)/np.maximum(k,1e-3)[...,None];P2=P+np.clip(D,-14,14)
out=[]
for x in F:
    o=mix(x.astype('f4'),P2,R).clip(0,255).astype('u1');out.append(cv2.resize(o[330:2480,170:1370],(720,1280),interpolation=cv2.INTER_AREA if 0 else cv2.INTER_LANCZOS4))
p=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s 720x1280 -r 24 -i - -i clean/start.mp4 -map 0:v -map 1:a -vf unsharp=5:5:0.5 -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a copy start4.mp4'.split(),stdin=subprocess.PIPE)
for o in out:p.stdin.write(o.tobytes())
p.stdin.close();p.wait()
cv2.imwrite('z.jpg',np.hstack([cv2.resize(out[40][730:1060,260:700],(1320,990)),cv2.resize(out[40][730:1060,260:700],(1,990))]) if 1 else 0)
cv2.imwrite('s.jpg',np.hstack([cv2.resize(out[i],(450,800)) for i in (0,30,60,90)]))
