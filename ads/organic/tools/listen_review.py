import json,sys,subprocess,concurrent.futures as c
P="""You are a strict quality reviewer of short AI-made videos. Watch and LISTEN to this whole clip. Do not be polite; list real faults.
For EVERY spoken line give: start time, who speaks, exact words, accent you hear in that line (American / British / other / unsure) with the exact sound that tells you, confidence 0-100, and voice faults (robotic, wrong age, wrong emotion, lips not matching, cut off, echo).
Then: any odd sound, noise, volume jump or music, with times.
Then: visual faults with times: hands, objects passing through or behind other things wrongly, things appearing before they should, objects changing shape, eyes, faces.
Be brief. Plain text."""
B='https://raw.githubusercontent.com/Kengokuhebun/Kengokuhebun/claude/stoic-newton-nivn9w/ads/organic/clips/'
def go(a):
    n,u=a
    b={"stream":False,"messages":[{"role":"user","content":[{"type":"text","text":P},{"type":"image_url","image_url":{"url":u}}]}]}
    r=subprocess.run(['curl','-s','-m','110','https://api.kie.ai/gemini-3.1-pro/v1/chat/completions','-H','Content-Type: application/json','-d',json.dumps(b)],capture_output=True,text=True).stdout
    try:
        j=json.loads(r);return n,j['choices'][0]['message']['content']+'\n[credits %s]'%j.get('credits_consumed')
    except Exception:return n,r[:600]
if __name__=='__main__':
    J=[(x,B+x) for x in sys.argv[1:]]
    with c.ThreadPoolExecutor(4) as e:
        for n,t in e.map(go,J):print('=====',n,'\n'+t)
