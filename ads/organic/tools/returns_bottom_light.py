# adds the soft bottom-edge light to the drawing part, fading in as the marker first touches
import cv2,numpy as np,subprocess,sys
src,out=sys.argv[1],sys.argv[2];T0=float(sys.argv[3]) if len(sys.argv)>3 else 3.95
c=cv2.VideoCapture(src);fps=c.get(5);W,H=int(c.get(3)),int(c.get(4))
A,B=np.array((367,848.)),np.array((581,903.))
yy,xx=np.mgrid[0:H,0:W].astype('f4')
d=B-A;L=np.hypot(*d);u=d/L;n=np.array((u[1],-u[0]))      # n points up the panel
s=(xx-A[0])*u[0]+(yy-A[1])*u[1];h=(xx-A[0])*n[0]+(yy-A[1])*n[1]
end=1/(1+np.exp(-(s-2)/1.5))/(1+np.exp((s-L+2)/1.5))
core=np.exp(-(h/1.6)**2)*.75;up=np.where(h>0,np.exp(-np.clip(h,0,None)/13),0)*.30;dn=np.where(h<=0,np.exp(np.clip(h,None,0)/7),0)*.22
g=((core+up+dn)*end)[...,None]*np.array((255,250,244),'f4')/255
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-crf','15','-preset','fast','-pix_fmt','yuv420p','-c:a','copy',out],stdin=subprocess.PIPE)
i=0
while 1:
    ok,f=c.read()
    if not ok:break
    a=np.clip((i/fps-T0)/.35,0,1)
    if a>0:
        x=f.astype('f4')/255;x=1-(1-x)*(1-g*a);f=(x*255).clip(0,255).astype('u1')
    p.stdin.write(f.tobytes());i+=1
p.stdin.close();p.wait();print(i,fps)
