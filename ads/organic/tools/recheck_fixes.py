import cv2,numpy as np,subprocess,sys
from dim_edges import dim
P='/home/user/Kengokuhebun/ads/organic/clips/'
def rd(f):
    c=cv2.VideoCapture(f);o=[]
    while 1:
        k,x=c.read()
        if not k:return o
        o.append(x)
def wr(F,src,dst):
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','720x1280','-r','24','-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-crf','13','-preset','fast','-pix_fmt','yuv420p','-c:a','copy',dst],stdin=subprocess.PIPE)
    for f in F:p.stdin.write(f.tobytes())
    p.stdin.close();p.wait()
def wall(f):
    f=dim(f,[(690,853,639,1030),(500,832,684,854)],hw=7,keep=.35)
    m=np.zeros(f.shape[:2],np.float32);cv2.fillPoly(m,[np.array([(548,947),(573,949),(572,964),(552,965)])],1);m=cv2.GaussianBlur(m,(3,3),0)[...,None]
    r=f.astype(np.float32);b=r[966:969,540:580].mean(0);b=cv2.GaussianBlur(b[None],(9,1),0)
    g=r.copy();g[940:970,540:580]=b;return (r*(1-m)+g*m).astype(np.uint8)
def gran(f):
    r=f.astype(np.float32);h=cv2.cvtColor(f,cv2.COLOR_BGR2HSV)
    # letters behind the shoulder
    x0,x1,y0,y1=140,245,765,890;c=r[y0:y1,x0:x1];hc=h[y0:y1,x0:x1]
    boy=((hc[...,0]<34)&(hc[...,1]>95)).astype(np.uint8);boy=cv2.morphologyEx(boy,cv2.MORPH_OPEN,np.ones((9,9)));boy=cv2.dilate(cv2.morphologyEx(boy,cv2.MORPH_CLOSE,np.ones((15,15))),np.ones((3,3)))
    k=(1-boy).astype(np.float32)[...,None];n=cv2.GaussianBlur(c*k,(0,0),7);d=cv2.GaussianBlur(k,(0,0),7)
    bl=n/np.maximum(d[...,None],1e-3)
    e=np.zeros(c.shape[:2],np.float32);e[8:-8,8:-8]=1;e=cv2.GaussianBlur(e,(15,15),0)[...,None]
    w=cv2.GaussianBlur(cv2.dilate(boy,np.ones((3,3))).astype(np.float32),(5,5),0)[...,None];w=(1-w)*e;r[y0:y1,x0:x1]=c*(1-w)+bl*w
    # pink left edge
    x0,x1,y0,y1=444,492,880,990;c=r[y0:y1,x0:x1].copy();hc=h[y0:y1,x0:x1]
    X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1));lx=480+(Y-868)*(453-480)/(985-868)
    near=np.abs(X-lx)<9;pk=(hc[...,0]>125)&(hc[...,0]<172)&(hc[...,1]>38)&(hc[...,2]>95)
    m=cv2.GaussianBlur(cv2.dilate((near&pk).astype(np.uint8),np.ones((3,5))).astype(np.float32),(3,3),0)[...,None]
    L=np.roll(c,9,1);R=np.roll(c,-9,1);t=np.clip((X-lx+9)/18,0,1)[...,None]
    b=L*(1-t)+R*t+14*np.exp(-((X-lx)/1.6)**2)[...,None]
    r[y0:y1,x0:x1]=c*(1-m)+b*m
    return dim(np.clip(r,0,255).astype(np.uint8),[(687,853,636,1030)],hw=6,keep=.45)
j=sys.argv[1]
if j=='wall':wr([wall(f) for f in rd(P+'4/parts/w2.mp4')],P+'4/parts/w2.mp4','w2.mp4')
elif j=='mom':
    D=rd(P+'6/parts/d2f.mp4')[70];F=rd(P+'6/parts/q3.mp4');a=D[640:760,600:700].reshape(-1,3).mean(0);b=F[10][640:760,600:700].reshape(-1,3).mean(0);print(a,b)
    g=(a/a.mean())/(b/b.mean());g=1+(g-1)*.45;print(g);O=[]
    X,Y=np.meshgrid(np.arange(720,dtype=np.float32),np.arange(1280,dtype=np.float32))
    s=np.where(X<504,np.interp(X,[430,504],[0,2.5]),np.interp(X,[504,650],[-2.5,0]))*np.interp(Y,[480,492,512,522],[0,1,1,0])
    for f in F[:78]:
        r=cv2.remap(f,X,(Y+s).astype(np.float32),1).astype(np.float32)
        u,v=564,582;k=np.linspace(0,1,v-u)[:,None,None];k=k*k*(3-2*k);A=r[u-3:u].mean(0);B=r[v:v+3].mean(0)
        r[u:v]=A[None]*(1-k)+B[None]*k
        r=np.clip(r*g,0,255).astype(np.uint8)
        O.append(r)
    O+= [O[-1]]*10;wr(O,P+'6/parts/q3.mp4','q3.mp4')
else:wr([gran(f) for f in rd(P+f'7/parts/{j}.mp4')],P+f'7/parts/{j}.mp4',j+'.mp4')
