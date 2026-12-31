"""Join clips into one 1080x1920 video, with optional text on the first clip.
Usage: join_clips.py OUT "line 1|line 2" CLIP:START:END[:ZOOM[:CX:CY[:GAIN_DB]]] ...   (text "" = none)
ZOOM > 1 crops closer around CX,CY (0..1); a small change of size hides the jump at a cut."""
import subprocess,sys,os,tempfile
W,H=1080,1920
out,text=sys.argv[1:3];cl=[c.split(':') for c in sys.argv[3:]]
ins=[];fc=[];n=len(cl)
for i,c in enumerate(cl):
    f,a,b=c[0],float(c[1]),float(c[2]);z=float(c[3]) if len(c)>3 else 1;cx=float(c[4]) if len(c)>4 else .5;cy=float(c[5]) if len(c)>5 else .5;g=c[6] if len(c)>6 else '0'
    ins+=['-ss',str(a),'-t',f'{b-a:.3f}','-i',f];d=b-a
    fc.append(f'[{i}:v]crop=iw/{z}:ih/{z}:(iw-iw/{z})*{cx}:(ih-ih/{z})*{cy},scale={W}:{H}:flags=lanczos,fps=24,setsar=1,format=yuv420p[v{i}]')
    fo=.25 if i==n-1 else .04
    fc.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g}dB,afade=t=in:d=0.03,afade=t=out:st={d-fo:.3f}:d={fo}[a{i}]')
v0='v0'
if text:
    from PIL import Image,ImageDraw,ImageFont
    im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im);size=int(os.environ.get('SIZE','84'));y=int(os.environ.get('Y','230'));f=ImageFont.truetype(os.environ['FONT'],size)
    for i,l in enumerate(text.split('|')):
        assert d.textlength(l,font=f)<W-100,('too wide',l)
        d.text((W/2,y+i*size*1.18),l,font=f,fill='white',anchor='ma',stroke_width=max(4,size//13),stroke_fill='black')
    p=tempfile.mktemp('.png');im.save(p);ins+=['-i',p];fc.append(f'[v0][{n}:v]overlay=0:0,format=yuv420p[t0]');v0='t0'
fc.append(''.join(f'[{v0 if i==0 else "v%d"%i}][a{i}]' for i in range(n))+f'concat=n={n}:v=1:a=1[v][a];[a]loudnorm=I={os.environ.get("LUFS","-16")}:TP=-1.5:LRA=11,aresample=48000[ao]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[v]','-map','[ao]','-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',out],check=True)
