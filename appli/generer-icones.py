# Génère les icônes de l appli (appli/*.png) à partir de Ti Kamé (pose « lecture », fichiers du projet images/personnages/).
# Lancer : python3 appli/generer-icones.py depuis un dossier où se trouvent les PNG produits.
from PIL import Image, ImageDraw, ImageFilter
import math, random
src=Image.open('/mnt/project-files/images/personnages/ti-kame-lecture.png').convert('RGBA')
def bg(n):
    im=Image.new('RGBA',(n,n))
    d=ImageDraw.Draw(im)
    for y in range(n):  # dégradé nuit bleu -> violet
        t=y/n; c=(int(27+(58-27)*t),int(31+(36-31)*t),int(74+(110-74)*t),255)
        d.line([(0,y),(n,y)],fill=c)
    random.seed(4)
    for _ in range(int(n/9)):
        x,y=random.random()*n,random.random()*n*0.55; r=max(1,n/400*random.choice([1,1,1.6]))
        d.ellipse([x-r,y-r,x+r,y+r],fill=(255,240,200,int(140+random.random()*100)))
    return im
def star(d,cx,cy,r,col):
    pts=[]
    for i in range(8):
        a=math.pi/4*i-math.pi/2; rr=r if i%2==0 else r*0.32
        pts.append((cx+rr*math.cos(a),cy+rr*math.sin(a)))
    d.polygon(pts,fill=col)
def icone(n, safe, rond=False):
    im=bg(n)
    crop=src.crop((250,250,1550,1550))  # tête + col
    s=int(n*safe); crop=crop.resize((s,s),Image.LANCZOS)
    off=((n-s)//2, n-s+int(n*0.06*safe))
    im.alpha_composite(crop,(off[0],min(off[1],n-s+int(n*0.08))))
    d=ImageDraw.Draw(im)
    star(d,n*0.16 if not rond else n*0.24,n*0.2 if not rond else n*0.26,n*0.05,(244,196,90,255))
    # liseré doré bas
    return im
for n,safe,name in [(512,0.88,'icone-512.png'),(192,0.88,'icone-192.png'),(180,0.88,'apple-touch-icon.png'),(512,0.88,'icone-maskable-512.png'),(32,1.0,'favicon-32.png')]:
    im=icone(n,safe,rond=safe<0.8)
    if name.startswith('apple') or 'maskable' in name: im=im.convert('RGB')
    im.save(name, optimize=True)
