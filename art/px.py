from PIL import Image, ImageDraw
import numpy as np, random, math
R=random.Random(7)
def H(h,a=255): h=h.lstrip('#'); return (int(h[:2],16),int(h[2:4],16),int(h[4:],16),a)
OUT=H('3a2233')
def new(w,h,c=(0,0,0,0)): im=Image.new('RGBA',(w,h),c); return im,ImageDraw.Draw(im)
def outline(im,c=OUT):
    w,h=im.size; o=Image.new('RGBA',(w+2,h+2)); a=np.zeros((h+2,w+2),bool); s=np.array(im)[:,:,3]>0
    for dx,dy in((0,1),(2,1),(1,0),(1,2)): a[dy:dy+h,dx:dx+w]|=s
    arr=np.zeros((h+2,w+2,4),np.uint8); arr[a]=c; o=Image.fromarray(arr); o.alpha_composite(im,(1,1)); return o
def shadow(dst,x,y,w,h=5):
    s=Image.new('RGBA',dst.size); ImageDraw.Draw(s).ellipse([x,y,x+w,y+h],fill=(30,45,50,70)); dst.alpha_composite(s)
G=[H('4f9a4a'),H('5fae50'),H('74bf58'),H('93d064'),H('3d8248')]
def grass(w,h,seed=1,dens=1.0):
    r=random.Random(seed); im,d=new(w,h,G[1])
    for _ in range(int(w*h/420*dens)):
        x,y=r.randrange(w),r.randrange(h); ww,hh=r.randint(10,26),r.randint(4,9)
        for k in range(3):
            xx=x+r.randint(-6,6); yy=y+r.randint(-3,3)
            for ox in(-w,0,w):
                d.ellipse([xx+ox,yy,xx+ox+ww,yy+hh],fill=G[2] if (x+y)%2 else H('66b554'))
    for _ in range(int(w*h/75*dens)):
        x,y=r.randrange(1,w-4),r.randrange(1,h-3); c=r.choice([G[0],G[0],G[3]])
        for dx,dy in((0,0),(1,1),(2,0)): im.putpixel((x+dx,y+dy),c)
    for _ in range(int(w*h/1500*dens)):
        x,y=r.randrange(2,w-3),r.randrange(2,h-3); c=r.choice([H('fff3c9'),H('f58fb0'),H('ffd95a')])
        for dx,dy in((1,0),(0,1),(2,1),(1,2)): im.putpixel((x+dx,y+dy),c)
        im.putpixel((x+1,y+1),H('e0913a'))
    return im
