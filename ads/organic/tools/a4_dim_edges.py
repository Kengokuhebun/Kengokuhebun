import cv2,numpy as np
P=[(965,2118),(1000,1950),(1031,1794),(1040,1784),(1343,1833),(1353,1844),(1330,1955),(1270,2220)]
def dim(src,dst,cap,cool=False,wid=12,hand=[(890,1920),(1000,1920),(1024,1950),(1070,1975),(1070,1995),(1020,1998),(1010,2050),(975,2078),(890,2110)]):
    im=cv2.imread(src).astype('f4');q=np.zeros(im.shape[:2],np.uint8);cv2.polylines(q,[np.array(P,np.int32)],False,255,wid)
    if hand: cv2.fillPoly(q,[np.array(hand,np.int32)],0)
    v=im.max(2);s=(v-im.min(2))/np.maximum(v,1);w=np.clip((.30-s)/.08,0,1)*cv2.GaussianBlur(q,(0,0),1.5)/255
    w*=np.clip((v-cap+15)/30,0,1);n=np.where(v>cap,cap+(v-cap)*.35,v);k=(1-w)+w*n/np.maximum(v,1);o=im*k[...,None]
    g=o.mean(2,keepdims=True);o=o*(1-w[...,None]*.7)+g*w[...,None]*.7
    cv2.imwrite(dst,o.clip(0,255).astype('u1'),[1,94])
if __name__=='__main__':
    import sys;dim(sys.argv[1],sys.argv[2],float(sys.argv[3]))
    cv2.imwrite('z.jpg',cv2.resize(cv2.imread(sys.argv[2])[1740:2280,900:1440],(800,800)))
