import cv2,numpy as np,subprocess
def rd(p):
    c=cv2.VideoCapture(p);o=[]
    while 1:
        k,x=c.read()
        if not k:return o
        o.append(x)
B,V=rd('b.mp4'),rd('v.mp4');S,N,J=4,109,105
H,W=B[0].shape[:2]
vi=lambda i:max(0,i-(N-J))
orb=cv2.ORB_create(3000)
def feats(im):
    m=np.zeros((H,W),np.uint8); m[330:560,180:300]=255; m[340:600,520:]=255; m[900:,470:]=255; m[960:,240:300]=255
    return orb.detectAndCompute(cv2.cvtColor(im,6),m)
M=[]
for i in range(N):
    k1,d1=feats(B[S+i]);k2,d2=feats(V[vi(i)])
    g=cv2.BFMatcher(cv2.NORM_HAMMING,crossCheck=True).match(d1,d2)
    a=np.float32([k1[x.queryIdx].pt for x in g]);b=np.float32([k2[x.trainIdx].pt for x in g])
    m,inl=cv2.estimateAffinePartial2D(a,b,ransacReprojThreshold=1.5);M.append(m)
M=np.array(M);print('scale',M[:,0,0].min(),M[:,0,0].max(),'tx',M[:,0,2].min(),M[:,0,2].max(),'ty',M[:,1,2].min(),M[:,1,2].max(),'inl',inl.mean())
k=np.ones(7)/7
Ms=np.stack([np.convolve(np.pad(M[:,r,c],3,'edge'),k,'valid') for r in range(2) for c in range(3)],1).reshape(-1,2,3)
# seam runs between boy and mom, through her plain robe
ys=np.arange(H);seam=np.interp(ys,[0,400,560,640,860,1000,1279],[440,440,462,474,474,474,474])
al=np.clip((np.arange(W)[None]-seam[:,None])/14+.5,0,1)[...,None]
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-c:v','libx264','-crf','15','-preset','slow','-pix_fmt','yuv420p','jv.mp4'],stdin=subprocess.PIPE)
out=[]
for i in range(N):
    w=cv2.warpAffine(B[S+i],Ms[i],(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    out.append((w*(1-al)+V[vi(i)]*al).astype(np.uint8))
out+=V[J:]
T=out[N].copy();gt=cv2.cvtColor(T,6);D=cv2.DISOpticalFlow_create(2);X,Y=np.meshgrid(np.arange(W,dtype='f4'),np.arange(H,dtype='f4'))
for q in range(4):
    i=N-4+q;e=(q+1)/5;A=out[i];ga=cv2.cvtColor(A,6)
    f1=D.calc(ga,gt,None);f2=D.calc(gt,ga,None)
    wa=cv2.remap(A,X-e*f1[...,0],Y-e*f1[...,1],1,borderMode=1);wt=cv2.remap(T,X-(1-e)*f2[...,0],Y-(1-e)*f2[...,1],1,borderMode=1)
    m=(wa*(1-e)+wt*e);out[i]=(m*(1-al)+A*al).astype(np.uint8)
for f in out:p.stdin.write(f.tobytes())
p.stdin.close();p.wait()
def au(q):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',q,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2)
a,b=au('b.mp4'),au('v.mp4');sp=2000;F=1920
n=N*sp;h=a[S*sp:S*sp+n+F].copy()
def act(x):
    q=x[:len(x)//960*960].reshape(-1,960*2);r=np.sqrt((q**2).mean(1));return 20*np.log10(np.sqrt((r[r>.02]**2).mean()))
g=act(b[:int(4.35*48000)])-act(h);print('gain dB',g);h*=10**(g/20)
t=b[J*sp:].copy();h[n:]*=np.linspace(1,0,F)[:h.shape[0]-n,None];t[:F]*=np.linspace(0,1,F)[:,None]
o=np.zeros((n+len(t),2),'f4');o[:len(h)]+=h;o[n:]+=t
print('peak',abs(o).max());o=np.clip(o,-.98,.98)
subprocess.run(['ffmpeg','-v','error','-y','-i','jv.mp4','-f','f32le','-ar','48000','-ac','2','-i','-','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','hookB.mp4'],input=o.tobytes())
# checks
z=np.hstack([out[i][280:640,0:460] for i in range(N-5,N+1)]);cv2.imwrite('join.jpg',z)
z=np.hstack([out[i][280:900,300:640] for i in (0,30,60,90,108)]);cv2.imwrite('seam.jpg',z)
d=[np.abs(out[i+1].astype('f4')-out[i]).mean() for i in range(len(out)-1)];print('join jump',np.round(d[N-6:N+1],1),'normal',np.median(d),np.max(d[:N-1]))
def f0(x,s,e):
    x=x[int(s*48000):int(e*48000)].mean(1)[::3];r=[]
    for k in range(0,len(x)-800,320):
        y=x[k:k+800];
        if np.sqrt((y**2).mean())<.03:continue
        y=y-y.mean();c=np.correlate(y,y,'full')[799:]/((y**2).sum());l=35+np.argmax(c[35:200])
        if c[l]>.6:r.append(16000/l)
    return np.percentile(r,[25,50,75]).round() if r else None
print('boy B',f0(a,.1,2.6),'boy keep',f0(b,.6,3),f0(b,4.4,6.0));print('dad B',f0(a,3.2,4.45),'dad keep',f0(b,3.3,4.35),f0(b,6.4,7.1))