D=[H('c98d57'),H('dba66b'),H('b17645'),H('8f5a39')]
def blob_path(dst,pts,rad,seed=3):
    r=random.Random(seed); w,h=dst.size; m=Image.new('L',(w,h)); d=ImageDraw.Draw(m)
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        n=int(max(abs(x1-x0),abs(y1-y0))/2)+1
        for i in range(n+1):
            t=i/n; x=x0+(x1-x0)*t+r.randint(-1,1); y=y0+(y1-y0)*t+r.randint(-1,1); q=rad+r.randint(-1,1)
            d.ellipse([x-q,y-q*.75,x+q,y+q*.75],fill=255)
    m=np.array(m)>0; a=np.array(dst)
    up=np.zeros_like(m); up[1:]=m[:-1]; dn=np.zeros_like(m); dn[:-1]=m[1:]
    a[m]=D[1]; a[m&~up]=D[2]; a[(~m)&up]=G[4]; 
    ys,xs=np.where(m)
    for _ in range(len(ys)//14):
        i=r.randrange(len(ys)); 
        if xs[i]+1<w: a[ys[i],xs[i]:xs[i]+2]=r.choice([D[0],H('e8bb80'),D[0]])
    dst.paste(Image.fromarray(a))
def foliage(w,h,cols,n=26,seed=1):
    r=random.Random(seed); im,d=new(w,h); cx,cy=w/2,h/2
    B=[]
    for i in range(n):
        a=r.random()*6.28; q=math.sqrt(r.random())
        B.append((cx+math.cos(a)*q*(w/2-6),cy+math.sin(a)*q*(h/2-5),r.randint(5,7)))
    B.sort(key=lambda b:b[1]-b[0]*.2)
    for x,y,s in B: d.ellipse([x-s,y-s*.8+1,x+s,y+s*.8+1],fill=cols[0])
    for x,y,s in B[::-1]:
        t=(y-x*.25)/h
        d.ellipse([x-s+1,y-s*.8,x+s-2,y+s*.5],fill=cols[1])
    for x,y,s in B[::-1]:
        if y<h*.68: d.ellipse([x-s+2,y-s*.8,x+s-4,y],fill=cols[2])
    a=np.array(im)
    for _ in range(w*h//14):
        x,y=r.randrange(1,w-2),r.randrange(1,h-2)
        if a[y,x,3] and a[y,x+1,3]:
            c=cols[0] if y>h*.6 else (cols[3] if y<h*.45 and x<w*.7 else cols[1])
            a[y,x]=c; a[y,x+1]=c
            if a[y-1,x+1,3] : a[y-1,x+1]=c
    return Image.fromarray(a)
TR=[H('23594a'),H('33794c'),H('4c9a4d'),H('86c456')]
def tree(seed=1,fruit=None,w=40,h=34):
    im,d=new(w+4,h+18); cx=w//2+2
    d.rectangle([cx-3,h-6,cx+3,h+13],fill=H('7a4a35')); d.rectangle([cx-3,h-6,cx-2,h+13],fill=H('a56a43')); d.rectangle([cx+2,h-4,cx+3,h+13],fill=H('55313a'))
    d.rectangle([cx-5,h+12,cx+5,h+14],fill=H('7a4a35'))
    im.alpha_composite(foliage(w,h,TR,seed=seed),(2,1))
    if fruit:
        r=random.Random(seed)
        for _ in range(9):
            x,y=cx+r.randint(-w//3,w//3),h//2+r.randint(-h//4,h//3); d.rectangle([x,y,x+2,y+3],fill=H(fruit)); im.putpixel((x,y),H('fff0b0'))
    return outline(im,H('1d3b3b'))
def palm(hh=62,seed=2,lean=8):
    im,d=new(62,hh+22); bx,by=26,hh+19; tx,ty=26+lean,20
    for i in range(by-ty):
        t=i/(by-ty); x=round(bx+(tx-bx)*t**1.6); y=by-i; w=3 if t<.15 else 2
        d.line([x-w,y,x+w,y],fill=H('a9774d')); d.point([x-w,y],fill=H('d3a067')); d.line([x+w-1,y,x+w,y],fill=H('74483a'))
        if i%5==0: d.line([x-w,y,x+w,y],fill=H('74483a'))
    def frond(ang,L,drop,cd,cm,cl):
        for i in range(L):
            t=i/L; x=tx+math.cos(ang)*i; y=ty-math.sin(ang)*i+drop*t*t
            w=int(5*math.sin(math.pi*min(1,t*.9+.1)))+1
            for k in range(w):
                sx=round(x-(1 if math.cos(ang)>0 else -1)*k*.4); 
                for sy,c in((round(y)+k,cd if k>1 else cm),(round(y)-k//2,cm)):
                    if 0<=sx<im.width and 0<=sy<im.height: d.point([sx,sy],fill=c)
            d.point([round(x),round(y)],fill=cl)
    for a,L,dr in((3.6,20,16),(-.45,20,16),(2.9,26,20),(.25,26,20),(2.3,23,20),(.85,23,20),(1.57,15,5)):
        frond(a,L,dr,H('23594a'),H('3b8a4c'),H('a0d25c'))
    for x,y in((tx-4,ty+3),(tx+2,ty+4),(tx-1,ty+6)): d.ellipse([x,y,x+4,y+4],fill=H('b98a3e')); d.point([x+1,y+1],fill=H('f0cf77'))
    return outline(im,H('1d3b3b'))
def banana(seed=1):
    im,d=new(40,40)
    d.rectangle([18,18,22,38],fill=H('8fae58')); d.rectangle([18,18,19,38],fill=H('c1d67c')); d.rectangle([22,18,22,38],fill=H('5d8147'))
    for ang,L in((2.7,17),(.4,17),(2.1,18),(1.05,18),(1.57,15)):
        for i in range(L):
            t=i/L; x=20+math.cos(ang)*i; y=20-math.sin(ang)*i+12*t*t; w=int(4.4*math.sin(math.pi*(t*.85+.12)))+1
            d.line([x,y-w,x,y+w],fill=H('3b8a4c')); d.line([x,y-w,x,y-1],fill=H('6bb551')); d.point([x,y],fill=H('c4e07a'))
            if i%4==3: d.point([x,y+w],fill=H('23594a'))
    return outline(im,H('1d3b3b'))
def tiles(d,poly_rows,x_at,base,cols):
    pass
def joglo(lit=False):
    W,HH=92,74; im,d=new(W,HH)
    # dinding
    wall=[H('c98a55'),H('dfa86a'),H('9c6340')]
    d.rectangle([12,46,80,68],fill=wall[0])
    for x in range(12,81,4): d.line([x,46,x,68],fill=wall[2])
    for x in range(13,81,4): d.line([x,46,x,68],fill=wall[1])
    d.rectangle([12,46,80,49],fill=H('6d3f38'))
    # pintu jendela
    gl=H('ffd76a') if lit else H('7fc6d6'); gl2=H('fff3b8') if lit else H('c9eef0')
    d.rectangle([39,50,53,68],fill=H('6d3f38')); d.rectangle([41,52,45,68],fill=H('3f8f86')); d.rectangle([47,52,51,68],fill=H('3f8f86'))
    d.rectangle([41,52,45,53],fill=H('7cc4ae')); d.rectangle([47,52,51,53],fill=H('7cc4ae')); d.point([45,60],fill=H('ffd95a')); d.point([47,60],fill=H('ffd95a'))
    for x in(20,62):
        d.rectangle([x-1,51,x+11,62],fill=H('6d3f38')); d.rectangle([x+1,53,x+9,60],fill=gl); d.rectangle([x+1,53,x+4,55],fill=gl2); d.line([x+5,53,x+5,60],fill=H('6d3f38')); d.rectangle([x-2,63,x+12,64],fill=H('dfa86a'))
        for k in range(x-1,x+12,3): d.point([k,62],fill=H('f58fb0')); d.point([k+1,62],fill=H('5fae50'))
    # teras
    d.rectangle([6,68,86,72],fill=H('cbb79a')); d.rectangle([6,68,86,69],fill=H('eadcbc')); 
    for x in range(10,86,9): d.line([x,70,x,72],fill=H('9a836f'))
    for x in(9,28,60,79): d.rectangle([x,44,x+3,68],fill=H('8f5a39')); d.line([x,44,x,68],fill=H('c98d57')); d.rectangle([x-1,66,x+4,68],fill=H('9a836f'))
    # atap bawah lalu atas
    rc=[H('d9643f'),H('ee8750'),H('b04a3c'),H('8b3539')]
    def roof(y0,y1,xl0,xr0,xl1,xr1):
        for y in range(y0,y1+1):
            t=(y-y0)/(y1-y0); t2=t**1.25; l=round(xl0+(xl1-xl0)*t2); r=round(xr0+(xr1-xr0)*t2); k=(y-y0)%4
            d.line([l,y,r,y],fill=rc[0])
            for x in range(l,r+1):
                q=(x+((y-y0)//4)*3)%6
                c=rc[2] if k==3 else rc[1] if (k==0 and q<4) else rc[2] if q==5 else rc[0]
                if x>r-(r-l)*.14 and c!=rc[2]: c=rc[2] if c==rc[0] else rc[0]
                d.point([x,y],fill=c)
        d.line([xl1,y1,xr1,y1],fill=rc[3])
    roof(26,46,24,68,1,91); roof(5,27,34,58,21,71)
    d.rectangle([32,3,60,5],fill=rc[3]); d.line([32,3,60,3],fill=rc[1])
    for x in(31,59): d.polygon([(x,4),(x+1,0),(x+2,4)],fill=H('ffd95a'))
    d.line([21,27,71,27],fill=rc[3])
    return outline(im)
def lumbung(lit=False):
    W,HH=62,78; im,d=new(W,HH)
    for x in(12,28,46): d.rectangle([x,58,x+4,75],fill=H('7a4a35')); d.line([x,58,x,75],fill=H('b57a4b')); d.rectangle([x-1,73,x+5,76],fill=H('9a836f'))
    d.rectangle([17,62,45,72],fill=H('4a2c38')); d.ellipse([18,64,28,75],fill=H('d9a94f')); d.ellipse([27,66,38,76],fill=H('c08d3f')); d.point([[21,66],[31,68]][0],fill=H('fff0b0'))
    d.rectangle([7,54,55,59],fill=H('8f5a39')); d.line([7,54,55,54],fill=H('dfa86a'))
    for y in range(28,55):
        i=max(0,(y-28)//9); d.line([12-i,y,50+i,y],fill=H('c98a55') if y%4 else H('8f5a39'))
        d.line([12-i,y,14-i,y],fill=H('dfa86a'))
    d.rectangle([23,36,39,53],fill=H('6d3f38')); d.rectangle([25,38,37,53],fill=H('ffd76a') if lit else H('3f8f86')); d.line([31,38,31,53],fill=H('6d3f38')); d.rectangle([25,44,37,45],fill=H('2c6b6b') if not lit else H('6d3f38'))
    s=[H('d9b25a'),H('f0d27c'),H('b0813f'),H('83583a')]; r=random.Random(4)
    for y in range(3,37):
        t=(y-3)/33; hw=8+22*math.sin(t*1.5)**.8 if t else 8; l,rr=round(31-hw),round(31+hw)
        for x in range(l,rr+1):
            c=s[0]; q=r.random()
            if q<.22:c=s[1]
            elif q<.42:c=s[2]
            if y%8==2: c=s[3] if q<.75 else s[2]
            if x>rr-5: c=s[2] if q<.8 else s[3]
            d.point([x,y],fill=c)
    d.line([1,36,61,36],fill=s[3]); d.rectangle([20,1,42,3],fill=s[3]); d.line([20,1,42,1],fill=s[1])
    for i in range(5): d.point([18-i//2,3-i//2 if i<3 else 1],fill=s[3])
    d.polygon([(28,59),(34,59),(36,76),(26,76)],fill=H('a56a43')); 
    for y in range(61,76,3): d.line([27,y,35,y],fill=H('5d3638'))
    return outline(im)
def fence(n):
    im,d=new(n*16+3,13)
    for y in(4,8): d.rectangle([0,y,n*16+2,y+1],fill=H('c98d57')); d.line([0,y+1,n*16+2,y+1],fill=H('8f5a39'))
    for i in range(n+1): x=i*16; d.rectangle([x,1,x+2,12],fill=H('dba66b')); d.line([x+2,1,x+2,12],fill=H('8f5a39')); d.line([x,0,x+2,0],fill=H('f3cd92'))
    return outline(im)
def soil():
    im,d=new(32,32,H('85523a')); r=random.Random(5)
    for by in(0,8,16,24):
        for x in range(32):
            w=round(math.sin((x+by*2)/32*6.283*2)*.9)
            for k,c in((1,'9c6343'),(2,'a86d49'),(3,'9c6343'),(6,'6e4236'),(7,'643a33')): im.putpixel((x,(by+k+w)%32),H(c))
    for _ in range(46):
        x,y=r.randrange(31),r.randrange(32); c=r.choice(['b57c55','6e4236','5b3431','93583c']); im.putpixel((x,y),H(c)); im.putpixel((x+1,y),H(c))
    return im
g0,g1,g2=H('2f7547'),H('4fa04c'),H('9bd05e')
def leaf(d,x,y,s=1,L=4):
    for i in range(L):
        d.line([x+s*i,y-i//2-(1 if 0<i<L-1 else 0),x+s*i,y-i//2+(1 if 0<i<L-1 else 0)],fill=g1); d.point([x+s*i,y-i//2],fill=g2)
def crop(k):
    im,d=new(18,28); cx=9
    if k=='benih':
        d.ellipse([3,21,14,26],fill=H('a56b45')); d.line([5,22,11,22],fill=H('c98d57')); d.point([(7,23),(10,24)],fill=H('fff0b0')); 
        d.line([8,19,8,22],fill=g1); d.point([(7,18),(9,18)],fill=g2); return outline(im)
    if k=='cabai':
        d.line([cx,10,cx,26],fill=g0)
        for y,L in((22,6),(17,7),(12,6),(8,4)): leaf(d,cx+1,y,1,L); leaf(d,cx-1,y,-1,L)
        for x,y in((4,19),(12,20),(6,13),(13,14),(9,16)): d.rectangle([x,y,x+1,y+5],fill=H('e23b3b')); d.point([x,y+1],fill=H('ff9a7a')); d.point([x+1,y+6],fill=H('a8263b')); d.point([x,y-1],fill=g0)
    if k=='jagung':
        d.rectangle([cx-1,4,cx,26],fill=g1); d.line([cx,4,cx,26],fill=g0)
        for y,L in((23,7),(17,8),(11,7)): leaf(d,cx+1,y,1,L); leaf(d,cx-2,y+1,-1,L)
        for x,y in((11,12),(4,15)): d.rectangle([x,y,x+3,y+7],fill=H('ffcf45')); d.line([x,y,x,y+7],fill=H('ffe98f')); d.line([x+3,y+1,x+3,y+7],fill=H('d9912e')); d.rectangle([x-1,y+5,x+4,y+8],fill=g1); d.line([x+1,y-2,x+2,y-1],fill=H('b5573f'))
        for x in(6,8,10,12): d.line([cx,5,x,1],fill=H('e8c46a'))
    if k=='kopi':
        d.line([cx,8,cx,26],fill=H('7a4a35'))
        im.alpha_composite(foliage(18,20,[g0,H('3b8a4c'),g1,g2],n=16,seed=8),(0,3))
        for x,y in((4,10),(7,15),(12,9),(13,16),(9,11),(4,17)): d.rectangle([x,y,x+1,y+1],fill=H('e23b3b')); d.point([x,y],fill=H('ffb09a'))
        d.line([cx,22,cx,26],fill=H('7a4a35'))
    if k=='padi':
        for x,t in((4,-3),(7,-1),(9,0),(11,1),(14,3)):
            d.line([9+(x-9)//3,26,x+t//2,8],fill=g1); d.line([x+t//2,8,x+t,11],fill=H('e0b545')); d.line([x+t//2+1,7,x+t+1,12],fill=H('ffdf7d')); 
        leaf(d,10,20,1,7); leaf(d,8,20,-1,7)
    if k=='labu':
        for x0,x1,c in((2,15,'d9702a'),(4,13,'f08c33'),(6,11,'ffab4a')): d.ellipse([x0,15,x1,26],fill=H(c))
        d.line([8,16,8,25],fill=H('d9702a')); d.line([5,17,5,24],fill=H('d9702a')); d.line([12,17,12,24],fill=H('b5552a')); d.rectangle([8,12,9,16],fill=g0)
        leaf(d,10,14,1,6); leaf(d,7,13,-1,6); d.line([10,11,12,9],fill=g1); d.point([(13,9),(13,10)],fill=g2)
    if k=='tunas':
        d.line([cx,14,cx,26],fill=g0)
        for y,L in((23,5),(18,5),(14,3)): leaf(d,cx+1,y,1,L); leaf(d,cx-1,y,-1,L)
    return outline(im)
def chicken(peck=False,c='fff6e2'):
    im,d=new(17,15); b=H(c); s=H('e3c7a4') if c=='fff6e2' else H('8f4a35')
    d.ellipse([3,5,12,12],fill=b); d.polygon([(2,2),(6,7),(3,9)],fill=b); d.ellipse([5,7,10,11],fill=s); d.line([5,8,9,8],fill=b)
    if peck: d.rectangle([11,8,14,11],fill=b); d.rectangle([12,7,14,7],fill=H('e23b3b')); d.point([13,9],fill=OUT); d.rectangle([14,12,15,12],fill=H('f2a33a'))
    else: d.rectangle([10,2,13,7],fill=b); d.rectangle([10,1,12,1],fill=H('e23b3b')); d.point([12,3],fill=OUT); d.line([14,4,15,4],fill=H('f2a33a')); d.point([13,6],fill=H('e23b3b'))
    d.line([6,13,6,14],fill=H('f2a33a')); d.line([9,13,9,14],fill=H('f2a33a')); return outline(im)
def buffalo():
    im,d=new(38,24); c,l,s=H('6f6a7d'),H('928da0'),H('4d4860')
    d.ellipse([4,4,29,18],fill=c); d.ellipse([7,4,25,10],fill=l); d.rectangle([7,14,10,22],fill=s); d.rectangle([12,15,15,22],fill=c); d.rectangle([20,15,23,22],fill=s); d.rectangle([25,14,28,22],fill=c)
    for x in(7,12,20,25): d.rectangle([x,21,x+3,22],fill=H('2f2740'))
    d.rectangle([26,6,34,15],fill=c); d.rectangle([28,6,33,8],fill=l); d.rectangle([32,12,36,15],fill=H('b9a9ae')); d.point([35,13],fill=OUT); d.point([31,10],fill=OUT); d.point([31,9],fill=H('ffffff'))
    for i in range(7): d.point([28-i,5-round(3*math.sin(i/2.6))],fill=H('f0e2c0')); d.point([31+min(i,5),5-round(3.4*math.sin(i/2.6))],fill=H('f0e2c0'))
    d.line([4,8,2,14],fill=s); d.rectangle([1,14,2,16],fill=OUT); return outline(im)
def mailbox():
    im,d=new(16,26); d.rectangle([6,12,9,25],fill=H('8f5a39')); d.line([6,12,6,25],fill=H('dba66b'))
    d.rectangle([1,4,14,13],fill=H('d6453f')); d.rectangle([2,3,13,3],fill=H('ff8a6a')); d.line([1,5,1,12],fill=H('ff8a6a')); d.rectangle([1,12,14,13],fill=H('9c2c3e')); d.rectangle([3,6,10,9],fill=H('fff6e2')); d.line([3,6,6,8],fill=H('c9a98a')); d.line([10,6,7,8],fill=H('c9a98a')); d.rectangle([13,0,14,5],fill=H('ffd95a')); return outline(im)
def scarecrow():
    im,d=new(24,34); d.rectangle([11,10,12,33],fill=H('8f5a39')); d.rectangle([1,16,22,17],fill=H('b17645')); d.rectangle([5,14,18,24],fill=H('3f8f9c')); d.rectangle([5,14,18,15],fill=H('79c3c4')); 
    for x in range(6,18,3): d.line([x,16,x,24],fill=H('2f6f80'))
    for x in(5,8,11,14,17): d.line([x,25,x,27],fill=H('f0d27c'))
    for x in(0,1,22,23): d.line([x,15,x,19],fill=H('f0d27c'))
    d.rectangle([8,6,15,13],fill=H('f0d27c')); d.point([(10,9),(13,9)],fill=OUT); d.line([10,11,13,11],fill=H('b5573f')); d.polygon([(3,7),(20,7),(12,0),(11,0)],fill=H('d9a94f')); d.line([3,7,20,7],fill=H('83583a')); d.line([8,3,10,2],fill=H('ffe9a0')); return outline(im)
def pond(w=70,h=34):
    im,d=new(w,h); d.ellipse([0,0,w-1,h-1],fill=H('8f5a39')); d.ellipse([1,1,w-2,h-2],fill=H('cbb79a')); d.ellipse([3,4,w-4,h-3],fill=H('2f7fa3')); d.ellipse([4,7,w-5,h-3],fill=H('48a5bd'))
    r=random.Random(3)
    for _ in range(9): x,y=r.randint(14,w-22),r.randint(11,h-8); d.line([x,y,x+r.randint(3,7),y],fill=H('a9e3dd'))
    for x,y in((14,20),(48,13),(52,23)): d.ellipse([x,y,x+7,y+4],fill=H('4fa04c')); d.line([x+1,y+1,x+5,y+1],fill=H('9bd05e')); d.point([x+4,y+2],fill=H('48a5bd'))
    d.rectangle([50,11,52,12],fill=H('f58fb0')); d.point([51,11],fill=H('fff0b0')); return im
SKY={'day':['6fc3e8','86cfec','a2dcee','c2e8ea','e2f0dc'],'dusk':['5b4a86','8a5590','c2668a','ee8a74','fbb765','ffd98a'],'night':['141b3f','1a2450','223063','2c3e76','3a5088']}
def sky(w,h,t):
    im,d=new(w,h); C=[H(c) for c in SKY[t]]; n=len(C); b=h/n
    for i,c in enumerate(C): d.rectangle([0,int(i*b),w,h],fill=c)
    for i in range(1,n):
        y=int(i*b)
        for x in range(w):
            if x%2==0: im.putpixel((x,y-1),C[i])
            if x%4==1 and y>=2: im.putpixel((x,y-2),C[i])
            if x%4==3: im.putpixel((x,min(h-1,y)),C[i-1])
    return im
def cloud(d,x,y,s,c1,c2):
    for dx,dy,r in((0,3,5),(8,0,7),(18,2,6),(26,4,4)): d.ellipse([x+dx*s,y+dy*s,x+(dx+r*1.8)*s,y+(dy+r)*s],fill=c1)
    d.rectangle([x+3*s,y+6*s,x+30*s,y+7.4*s],fill=c2)
def hills(w,h,cols,volc,seed=2):
    im,d=new(w,h); r=random.Random(seed)
    if volc:
        vx=volc
        for y in range(2,h):
            hw=7+ (y-2)**1.32*.95; d.line([vx-hw,y,vx+hw,y],fill=cols[0]); d.line([vx+hw*.15+ (y%3),y,vx+hw,y],fill=cols[1])
        d.ellipse([vx-6,1,vx+6,3],fill=cols[1])
    p=[r.random()*6 for _ in range(4)]
    for x in range(w):
        y=h*.52+4*math.sin(x/31+p[0])+3*math.sin(x/13+p[1]); d.line([x,y,x,h],fill=cols[2])
        for k in range(4): 
            yy=y+3+k*4
            d.point([x,yy+round(math.sin(x/7+k))],fill=cols[3])
    return im
def night(im):
    a=np.array(im).astype(float); L=a[:,:,:3]; g=L.mean(2,keepdims=True); L=(L*.55+g*.45)*np.array([.34,.42,.72])+np.array([8,10,30]); a[:,:,:3]=np.clip(L,0,255); return Image.fromarray(a.astype(np.uint8))
def glow(im,cx,cy,rad,c=(255,200,90)):
    a=np.array(im).astype(float); h,w=a.shape[:2]; yy,xx=np.mgrid[:h,:w]; q=np.sqrt((xx-cx)**2+((yy-cy)*1.25)**2)/rad
    k=np.where(q<.45,.34,np.where(q<.72,.2,np.where(q<1,.1,0)))[...,None]; a[:,:,:3]=a[:,:,:3]*(1-k)+np.array(c)*k; return Image.fromarray(a.astype(np.uint8))
def put(dst,s,x,y,sh=True):  # x tengah, y dasar
    if sh: shadow(dst,x-s.width*.42,y-4,s.width*.84,6)
    dst.alpha_composite(s,(int(x-s.width/2),int(y-s.height)))
def field(dst,x,y,cols,rows,crops):
    s=soil(); w,h=cols*16,rows*14
    d=ImageDraw.Draw(dst); d.rectangle([x-2,y-2,x+w+1,y+h+1],fill=D[3]); d.rectangle([x-1,y-1,x+w,y+h],fill=D[2])
    for r in range(rows):
        for c in range(cols): dst.paste(s.crop((c%2*16,0,c%2*16+16,14)),(x+c*16,y+r*14))
    for r in range(rows):
        for c in range(cols):
            k=crops[(c//2+r//2*3)%len(crops)] ; sp=crop(k); put(dst,sp,x+c*16+8,y+r*14+13,False)
