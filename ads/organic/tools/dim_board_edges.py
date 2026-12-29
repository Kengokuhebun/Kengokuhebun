import cv2,numpy as np,sys
src,dst,cap=sys.argv[1],sys.argv[2],float(sys.argv[3]);im=cv2.imread(src).astype('f4')
P=np.array([(781,2003),(781,1618),(792,1606),(1308,1606),(1319,1618),(1323,2001)],np.int32)
m=np.zeros(im.shape[:2],np.uint8);cv2.polylines(m,[P],False,255,13)
v=im.max(2);sat=(v-im.min(2))/np.maximum(v,1)
w=np.clip((.24-sat)/.08,0,1)*cv2.GaussianBlur(m,(0,0),1.5)/255
n=np.where(v>cap,cap+(v-cap)*.22,v);k=(1-w)+w*n/np.maximum(v,1)
cv2.imwrite(dst,(im*k[...,None]).clip(0,255).astype('u1'),[1,94])
