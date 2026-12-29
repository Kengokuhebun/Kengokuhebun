import cv2,numpy as np,subprocess
def rd(p):
    c=cv2.VideoCapture(p);o=[]
    while 1:
        k,x=c.read()
        if not k:return o
        o.append(x)
B,V=rd('c.mp4'),rd('v.mp4');S,N,J=7,97,105
H,W=V[0].shape[:2]
vi=lambda i:max(0,i-(N-J))
o=cv2.SIFT_create(2500)
def fe(im):
    h,w=im.shape[:2];m=np.zeros((h,w),np.uint8);m[330:560,180:300]=255;m[330:440,300:440]=255;m[340:590,560:]=255;m[880:,450:]=255;m[950:,235:300]=255
    return o.detectAndCompute(cv2.cvtColor(im,6),m)
ks=list(range(0,N,6))+[N-1];M=[]
for i in ks:
    k,d=fe(B[S+i]);K,D_=fe(V[vi(i)]);g=[m for m,n in cv2.BFMatcher().knnMatch(d,D_,k=2) if m.distance<.75*n.distance]
    m,inl=cv2.estimateAffine2D(np.float32([k[x.queryIdx].pt for x in g]),np.float32([K[x.trainIdx].pt for x in g]),ransacReprojThreshold=2);M.append(m)
M=np.array(M);print(M[0].round(3),M[-1].round(3),inl.sum())
R=M.reshape(-1,6);print('spread',np.ptp(R,0).round(3))
Ms=np.stack([np.interp(range(N),ks,np.convolve(np.pad(R[:,c],1,'edge'),np.ones(3)/3,'valid')) for c in range(6)],1).reshape(-1,2,3)
# colour: match shadows/mids/highlights to the kept video on the left part
q=np.linspace(0,100,41);src=[];dst=[]
for i in range(0,N,12):
    w=cv2.warpAffine(B[S+i],Ms[i],(W,H));src.append(w[30:1190,20:440]);dst.append(V[vi(i)][30:1190,20:440])
src=np.stack(src);dst=np.stack(dst);LUT=[]
for c in range(3):
    x=np.percentile(src[...,c],q);y=np.percentile(dst[...,c],q);x=np.maximum.accumulate(x+np.arange(41)*1e-4)
    l=np.interp(range(256),x,y);l=np.convolve(np.pad(l,6,'edge'),np.ones(13)/13,'valid');LUT.append(l)
    print('lut',l[[10,30,60,120,200]].round())
LUT=np.stack(LUT,1).clip(0,255).astype(np.uint8)[None]
# seam runs between boy and mom, through her plain robe
ys=np.arange(H);seam=np.interp(ys,[0,400,540,590,640,1279],[440,440,442,462,474,474])
al=np.clip((np.arange(W)[None]-seam[:,None])/14+.5,0,1)[...,None]
al=np.maximum(al,np.clip((285-ys)/40,0,1)[:,None,None])
def pj(im):
    h=cv2.cvtColor(im,40).astype('f4');z=h[590:760,275:425].reshape(-1,3);z=z[(z[:,0]>95)&(z[:,0]<125)&(z[:,1]>60)];return np.median(z,0)
c0=pj(cv2.LUT(cv2.warpAffine(B[S+20],Ms[20],(W,H)),LUT));v0=pj(V[20]);print('pajama hsv',c0,v0)
def fix(im):
    h=cv2.cvtColor(im,40).astype('f4')
    k=(np.clip((h[...,0]-88)/8,0,1)*np.clip((130-h[...,0])/6,0,1)*np.clip((h[...,1]-25)/30,0,1))
    k[:,:215]=0;k[:560]=0;k[995:]=0
    k=cv2.GaussianBlur(k,(0,0),1)
    h[...,0]+=k*(v0[0]-c0[0]);h[...,1]*=1+k*(v0[1]/c0[1]-1);h[...,2]*=1+k*(v0[2]/c0[2]-1)
    return cv2.cvtColor(h.clip(0,255).astype(np.uint8),54)
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-c:v','libx264','-crf','15','-preset','slow','-pix_fmt','yuv420p','jvc.mp4'],stdin=subprocess.PIPE)
out=[]
for i in range(N):
    w=cv2.warpAffine(B[S+i],Ms[i],(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    w=fix(cv2.LUT(w,LUT))
    bt=np.clip((ys-1175)/24,0,1)[:,None,None];w=w*(1-bt)+V[vi(i)]*bt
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
a,b=au('c.mp4'),au('v.mp4');sp=2000;F=1920
n=N*sp;h=a[S*sp:S*sp+n+F].copy()
def act(x):
    q=x[:len(x)//960*960].reshape(-1,960*2);r=np.sqrt((q**2).mean(1));return 20*np.log10(np.sqrt((r[r>.02]**2).mean()))
g=act(b[:int(4.35*48000)])-act(h);print('gain dB',g);h*=10**(g/20)
t=b[J*sp:].copy();h[n:]*=np.linspace(1,0,F)[:h.shape[0]-n,None];t[:F]*=np.linspace(0,1,F)[:,None]
o=np.zeros((n+len(t),2),'f4');o[:len(h)]+=h;o[n:]+=t
print('peak',abs(o).max());o=np.clip(o,-.98,.98)
subprocess.run(['ffmpeg','-v','error','-y','-i','jvc.mp4','-f','f32le','-ar','48000','-ac','2','-i','-','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','hookC.mp4'],input=o.tobytes())
# checks
cv2.imwrite('full.jpg',np.hstack([out[i] for i in (0,40,96,97)]))
z=np.hstack([out[i][280:640,0:460] for i in range(N-5,N+1)]);cv2.imwrite('joinc.jpg',z)
z=np.hstack([out[i][280:900,300:640] for i in (0,30,60,85,96)]);cv2.imwrite('seamc.jpg',z)
d=[np.abs(out[i+1].astype('f4')-out[i]).mean() for i in range(len(out)-1)];print('join jump',np.round(d[N-6:N+1],1),'normal',np.median(d),np.max(d[:N-1]))
def f0(x,s,e):
    x=x[int(s*48000):int(e*48000)].mean(1)[::3];r=[]
    for k in range(0,len(x)-800,320):
        y=x[k:k+800];
        if np.sqrt((y**2).mean())<.03:continue
        y=y-y.mean();c=np.correlate(y,y,'full')[799:]/((y**2).sum());l=35+np.argmax(c[35:200])
        if c[l]>.6:r.append(16000/l)
    return np.percentile(r,[25,50,75]).round() if r else None
print('boy B',f0(a,.3,2.3),'boy keep',f0(b,.6,3),f0(b,4.4,6.0));print('dad B',f0(a,3.1,4.25),'dad keep',f0(b,3.3,4.35),f0(b,6.4,7.1))
