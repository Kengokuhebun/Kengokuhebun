import cv2,numpy as np,subprocess,sys
# take the wrong white foot in front of the strip out of the dog clip
src,dst=sys.argv[1:3];c=cv2.VideoCapture(src);F=[]
while True:
    r,f=c.read()
    if not r:break
    F.append(f)
fps=c.get(5);H,W=F[0].shape[:2]
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-crf','14','-pix_fmt','yuv420p','-c:a','copy',dst],stdin=subprocess.PIPE)
x0,x1,y0,y1=312,432,1048,1145
L=F[-1][y0:y1,x0:x1].copy();S=F[-1][y0:y1,x0+125:x1+125].copy()
D=np.abs(L.astype(int)-S.astype(int)).max(2);M=(D>16).astype(np.uint8)
M=cv2.morphologyEx(M,cv2.MORPH_CLOSE,np.ones((9,9)));M=cv2.morphologyEx(M,cv2.MORPH_OPEN,np.ones((5,5)))
n,lab,st,_=cv2.connectedComponentsWithStats(M);M=(lab==1+st[1:,4].argmax()).astype(np.uint8);M=cv2.dilate(M,np.ones((11,11)));print(st[1:,:].tolist()[:3])
for f in F:
    r=f[y0:y1,x0:x1].copy();h=cv2.cvtColor(r,cv2.COLOR_BGR2HSV)
    d=np.abs(cv2.GaussianBlur(r,(5,5),0).astype(int)-cv2.GaussianBlur(L,(5,5),0).astype(int)).max(2)
    if (d<26).mean()>.93: m=M
    else:
        blue=cv2.dilate(((h[...,0]>95)&(h[...,0]<130)&(h[...,1]>70)).astype(np.uint8),np.ones((5,5)))
        w=((h[...,1]<70)&(h[...,2]>90)).astype(np.uint8)
        w=cv2.morphologyEx(w,cv2.MORPH_OPEN,np.ones((3,3)));m=np.maximum(cv2.dilate(w,np.ones((3,3))),cv2.dilate(w,np.ones((13,13)))*(d<30))*M*(1-blue)
    a=cv2.GaussianBlur(m.astype(np.float32),(3,3),0)[...,None]
    f[y0:y1,x0:x1]=(r*(1-a)+S*a).astype(np.uint8);p.stdin.write(f.tobytes())
p.stdin.close();p.wait()
