# The fest photos in the red of the artist cards: dark parts go to the night colour, middle tones to crimson, bright parts stay pale.
import sys, os
import numpy as np
from PIL import Image
src, dst, sheet = sys.argv[1:4]
files = ['lasers','hands-up','blue-stage','red-dress','akhil-stage','green-light','silver-suit','lift','singer-smile','classical','red-kurta']
P = {
 'a': ([0,.18,.42,.66,.84,1], ['#1c000b','#4b0119','#8f0b21','#d0262f','#f2806a','#ffe9e2']),
 'b': ([0,.22,.5,.78,.92,1], ['#1c000b','#51011f','#a40733','#dd3a33','#f7a58c','#fff0ea']),
}
def hexs(h): return [int(h[i:i+2],16) for i in (1,3,5)]
def grade(im, which, keep):
    a = np.asarray(im, dtype=np.float32)/255
    l = a @ np.array([.30,.55,.15], dtype=np.float32)
    lo, hi = np.percentile(l, 1), np.percentile(l, 99.3)
    l = np.clip((l-lo)/max(hi-lo,.05), 0, 1)
    m = np.median(l); g = np.clip(np.log(.40)/np.log(max(m,.02)), .55, 1.25)  # same overall brightness for every photo
    l = l**g
    s, c = P[which]; c = np.array([hexs(x) for x in c], dtype=np.float32)/255
    out = np.stack([np.interp(l, s, c[:,k]) for k in range(3)], -1)
    out = out*(1-keep) + a*keep
    return Image.fromarray((np.clip(out,0,1)*255+.5).astype('uint8'))
os.makedirs(dst, exist_ok=True)
rows = []
for f in files:
    im = Image.open(f'{src}/{f}.webp').convert('RGB')
    v = [grade(im,'a',0), grade(im,'b',0), grade(im,'b',.12)]
    v[int(sys.argv[4])].save(f'{dst}/{f}.webp', quality=86, method=6)
    rows.append([im]+v)
h=150; W=Image.new('RGB',(1880,h*len(rows)),'#40011e')
for y,r in enumerate(rows):
    x=0
    for i in r:
        t=i.resize((round(i.width*h/i.height),h)); W.paste(t,(x,y*h)); x+=470
W.save(sheet,quality=88)
