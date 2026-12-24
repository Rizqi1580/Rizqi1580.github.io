"""Menggambar semua gambar kebun ke public/kebun. Perlu Python dengan pillow dan numpy.
Jalankan dari folder mana pun: python art/build.py"""
import os
from px import *
def base(W,HH,hor,t='day',volc=None,seed=1):
    im,_=new(W,HH); im.paste(sky(W,hor,t)); d=ImageDraw.Draw(im)
    hl={'day':['8fb6cf','7aa3c2','7fc08a','a7d58c'],'dusk':['7a4f86','6a4379','4f5a72','657084'],'night':['26346a','202c5c','1d3a55','2a4d62']}[t]
    if t=='day':
        r=random.Random(seed)
        for x in range(20,W,95): cloud(d,x+r.randint(-10,10),r.randint(4,14),1,H('ffffff'),H('cfe6f0'))
    hh=hills(W,34,[H(c) for c in hl],volc,seed); im.alpha_composite(hh,(0,hor-30))
    im.paste(grass(W,HH-hor-3,seed),(0,hor+3)); 
    r=random.Random(seed+5)
    for x in range(-10,W,13): im.alpha_composite(outline(foliage(26,18,TR,n=11,seed=r.randrange(99)),H('1d3b3b')),(max(0,min(W-28,x)),hor-9+r.randint(-2,2)))
    return im
def desktop():
    W,HH=640,180; o=160; im=base(W,HH,58,'day',volc=o+262,seed=4)
    blob_path(im,[(o+66,122),(o+72,132),(o+120,136),(o+236,132),(o+262,120)],5); blob_path(im,[(o+160,134),(o+160,152)],5); blob_path(im,[(0,150),(o+20,146),(o+72,133)],5,9); blob_path(im,[(o+236,132),(o+330,150),(W,146)],5,8)
    r=random.Random(12)
    objs=[]
    A=lambda s,x,y,sh=True:objs.append((y,s,x,sh))
    for x in list(range(12,o-4,34))+list(range(o+346,W-8,34)):
        for y in(92,124,166): A(tree(r.randrange(50),r.choice([None,None,'f2a33a'])),x+r.randint(-7,7),y+r.randint(-7,7))
    A(joglo(),o+58,121); A(lumbung(),o+262,121)
    A(palm(58,1,9),o+14,120); A(palm(48,3,-9),o+304,116); A(banana(),o-16,150); A(banana(),o+334,112)
    A(tree(3,'f2a33a'),o+6,176); A(tree(8),o+318,178)
    A(mailbox(),o+98,130); A(buffalo(),o+40,166); A(fence(4),o+36,148,False); A(fence(4),o+36,177,False)
    A(chicken(False,'c9683f'),o+232,150)
    for y,s,x,sh in sorted(objs,key=lambda q:q[0]): put(im,s,x,y,sh)
    im.alpha_composite(pond(),(o+246,142))
    field(im,o+112,146,6,2,['cabai','jagung','kopi']); 
    return im
def mobile():
    W,HH=270,254; o=70; im=base(W,HH,102,'day',volc=o+98,seed=9)
    blob_path(im,[(o+40,168),(o+46,181),(o+100,181),(o+104,170)],4); blob_path(im,[(o+65,181),(o+65,202)],4)
    r=random.Random(3); objs=[]; A=lambda s,x,y,sh=True:objs.append((y,s,x,sh))
    for x in(14,46,o+148,o+182):
        for y in(138,174,214,246): A(tree(r.randrange(50),r.choice([None,'f2a33a'])),x+r.randint(-6,6),y+r.randint(-5,5))
    A(joglo(),o+44,168); A(lumbung(),o+103,168); A(mailbox(),o+16,194); A(chicken(True),o+118,199)
    for y,s,x,sh in sorted(objs,key=lambda q:q[0]): put(im,s,x,y,sh)
    field(im,o+17,204,6,3,['cabai','jagung','kopi']); return im
