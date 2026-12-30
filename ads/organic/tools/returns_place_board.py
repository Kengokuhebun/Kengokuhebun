import cv2,numpy as np,sys,os
R='/tmp/claude-0/s/448936864482/scratchpad/rs';h=os.getcwd();os.chdir(R);sys.path.insert(0,R)
import small as s
os.chdir(h);k=1536/893
A=cv2.imread('r1.jpg');H,W=A.shape[:2]
def P(p):return (np.array(p)*k).astype(np.int32)
m=np.zeros((H,W),np.uint8)
# lines of the old panel, its base, block and feet, marker, paper corner under it
cv2.polylines(m,[P([(312,1140),(330,952),(642,872),(596,1045)])],False,255,30)
cv2.fillPoly(m,[P([(300,1125),(415,1085),(425,1040),(520,1022),(530,1050),(598,1030),(605,1062),(540,1085),(642,1138),(640,1160),(612,1163),(520,1112),(455,1130),(460,1222),(425,1230),(412,1130),(320,1158)])],255)
cv2.fillPoly(m,[P([(462,930),(480,928),(562,1000),(550,1018),(535,1012)])],255)
q=cv2.resize(A,None,fx=.35,fy=.35,interpolation=cv2.INTER_AREA);mq=(cv2.resize(m,(q.shape[1],q.shape[0]))>10).astype('u1')*255
f=cv2.resize(cv2.inpaint(q,cv2.dilate(mq,np.ones((3,3))),7,cv2.INPAINT_TELEA),(W,H),interpolation=cv2.INTER_CUBIC)
w=cv2.GaussianBlur(cv2.dilate(m,np.ones((7,7))),(0,0),3)[...,None]/255.;o=A*(1-w)+f*w
S=.74;tx,ty=int(545*k),int(1090*k)   # base centre
M=np.float32([[S,0,tx-S*1026],[0,S,ty-S*2010]])
sb=cv2.warpAffine(s.A,M,(W,H),flags=cv2.INTER_AREA);sa=cv2.warpAffine(s.al,M,(W,H),flags=cv2.INTER_AREA)[...,None]
pn=cv2.warpAffine(s.pm([s.P]).astype('f4')/255,M,(W,H))[...,None];o=o*(1-pn*.1)+235*pn*.1
sh=cv2.GaussianBlur(cv2.warpAffine(s.pm([s.base]).astype('f4')/255,M+np.float32([[0,0,0],[0,0,10]]),(W,H)),(0,0),9)[...,None];o*=1-sh*.3
o=o*(1-sa)+np.clip(sb*1.12,0,255)*sa
# green marker on the girl's side
a,b=P((395,1120)),P((455,1160));cv2.line(o,tuple(map(int,a)),tuple(map(int,b)),(240,240,240),20,cv2.LINE_AA);cv2.line(o,tuple(map(int,a)),tuple(map(int,(a+(b-a)*.3))),(90,150,60),22,cv2.LINE_AA)
cv2.imwrite('rough.jpg',o.clip(0,255).astype('u1'),[1,94]);cv2.imwrite('z.jpg',cv2.resize(o.clip(0,255).astype('u1')[1200:2300,300:1450],(900,861)))
