import cv2,numpy as np
A=cv2.imread('t0f.jpg');O=cv2.imread('t0.jpg');H,W=A.shape[:2]
def pm(ps):
    m=np.zeros((H,W),np.uint8)
    for p in ps: cv2.fillPoly(m,[np.array(p,np.int32)],255)
    return m
base=[(783,1928),(815,1920),(1268,2070),(1268,2106),(1242,2110),(783,1976)]
stand=[(988,1852),(1130,1892),(1130,2020),(1120,2022),(940,1975)]
feet=[(1125,1940),(1150,1945),(1150,1970),(1130,1985),(1335,1990),(1345,2005),(1345,2030),(1150,2030),(1120,2015)]
edge=np.zeros((H,W),np.uint8)
P=np.array([(818,1930),(918,1488),(930,1481),(1345,1540),(1353,1552),(1243,2072)],np.int32);cv2.polylines(edge,[P],False,255,15)
solid=pm([base,stand,feet])
# plate: remove the big board
pl=A.copy()
# couch / jeans behind the stand from the original picture where it is clear
b=pm([[(935,1840),(1160,1840),(1160,1897),(935,1897)]]);pl[b>0]=O[b>0]
pl[1897:1944,935:1160]=pl[1850:1897,935:1160]
d=cv2.dilate(cv2.bitwise_or(edge,0*edge),np.ones((3,3)));pl=cv2.inpaint(pl,d,6,cv2.INPAINT_TELEA)
# table: fill per row between clean ends
t=cv2.dilate(solid,np.ones((13,13)));rng=np.random.default_rng(1)
for y in range(1946,2125):
    xs=np.where(t[y]>0)[0]
    if len(xs)==0: continue
    x0,x1=max(xs.min()-6,735),min(xs.max()+6,1350)
    l=pl[y,x0-22:x0-2].mean(0);r=pl[y,x1+2:x1+14].mean(0);u=np.linspace(0,1,x1-x0)[:,None]
    pl[y,x0:x1]=np.clip(l*(1-u)+r*u+rng.normal(0,1.5,(x1-x0,1)),0,255)
k=t[1946:2125]>0;bl=cv2.GaussianBlur(pl,(0,0),2);s=pl[1946:2125];s[k]=bl[1946:2125][k]
# small board
S=.57;cx,cy=1040,2030;M=np.float32([[S,0,cx-S*1026],[0,S,cy-S*2010]])
al=np.maximum(solid,0).astype('f4')/255;al=cv2.GaussianBlur(al,(0,0),1.2)
e=np.zeros((H,W),np.uint8);cv2.polylines(e,[P],False,255,11,cv2.LINE_AA);al=np.maximum(al,e/255*.85)
sb=cv2.warpAffine(A,M,(W,H),flags=cv2.INTER_AREA);sa=cv2.warpAffine(al,M,(W,H),flags=cv2.INTER_AREA)[...,None]
panel=cv2.warpAffine(pm([P]).astype('f4')/255,M,(W,H))[...,None]
o=pl.astype('f4');o=o*(1-panel*.07)+235*panel*.07
sh=cv2.GaussianBlur(cv2.warpAffine(pm([base]).astype('f4')/255,M+np.float32([[0,0,0],[0,0,7]]),(W,H)),(0,0),7)[...,None];o*=1-sh*.25
o=o*(1-sa)+sb*sa
if __name__=='__main__':
    o=o.clip(0,255).astype('u1');cv2.imwrite('n0.jpg',o,[1,94]);cv2.imwrite('plate.png',pl)
    s=(slice(1380,2200),slice(640,1500));cv2.imwrite('z.jpg',np.hstack([A[s],pl[s],o[s]]))
