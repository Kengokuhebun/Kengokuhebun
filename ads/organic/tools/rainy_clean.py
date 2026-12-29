import cv2,numpy as np,subprocess
def run(n,fn):
    c=cv2.VideoCapture(f'clips/{n}.mp4')
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','720x1280','-r','24','-i','-','-i',f'clips/{n}.mp4','-map','0:v','-map','1:a','-c:v','libx264','-crf','12','-pix_fmt','yuv420p','-c:a','copy',f'clean/{n}.mp4'],stdin=subprocess.PIPE)
    k=0
    while True:
        ok,f=c.read()
        if not ok: break
        p.stdin.write(fn(f).tobytes());k+=1
    p.stdin.close();p.wait();print(n,k)
def mask(p,b):
    m=np.zeros((1280,720),np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],255);return cv2.GaussianBlur(m,(0,0),b).astype('f4')/255
def neutral(m,only):
    def f(im):
        l=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype('f4');a=l[...,1]-128;b=l[...,2]-128
        w=m*(np.clip((a-(4 if only=='pink' else 0))/5,0,1) if only=='pink' else np.clip((b-1)/4,0,1))
        l[...,1]-=w*(a-3)*.9;l[...,2]-=w*(b+1)*.8
        return cv2.cvtColor(l.clip(0,255).round().astype('u1'),cv2.COLOR_LAB2BGR)
    return f
run('6pm',neutral(mask([(356,894),(420,888),(560,930),(790,922),(800,960),(606,986),(560,992),(356,925)],3),'pink'))
run('4pm',neutral(mask([(362,898),(440,905),(447,863),(525,885),(525,930),(590,950),(590,978),(362,925)],3),'warm'))
def table(im):
    f=im.astype('f4');L=f[930:975,335:352].mean((0,1));R=f[930:975,362:380].mean((0,1));g=R/L
    r=np.clip((np.arange(720)-225)/130,0,1)*(np.arange(720)<357)
    m=np.zeros((1280,720),'f4');m[908:1000]=r;br=np.clip((f.mean(2)-95)/30,0,1);m*=br
    m=cv2.GaussianBlur(m,(0,0),1.2)[...,None]
    return (f*(1-m+m*g)).clip(0,255).astype('u1')
run('start',table)