def malam(W,o,hor,HH):
    im=base(W,HH,hor,'night',volc=o+60,seed=6); full=im
    objs=[]; A=lambda s,x,y,sh=True:objs.append((y,s,x,sh))
    r=random.Random(5)
    ground=im.crop((0,hor-12,W,HH)); 
    for x in range(10,W,38):
        if abs(x-o)>90: A(tree(r.randrange(50)),x,hor+40+r.randint(-8,14))
    A(joglo(True),o-38,hor+46); A(lumbung(True),o+44,hor+46); A(palm(48,3,-8),o+88,hor+44); A(mailbox(),o+4,hor+54)
    sp=Image.new('RGBA',im.size)
    for y,s,x,sh in sorted(objs,key=lambda q:q[0]): put(im,s,x,y,sh)
    g=night(im.crop((0,hor-11,W,HH)))
    im.paste(g,(0,hor-11)); im.paste(sky(W,hor,'night').crop((0,0,W,1)),(0,0))
    a=np.array(im); 
    # langit bersih: gambar ulang area atas
    ref=base(W,HH,hor,'night',volc=o+60,seed=6)
    top=ref.crop((0,0,W,hor-11)); im.paste(top,(0,0))
    top=[s for s in objs]
    # objek yang menonjol ke langit
    lay=Image.new('RGBA',im.size)
    for y,s,x,sh in sorted(objs,key=lambda q:q[0]): put(lay,s,x,y,False)
    n=night(lay); 
    la=np.array(lay); na=np.array(n); na[:,:,3]=la[:,:,3]
    lit=((la[:,:,0]==255)&(la[:,:,1]==215)&(la[:,:,2]==106))|((la[:,:,0]==255)&(la[:,:,1]==243)&(la[:,:,2]==184)); na[lit]=la[lit]
    im.alpha_composite(Image.fromarray(na))
    d=ImageDraw.Draw(im); r=random.Random(2); arr=np.array(im)
    d.ellipse([o+96,8,o+114,26],fill=H('fff0c4')); d.ellipse([o+101,6,o+117,22],fill=H('141b3f') if hor>60 else H('1a2450'))
    for _ in range(W//5):
        x,y=r.randrange(W),r.randrange(hor-26)
        if abs(x-o-105)>16: d.point([x,y],fill=r.choice([H('fff0c4'),H('9fb4ea')]))
    for x,y,q in((o-59,hor+27,17),(o-17,hor+27,17),(o+44,hor+18,18)): im=glow(im,x,y,q)
    d=ImageDraw.Draw(im)
    for _ in range(W//14):
        x,y=r.randrange(W),r.randrange(hor+8,HH-4); d.point([x,y],fill=H('eaff8a'))
    return im
def portrait():
    im,d=new(48,48,H('8fd0dc')); d.rectangle([0,30,47,47],fill=H('74bf58')); d.ellipse([-8,24,20,44],fill=H('5fae50')); d.ellipse([28,25,60,46],fill=H('5fae50'))
    p,_=new(48,48); q=ImageDraw.Draw(p); sk,sk2,sk3=H('d99a6c'),H('eeb584'),H('b8744f')
    q.polygon([(8,47),(11,38),(18,35),(30,35),(37,38),(40,47)],fill=H('f2e3c2')); q.polygon([(8,47),(11,38),(14,37),(13,47)],fill=H('fff6e2'))
    q.rectangle([15,37,18,47],fill=H('2f7f86')); q.rectangle([30,37,33,47],fill=H('2f7f86')); q.rectangle([15,43,33,47],fill=H('2f7f86')); q.line([15,37,15,47],fill=H('62b3ae')); q.point([(17,43),(31,43)],fill=H('ffd95a'))
    q.rectangle([20,32,28,38],fill=sk3); q.rectangle([13,18,35,30],fill=H('3b2533')); 
    q.rectangle([14,17,34,29],fill=sk); q.rectangle([16,30,32,31],fill=sk); q.rectangle([18,32,30,33],fill=sk3); q.rectangle([15,18,24,24],fill=sk2); q.rectangle([12,23,13,26],fill=sk); q.rectangle([35,23,36,26],fill=sk3)
    q.rectangle([13,15,35,18],fill=H('3b2533')); q.polygon([(14,18),(22,18),(17,21),(14,23)],fill=H('5a3a42')); q.polygon([(23,18),(34,18),(34,22),(30,20)],fill=H('3b2533'))
    for x in(18,28): q.rectangle([x,23,x+2,26],fill=H('3b2533')); q.point([x,23],fill=H('ffffff')); q.line([x,21,x+2,21],fill=H('3b2533'))
    q.point([(24,27),(25,27)],fill=sk3); q.line([21,29,27,29],fill=H('8f3f3f')); q.point([(20,28),(28,28)],fill=H('8f3f3f')); q.rectangle([15,27,17,28],fill=H('ea9270')); q.rectangle([31,27,33,28],fill=H('d9805f'))
    # caping
    for y in range(3,17):
        hw=2+(y-3)*1.5; c=H('e8c46a'); q.line([24-hw,y,24+hw,y],fill=c); q.line([24-hw,y,24-hw*.35,y],fill=H('ffe39a')); q.line([24+hw*.5,y,24+hw,y],fill=H('c08d3f'))
        if y%3==0:
            for x in range(int(24-hw),int(24+hw)+1,3): q.point([x,y],fill=H('a8733a'))
    q.line([2,17,46,17],fill=H('a8733a')); q.line([15,18,16,31],fill=H('d6453f')); q.line([33,18,32,31],fill=H('d6453f'))
    im.alpha_composite(outline(p).crop((1,1,49,49))); return im
def panel(kind):
    im,d=new(24,24)
    if kind=='kayu':
        d.rectangle([1,0,22,23],fill=OUT); d.rectangle([0,1,23,22],fill=OUT); d.rectangle([1,1,22,22],fill=H('c57f45')); d.rectangle([1,1,22,2],fill=H('eeb36c')); d.rectangle([1,1,2,22],fill=H('dd9b57')); d.rectangle([1,21,22,22],fill=H('8f5235')); d.rectangle([21,2,22,22],fill=H('a5643c'))
        d.rectangle([5,5,18,18],fill=H('8f5235')); d.rectangle([6,6,18,18],fill=H('fbe6b8')); d.rectangle([6,6,17,6],fill=H('dcb884')); d.rectangle([6,6,6,17],fill=H('dcb884'))
        for x,y in((3,3),(19,3),(3,19),(19,19)): d.rectangle([x,y,x+1,y+1],fill=H('ffe39a')); d.point([x+1,y+1],fill=H('6d3f38'))
    if kind=='papan':
        d.rectangle([1,0,22,23],fill=OUT); d.rectangle([0,1,23,22],fill=OUT); d.rectangle([1,1,22,22],fill=H('b8733f')); d.rectangle([1,1,22,2],fill=H('eeb36c')); d.rectangle([1,20,22,22],fill=H('7d4636')); d.rectangle([1,2,2,20],fill=H('d18d50')); d.rectangle([21,2,22,20],fill=H('8f5235'))
    if kind=='slot':
        d.rectangle([1,0,22,23],fill=H('8f5235')); d.rectangle([0,1,23,22],fill=H('8f5235')); d.rectangle([2,2,21,21],fill=H('f3cf94')); d.rectangle([2,2,21,3],fill=H('cf9d63')); d.rectangle([2,2,3,21],fill=H('cf9d63')); d.rectangle([3,21,21,21],fill=H('ffe9bd'))
    return im
def tool(k):
    im,d=new(18,18); w,wl,m,ml,md=H('8f5a39'),H('dba66b'),H('9fb0bd'),H('e4eef0'),H('667488')
    if k=='cangkul':
        for i in range(12): d.line([3+i,15-i,4+i,15-i],fill=w); d.point([3+i,15-i],fill=wl)
        d.polygon([(12,2),(15,4),(11,12),(6,8)],fill=m); d.line([12,2,6,8],fill=ml); d.line([15,4,11,12],fill=md); d.rectangle([12,2,15,4],fill=md)
    if k=='gembor':
        d.rectangle([4,7,12,15],fill=H('3f9fae')); d.rectangle([4,7,5,15],fill=H('8fd8d6')); d.rectangle([11,7,12,15],fill=H('2b6c86')); d.line([12,12,16,7],fill=H('3f9fae')); d.line([13,12,16,8],fill=H('2b6c86')); d.rectangle([14,5,17,6],fill=H('8fd8d6')); d.arc([1,3,10,12],90,340,fill=H('2b6c86')); d.point([(15,3),(17,3),(16,1)],fill=H('8fd8f0'))
    if k=='sabit':
        for i in range(6): d.line([3+i,15-i,4+i,15-i],fill=w); d.point([3+i,15-i],fill=wl)
        d.arc([4,1,16,13],200,75,fill=ml,width=3); d.arc([5,2,16,13],200,75,fill=m,width=1)
    if k=='benih':
        d.rectangle([4,3,13,16],fill=H('f2e3c2')); d.rectangle([4,3,13,5],fill=H('d6453f')); d.line([4,3,4,16],fill=H('fff9ea')); d.line([13,6,13,16],fill=H('cbb088')); d.line([9,8,9,13],fill=g0); leaf(d,10,10,1,3); leaf(d,8,11,-1,3)
    if k=='keranjang':
        d.arc([3,1,14,14],180,360,fill=w); d.polygon([(1,8),(16,8),(14,16),(3,16)],fill=H('d9a94f'))
        for y in(10,13): d.line([2,y,15,y],fill=H('a8733a'))
        for x in(5,9,13): d.line([x,9,x,16],fill=H('f0d27c'))
        for x,c in((3,'e23b3b'),(7,'ffcf45'),(11,'e23b3b')): d.ellipse([x,5,x+3,8],fill=H(c))
    if k=='kosong': return Image.new('RGBA',(20,20))
    return outline(im)
def strip_dusk():
    W=640; HH=310; im,_=new(W,HH); im.paste(sky(W,84,'dusk'))
    d=ImageDraw.Draw(im); d.ellipse([400,44,430,74],fill=H('fff0c4'))
    im.alpha_composite(hills(W,34,[H('8a5590'),H('7a4a86'),H('6b5583'),H('8a6a90')],230,3),(0,58)); g=grass(W,224,3,.8); a=np.array(g).astype(float); a[:,:,:3]=a[:,:,:3]*np.array([.95,.62,.62]); im.paste(Image.fromarray(a.astype(np.uint8)),(0,88))
    r=random.Random(2)
    for x in range(-4,W-20,12):
        t=np.array(outline(foliage(24,16,TR,n=10,seed=r.randrange(99)),H('1d3b3b'))).astype(float); t[:,:,:3]=t[:,:,:3]*np.array([.85,.55,.75]); im.alpha_composite(Image.fromarray(t.astype(np.uint8)),(max(0,x),76))
    return im
FOLDER=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','kebun')
def save(n,im): im.save(os.path.join(FOLDER,n+'.png')); return im
os.makedirs(FOLDER,exist_ok=True)
save('siang',desktop()); save('siang-hp',mobile()); save('malam',malam(640,320,150,222)); save('malam-hp',malam(270,135,100,172)); save('senja',strip_dusk())
save('rumput',grass(96,96,11)); save('tanah',soil()); 
save('papan',panel('kayu').resize((96,96),0))
save('potret',portrait())
c,_=new(38,17); c.alpha_composite(chicken(False),(0,0)); c.alpha_composite(chicken(True),(19,0)); save('ayam',c)
w,_=new(96,32,H('7d4636')); d=ImageDraw.Draw(w); r=random.Random(3)
for k,y in enumerate((0,8,16,24)):
    d.rectangle([0,y,95,y+7],fill=H(['7d4636','84503b','784233','814a39'][k])); d.line([0,y,95,y],fill=H('5d3231')); d.line([0,y+1,95,y+1],fill=H('96583f'))
    x=[20,67,41,88][k]; d.line([x,y,x,y+7],fill=H('5d3231')); d.point([(x-3,y+4),(x+3,y+4)],fill=H('4a2830'))
    for _ in range(5): q=r.randrange(4,84); d.line([q,y+r.randint(3,6),q+r.randint(4,9),y+r.randint(3,6)],fill=H('6d3c33')) if False else d.line([q,y+4,q+7,y+4],fill=H('6d3c33'))
save('lantai',w)
at,_=new(20*12,30); at.alpha_composite(crop('labu'),(220,0))
for n,k in enumerate(('cabai','jagung','kopi','padi','tunas','benih')): at.alpha_composite(crop(k),(n*20,0))
for n,k in enumerate(('cangkul','gembor','sabit','benih','keranjang')): at.alpha_composite(tool(k),(120+n*20,0))
save('atlas',at)

# ikon tab browser: 16px digambar sendiri supaya jelas, 48px ke atas memakai potret
IKON=['......OOOO......','.....OLYYDO.....','....OLLYYYDO....','...OLLYYYYDDO...','..OLLYYYYYYDDO..','.OLLYYYYYYYYDDO.','OBBBBBBBBBBBBBBO','.OOOHHHHHHHHOOO.',
      '..OHsSSSSSSSHO..','..OSsHSSSSHSSO..','..OSsHSSSSHSSO..','..OSPSSSSSSPSO..','..OSSSRRRRSSSO..','...OSSSSSSSSO...','..OTTWSSSSWTTO..','.OTTTWWWWWWTTTO.']
def ikon():
    W={'O':'3a2233','L':'ffe39a','Y':'e8c46a','D':'c08d3f','B':'a8733a','H':'3b2533','S':'d99a6c','s':'eeb584','P':'ea9270','R':'8f3f3f','T':'2f7f86','W':'f2e3c2'}
    im,d=new(16,16)
    for y,b in enumerate(IKON):
        for x,k in enumerate(b):
            if k!='.': d.point([x,y],fill=H(W[k]))
    return im
APP=os.path.join(FOLDER,'..','..','app')
kecil,besar=ikon(),portrait()
besar.save(os.path.join(APP,'favicon.ico'),sizes=[(16,16),(32,32),(48,48)],append_images=[kecil,kecil.resize((32,32),0)])
besar.resize((192,192),0).save(os.path.join(APP,'apple-icon.png'))
