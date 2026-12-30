# join.sh OPENING BODY CUT ZOOM X Y OUT : opening, then the drawing part slightly closer, cut at 9.15 s, levels evened
# ZOOM hides the small jump of the stamp at the cut, like a normal second camera size
o=$1;b=$2;c=$3;z=$4;x=$5;y=$6;out=$7;E=9.15
ffmpeg -v error -y -i $o -i $b -filter_complex "
[0:v]trim=0:$c,setpts=PTS-STARTPTS,fps=24,setsar=1[v0];
[1:v]trim=0:$E,setpts=PTS-STARTPTS,crop=trunc(720/$z/2)*2:trunc(1280/$z/2)*2:$x:$y,scale=720:1280:flags=lanczos,setsar=1,fps=24[v1];
[0:a]atrim=0:$c,asetpts=PTS-STARTPTS,afade=t=out:st=$(python3 -c "print($c-.03)"):d=0.03[a0];
[1:a]atrim=0:$E,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=8.95:d=0.2[a1];
[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a];[a]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[a2]" -map "[v]" -map "[a2]" -c:v libx264 -crf 17 -preset fast -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart $out
