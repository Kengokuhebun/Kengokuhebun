#!/bin/bash
V=$1; D=/tmp/claude-0/-home-user-Kengokuhebun/8aadc6e6-93f1-5925-a984-2582c804173b/scratchpad/vox
B=/home/user/Kengokuhebun/ads/video/vox-v1; M=$B/music/marimba_bed_synth.mp3; O=$B/renders; mkdir -p $O
TLF=${TL:-_tl.json}; PFX=${PFX:-glowling_vox_}; DUR=$(python3 -c "import json;print(json.load(open('$D/${V}$TLF'))['dur'])")
ffmpeg -v error -y -framerate 12 -i $D/fr_$V/f%04d.jpg -i $B/build/${V}_voice.wav -i $M -i $D/${V}_sfx.wav \
 -filter_complex "[0:v]rgbashift=rh=-4:bh=4,noise=alls=7:allf=t,fps=24,format=yuv420p[v];[1:a]loudnorm=I=-16:TP=-1.5:LRA=7,apad,asplit=2[vo][sc];[2:a]volume=0.9[m];[m][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[md];[3:a]volume=0.8[fx];[vo][md][fx]amix=inputs=3:duration=first:weights=1 0.55 1:normalize=0,alimiter=limit=0.95[a]" \
 -map "[v]" -map "[a]" -t $DUR -c:v libx264 -crf 26 -preset medium -c:a aac -b:a 160k -movflags +faststart $O/${PFX}${V}.mp4
ls -la $O/${PFX}${V}.mp4; ffprobe -v error -show_entries format=duration -of csv=p=0 $O/${PFX}${V}.mp4
