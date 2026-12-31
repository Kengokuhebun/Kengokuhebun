import cv2,numpy as np
def dim(img,segs,hw=16,keep=.28):
    """darken lit edge lines: replace strip by its surroundings plus a little highlight; leaves skin/green/marker-body areas"""
    o=img.astype(np.float32);H,W=o.shape[:2]
    for (x1,y1,x2,y2) in segs:
        n=int(np.hypot(x2-x1,y2-y1));d=np.array([x2-x1,y2-y1])/n;p=np.array([-d[1],d[0]])
        T,U=np.meshgrid(np.arange(n),np.arange(-hw*2,hw*2+1))
        X=(x1+T*d[0]+U*p[0]).astype(np.float32);Y=(y1+T*d[1]+U*p[1]).astype(np.float32)
        S=cv2.remap(o,X,Y,1)
        a=S[:5].mean(0);b=S[-5:].mean(0);k=(U[:,0]+hw*2)/(4*hw)
        base=a[None]*(1-k)[:,None,None]+b[None]*k[:,None,None]
        base=cv2.GaussianBlur(base,(41,1),0)
        r=base+np.clip(S-base,-60,255)*keep
        hs=cv2.cvtColor(np.clip(S,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV)
        prot=((hs[...,1]>75)&(hs[...,2]>70)).astype(np.float32);prot=cv2.dilate(prot,np.ones((9,25)));
        w=np.clip((hw*1.6-np.abs(U))/(hw*.5),0,1)*(1-cv2.GaussianBlur(prot,(15,9),0));w=w[...,None]
        S2=S*(1-w)+r*w
        # paste back
        M=np.array([[d[0],d[1]],[p[0],p[1]]]);x0,x3=int(max(0,min(x1,x2)-3*hw)),int(min(W,max(x1,x2)+3*hw));y0,y3=int(max(0,min(y1,y2)-3*hw)),int(min(H,max(y1,y2)+3*hw))
        XX,YY=np.meshgrid(np.arange(x0,x3),np.arange(y0,y3))
        t=((XX-x1)*d[0]+(YY-y1)*d[1]).astype(np.float32);u=((XX-x1)*p[0]+(YY-y1)*p[1]+2*hw).astype(np.float32)
        ins=((t>=0)&(t<n-1)&(u>2)&(u<4*hw-2))
        R=cv2.remap(S2,t,u,1);o[y0:y3,x0:x3][ins]=R[ins]
    return np.clip(o,0,255).astype(np.uint8)
