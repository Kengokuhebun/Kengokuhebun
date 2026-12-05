import numpy as np, wave
sr=44100; bpm=96; beat=60/bpm; bars=24; N=int(sr*beat*4*bars)+sr*3
rng=np.random.default_rng(7)
def hz(m): return 440*2**((m-69)/12)
def marimba(m,dur=1.1,vel=1.0):
    n=int(sr*dur); t=np.arange(n)/sr; f=hz(m)
    y=np.sin(2*np.pi*f*t)*np.exp(-t*5.0)
    y+=0.35*np.sin(2*np.pi*f*3.99*t)*np.exp(-t*16)     # rosewood bar partial ~4x, short
    y+=0.10*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*40)
    y[:int(sr*.004)]*=np.linspace(0,1,int(sr*.004))
    click=rng.standard_normal(n)*np.exp(-t*220)*0.05; 
    return (y+click)*vel
def pluck(m,dur=0.5,vel=1.0):   # pizzicato-ish: filtered saw with fast decay
    n=int(sr*dur); t=np.arange(n)/sr; f=hz(m)
    y=sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,9))*np.exp(-t*9)
    y=np.convolve(y,np.ones(24)/24,mode='same'); return y*vel*0.6
def pad(m,start,dur,buf,amp):
    n=int(sr*dur); t=np.arange(n)/sr; f=hz(m)
    y=(np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.5*t))*np.minimum(1,t/1.5)*np.minimum(1,(dur-t)/1.5)
    i=int(start*sr); buf[i:i+n]+=y[:len(buf)-i]*amp
L=np.zeros(N);R=np.zeros(N)
def put(buf,y,t0,pan=0.5):
    i=int(t0*sr); e=min(len(buf),i+len(y)); buf[i:e]+=y[:e-i]
# C major pentatonic, calm sparse figure, 4-bar phrase repeated with variation
prog=[(48,[60,64,67,72]),(45,[57,64,69,72]),(41,[60,65,69,72]),(43,[59,62,67,71])]   # C, Am, F, G(ish)
pat=[0,2,1,3,2,1,0,None, 3,2,None,1,2,None,0,None]   # 16 sixteenth-ish slots over a bar (8ths at 96bpm *2)
for b in range(bars):
    root,notes=prog[b%4]
    t0=b*beat*4
    pad(root,t0,beat*4+.6,L,0.05); pad(root,t0,beat*4+.6,R,0.05)
    for s,idx in enumerate(pat):
        if idx is None: continue
        if (b//4)%2==0 and s%2==1 and rng.random()<.5: continue    # thin out
        m=notes[idx]; ts=t0+s*beat/2+rng.uniform(-.004,.004); v=0.9-0.25*(s%4!=0)+rng.uniform(-.05,.05)
        y=marimba(m,vel=v); put(L,y,ts,.4); put(R,y*0.85,ts+0.006)
    if b%4 in(1,3):                       # soft plucks on offbeats for the pizzicato colour
        for k,m in enumerate([root+24,root+31]):
            y=pluck(m,vel=.45); tt=t0+beat*(1.5+2*k); put(L,y*.8,tt); put(R,y,tt+.004)
    put(L,marimba(root,1.6,.9)*.8,t0); put(R,marimba(root,1.6,.9)*.8,t0)   # bass bar on the one
# reverb: synthetic exponential-noise IR (~1.2s)
irn=int(sr*1.2); ir=rng.standard_normal(irn)*np.exp(-np.arange(irn)/sr*4.5); ir[0]=0
def verb(x):
    from numpy.fft import rfft,irfft
    n=len(x)+len(ir); return irfft(rfft(x,n)*rfft(ir,n),n)[:len(x)]
wetL=verb(L);wetR=verb(R)
L2=L+0.18*wetL; R2=R+0.18*wetR
# fade in/out, cut to exactly bars
n=int(sr*beat*4*bars); L2=L2[:n];R2=R2[:n]
fi=int(sr*.5);fo=int(sr*2.5)
env=np.ones(n);env[:fi]=np.linspace(0,1,fi);env[-fo:]=np.linspace(1,0,fo)
L2*=env;R2*=env
pk=max(abs(L2).max(),abs(R2).max()); g=10**(-12/20)/pk
st=np.stack([L2*g,R2*g],1)
w=wave.open("marimba_bed_synth.wav","wb");w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr)
w.writeframes((st*32767).astype(np.int16).tobytes());w.close()
print("seconds",n/sr)
