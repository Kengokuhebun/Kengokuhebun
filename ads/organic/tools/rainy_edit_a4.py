"""Cut the 5 Rainy Sunday clips into 3 videos with text. Usage: rainy_edit.py CLIPDIR OUTDIR
CLIPDIR holds start.mp4 2pm.mp4 4pm.mp4 6pm.mp4 8pm.mp4"""
import subprocess,sys,os
from PIL import Image,ImageDraw,ImageFont
src,out=sys.argv[1:3];os.makedirs(out,exist_ok=True)
W,H=1080,1920
FONT=os.environ.get('FONT')
# clip, start in clip, length on screen
CUTS=[('start',0.0,3.0),('2pm',1.3,2.1),('4pm',1.3,2.3),('6pm',0.9,2.4),('8pm',0.6,3.4)]
GAIN={'start':-4,'2pm':6,'4pm':-4,'6pm':-1,'8pm':-4}  # dB; one steady rain bed (from the 4pm clip) runs under everything
HOOKS={'A':['Rainy Sunday.','Every toy is already','on the floor.'],'B':['Rainy Sunday.',"The iPad's dead."],'C':["Watch who",'takes over.']}
HOOKS={k:v for k,v in HOOKS.items() if k in os.environ.get('ONLY','ABC')};VER=os.environ.get('VER','v2')
def png(lines,size,y,path):
    im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im);f=ImageFont.truetype(FONT,size)
    for i,l in enumerate(lines):
        d.text((W/2,y+i*size*1.18),l,font=f,fill='white',anchor='ma',stroke_width=max(4,size//13),stroke_fill='black')
    im.save(path)
L=3.0
subprocess.run(['ffmpeg','-v','error','-y']+['-ss','0.85','-t',str(L),'-i',f'{src}/4pm.mp4']*6+['-filter_complex','[0:a][1:a]acrossfade=d=0.5[x1];'+''.join(f'[x{i}][{i+1}:a]acrossfade=d=0.5[x{i+1}];' for i in range(1,5))+'[x5]anull[o]','-map','[o]','-ar','48000',f'{out}/_bed.wav'],check=True)
for k,lines in HOOKS.items():
    ins=[];fc=[]
    for i,(n,ss,t) in enumerate(CUTS):
        ins+=['-ss',str(ss),'-t',str(t),'-i',f'{src}/{n}.mp4']
    for i,(n,ss,t) in enumerate(CUTS):
        p=f'{out}/_{k}{i}.png';png(lines if i==0 else [n],84 if i==0 else 130,230 if i==0 else 250,p);ins+=['-i',p]
        fc.append(f'[{i}:v]scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},fps=30,setsar=1[v{i}];[v{i}][{i+5}:v]overlay=0:0[o{i}]')
        fc.append(f'[{i}:a]aresample=48000,volume={GAIN.get(n,0)}dB,afade=t=in:d=0.04,afade=t=out:st={t-.04:.2f}:d=0.04[a{i}]')
    ins+=['-i',f'{out}/_bed.wav']
    fc.append(''.join(f'[o{i}][a{i}]' for i in range(5))+'concat=n=5:v=1:a=1[v][a0];[10:a]atrim=0:13.2,volume=-1dB,aresample=48000[bed];[a0][bed]amix=inputs=2:normalize=0[a];[a]loudnorm=I=-18:TP=-2,aresample=48000[ao]')
    subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[v]','-map','[ao]','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',f'{out}/3-hook{k}-{VER}.mp4'],check=True)
    for i in range(5): os.remove(f'{out}/_{k}{i}.png')

os.remove(f'{out}/_bed.wav')
