import cv2,numpy as np
F=cv2.imread('c.jpg');oy,ox=1359,499
H,W=780,960
C=F[oy-40:oy-40+H,ox:ox+W].copy();dy=40
P=lambda l:np.array([(x,y+dy) for x,y in l],np.float32)
def mask(polys,lines=(),t=16):
    m=np.zeros((H,W),np.uint8)
    for p in polys:cv2.fillPoly(m,[P(p).astype(np.int32)],255,cv2.LINE_AA)
    for l in lines:cv2.polylines(m,[P(l).astype(np.int32)],False,255,t,cv2.LINE_AA)
    return m
TL,TR,BR,BL=np.array((358,122.)),np.array((681,167.)),np.array((602,562.)),np.array((286,460.))
base=[(264,460),(290,454),(606,556),(608,570),(590,594),(266,494)]
wedge=[(405,404),(502,427),(504,522),(492,530),(374,488)]
foot=[(500,500),(660,503),(660,530),(522,538),(500,528)]
foot2=[(500,458),(522,464),(520,488),(500,494)]
edge=[tuple(BL),tuple(TL),tuple(TR),tuple(BR)]
hand=mask([[(150,130),(262,158),(300,164),(362,174),(374,184),(366,198),(310,200),(312,226),(272,262),(230,282),(150,280)]])
rem=mask([wedge,foot,foot2],[[tuple(TR+(-4,-4)),tuple(TR+(2,4)),tuple(BR)]],17)
sh=mask([[(500,528),(662,526),(664,542),(608,548),(520,540)],[(588,560),(612,560),(614,604),(584,608)]])
rem=cv2.dilate(cv2.max(rem,sh),np.ones((7,7)));rem[cv2.dilate(hand,np.ones((5,5)))>0]=0
fm=mask([],[[tuple(TR+(-12,90)),tuple(BR)]],17);CF=cv2.inpaint(C,fm,5,cv2.INPAINT_TELEA)
bg=cv2.inpaint(C,rem,5,cv2.INPAINT_TELEA).astype('f4')
yy,xx=np.mgrid[0:H,0:W].astype('f4')
# desk under the old block and foot: smooth fill fitted to the clean desk around it
dk=mask([[(330,330),(470,330),(640,430),(700,470),(700,640),(560,640),(300,540)]])>0
bad=cv2.dilate(mask([base,wedge,foot,foot2],[edge],22),np.ones((25,25)))>0
g=dk&~bad;A=np.stack([xx[g],yy[g],np.ones(g.sum())],1)
fill=np.stack([(np.stack([xx,yy,np.ones_like(xx)],-1)@np.linalg.lstsq(A,C[g][:,i].astype('f4'),rcond=None)[0]) for i in range(3)],-1)+np.random.default_rng(1).normal(0,1.2,(H,W,1))
fm2=cv2.dilate(mask([wedge,foot,foot2]),np.ones((21,21)));w=bl0=cv2.GaussianBlur(fm2,(0,0),4).astype('f4')[...,None]/255
bg=bg*(1-w)+fill*w
# old right edge over the jeans: soften the hard join
j=cv2.GaussianBlur(mask([[(622,235),(690,235),(668,400),(612,400)]]),(0,0),7).astype('f4')[...,None]/255
bg=bg*(1-j)+cv2.GaussianBlur(bg,(0,0),sigmaX=13,sigmaY=3)*j
S,V=1.4,1.
u=lambda p:p
nTL=BL+(TL-BL)*V; nTR=nTL+(TR-TL)*S; nBL=BL; nBR=BL+(BR-BL)*S
M=cv2.getPerspectiveTransform(P([TL,TR,BR,BL]),P([nTL,nTR,nBR,nBL]))
wp=lambda a,M:cv2.warpPerspective(a,M,(W,H),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
bl=lambda m,s=1.:cv2.GaussianBlur(m,(0,0),s).astype('f4')[...,None]/255
o=bg
pan=np.zeros((H,W),np.uint8);cv2.fillPoly(pan,[P([nTL,nTR,nBR,nBL]).astype(np.int32)],255,cv2.LINE_AA)
o=o*(1-.05*bl(pan))+235*.05*bl(pan)
# soft contact shadow under the longer base
s=np.zeros((H,W),np.uint8);d=(BR-BL)*S
cv2.fillPoly(s,[P([(268,488),(268+d[0],488+d[1]),(280+d[0],506+d[1]),(270,506)]).astype(np.int32)],255);o=o*(1-.22*bl(s,7))
t=(BR-BL)*(S-1)*.5;T=np.float32([[1,0,t[0]],[0,1,t[1]],[0,0,1]])
s2=cv2.warpPerspective(mask([[(505,524),(662,522),(664,542),(520,548)]]),T,(W,H));o=o*(1-.2*bl(s2,6))
a=bl(cv2.warpPerspective(mask([wedge,foot,foot2]),T,(W,H)));o=o*(1-a)+wp(CF,T).astype('f4')*a
a=bl(cv2.warpPerspective(mask([base],[edge[:3]],9),M,(W,H)));o=o*(1-a)+wp(C,M).astype('f4')*a
r=[tuple(nTR+(-1,14)),tuple(nBR)]
for col,t_,dx,op in (((196,190,188),10,0,.8),((244,241,240),4,2,.9)):
    a=bl(mask([],[[(x+dx,y) for x,y in r]],t_),.9)*op;o=o*(1-a)+np.array(col,'f4')*a
h=bl(hand,1.);o=o*(1-h)+C*h
F[oy-40:oy-40+H,ox:ox+W]=o.clip(0,255).astype('u1')
cv2.imwrite('fixed.jpg',F,[1,95])
q=[nTL,nTR,nBR,nBL];n=np.linalg.norm;w=(n(q[0]-q[1])+n(q[2]-q[3]))/2;hh=(n(q[1]-q[2])+n(q[0]-q[3]))/2
print('w/h',round(w/hh,2),'px',round(w),round(hh))
cv2.imwrite('z1.jpg',F[oy-40:oy-40+H,ox-60:ox+W]);cv2.imwrite('z2.jpg',cv2.resize(F,(600,1075),interpolation=cv2.INTER_AREA))
