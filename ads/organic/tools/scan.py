#!/usr/bin/env python3
"""Free organic research tool. Public pages only, no login.
  scan.py search "words" ["more words"]   top YouTube Shorts by views
  scan.py profile handle [handle ...]     TikTok profile ranked against its own median
  scan.py channel handle [handle ...]     newest ~48 YouTube Shorts of a channel: median, hits, near misses
  scan.py frames YOUTUBE_ID [...]         4 public preview frames per Short, one sheet
  scan.py video TIKTOK_URL                12 frames, first 3 seconds, transcript, cut count
Needs yt-dlp, ffmpeg, Pillow. Environment: YTDLP (path), OUT (folder).
If a site refuses (429, sign-in, captcha): stop and use another source."""
import glob
import io
import json
import os
import re
import statistics
import subprocess
import sys
import urllib.parse
import urllib.request

YTDLP = os.environ.get("YTDLP", "yt-dlp")
OUT = os.path.abspath(os.environ.get("OUT", "scan-out"))


def listing(url, n):
    try:
        r = subprocess.run(
            [YTDLP, "--flat-playlist", "--playlist-end", str(n), "-J", url],
            capture_output=True, text=True, timeout=50)
        entries = json.loads(r.stdout).get("entries") or []
        return [e for e in entries if e and e.get("view_count")]
    except (subprocess.TimeoutExpired, ValueError, AttributeError) as e:
        print("  FAILED:", type(e).__name__)
        return []


def search(queries):
    for q in queries:
        url = ("https://www.youtube.com/results?search_query="
               + urllib.parse.quote(q + " #shorts") + "&sp=EgIYAQ%253D%253D")
        found = [x for x in listing(url, 30) if (x.get("duration") or 0) <= 90]
        print(f"## {q} ({len(found)} found)")
        for x in sorted(found, key=lambda x: -x["view_count"])[:8]:
            print(f"  {x['id']} | {x['view_count']:,} | {x.get('duration')}s | "
                  f"{(x.get('title') or '')[:90]} | {x.get('channel')}")


def profile(handles):
    for h in handles:
        h = h.lstrip("@")
        e = listing(f"https://www.tiktok.com/@{h}", 35)
        if not e:
            print(f"## @{h}: nothing returned")
            continue
        m = statistics.median(x["view_count"] for x in e)
        print(f"## @{h}: {len(e)} videos, median {m:,.0f}")
        for x in sorted(e, key=lambda x: -x["view_count"])[:8]:
            print(f"  {x['id']} | {x['view_count']:,} | {x['view_count'] / m:.1f}x | "
                  f"{x.get('duration')}s | saves {x.get('save_count')} "
                  f"shares {x.get('repost_count')} | {(x.get('title') or '')[:100]}")


def frames(ids):
    from PIL import Image
    sheet = Image.new("RGB", (800, 356 * len(ids)))
    for r, i in enumerate(ids):
        for c, n in enumerate(("frame0", "hq1", "hq2", "hq3")):
            try:
                with urllib.request.urlopen(f"https://i.ytimg.com/vi/{i}/{n}.jpg", timeout=10) as f:
                    m = Image.open(io.BytesIO(f.read())).convert("RGB")
            except OSError:
                continue
            w, h = m.size
            if w > h:
                k = h * 9 / 16
                m = m.crop((int(w / 2 - k / 2), 0, int(w / 2 + k / 2), h))
            sheet.paste(m.resize((198, 352)), (c * 200, r * 356))
    path = f"{OUT}/sheet_{ids[0]}.png"
    sheet.save(path)
    print("sheet:", path, "| rows in order:", " ".join(ids))


def video(urls):
    for url in urls:
        vid = re.search(r"video/(\d+)", url).group(1)
        base = f"{OUT}/{vid}"
        mp4 = base + ".mp4"
        subprocess.run([YTDLP, "-q", "--no-warnings", "--write-subs", "--sub-langs",
                        "eng.*,en.*", "-o", base + ".%(ext)s", url], timeout=55)
        if not os.path.exists(mp4):
            print(vid, "did not download")
            continue
        length = float(subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4]))
        for name, limit, vf in (
                ("all", [], f"fps=12/{length},scale=190:-2,tile=6x2"),
                ("open", ["-t", "3"], "fps=2,scale=190:-2,tile=6x1")):
            subprocess.run(["ffmpeg", "-v", "error", "-y", *limit, "-i", mp4,
                            "-vf", vf, "-frames:v", "1", f"{base}_{name}.png"])
        log = subprocess.run(["ffmpeg", "-i", mp4, "-vf", "select='gt(scene,0.3)',showinfo",
                              "-f", "null", "-"], capture_output=True, text=True).stderr
        print(f"## {vid}: {length:.0f}s, about {log.count('pts_time')} cuts")
        print(f"frames: {base}_all.png\nopening: {base}_open.png\ntranscript:")
        for sub in glob.glob(base + "*.vtt")[:1]:
            for line in open(sub, encoding="utf-8"):
                if line.strip() and "-->" not in line and "WEBVTT" not in line:
                    print(" ", line.strip())


UNIT = {"": 1, "thousand": 1e3, "million": 1e6, "billion": 1e9}
SHORT = re.compile(r'"entityId":"shorts-shelf-item-([\w-]{11})","accessibilityText":'
                   r'"((?:[^"\\]|\\.)*?), ([\d.,]+) ?(thousand|million|billion)? views')


def channel(handles):
    for h in handles:
        req = urllib.request.Request(
            f"https://www.youtube.com/@{h.lstrip('@')}/shorts",
            headers={"User-Agent": "Mozilla/5.0", "Accept-Language": "en-US"})
        try:
            with urllib.request.urlopen(req, timeout=20) as f:
                page = f.read().decode("utf-8", "ignore")
        except OSError as e:
            print(f"## {h}: {e}")
            continue
        found = [(float(m[3].replace(",", "")) * UNIT[m[4] or ""], m[1], json.loads(f'"{m[2]}"'))
                 for m in SHORT.finditer(page)]
        if not found:
            print(f"## {h}: nothing returned")
            continue
        views = [x[0] for x in found]
        print(f"## {h}: newest {len(found)}, median {statistics.median(views):,.0f}, "
              f"over 1M: {sum(v >= 1e6 for v in views)}, over 100K: {sum(v >= 1e5 for v in views)}")
        found.sort(reverse=True)
        near = [x for x in found[4:] if 3e5 <= x[0] <= 3e6][:6]
        for tag, group in (("TOP", found[:4]), ("NEAR", near), ("LOW", found[-3:])):
            for v, vid, title in group:
                print(f"  {tag} {vid} | {v:,.0f} | {title[:80]}")


COMMANDS = {"channel": channel, "search": search, "profile": profile, "frames": frames, "video": video}

if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[1] not in COMMANDS:
        sys.exit(__doc__)
    os.makedirs(OUT, exist_ok=True)
    COMMANDS[sys.argv[1]](sys.argv[2:])
