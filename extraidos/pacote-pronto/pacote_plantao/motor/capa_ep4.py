from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
import numpy as np,random,math
random.seed(4);W,H=1080,1920
F='/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf'
def font(sz,w='ExtraBold'):
    f=ImageFont.truetype(F,sz)
    try:f.set_variation_by_name(w)
    except Exception:pass
    return f
# fundo
y=np.linspace(0,1,H)[:,None];base=np.zeros((H,W,3),float)
g=np.zeros((H,W,3));
for c,(a,b) in enumerate([(10,24),(12,27),(15,31)]):g[:,:,c]=(a+(b-a)*y)
img=Image.fromarray(g.astype('uint8'))
d=ImageDraw.Draw(img,'RGBA')
VX,VY=540,1010
# paredes em perspectiva
d.polygon([(0,560),(330,880),(330,1160),(0,1500)],fill=(30,34,38,255))       # parede esq
d.polygon([(1080,560),(750,880),(750,1160),(1080,1500)],fill=(26,30,34,255)) # parede dir
d.polygon([(330,880),(750,880),(750,1160),(330,1160)],fill=(18,21,25,255))  # fundo
d.polygon([(0,1500),(330,1160),(750,1160),(1080,1500),(1080,1920),(0,1920)],fill=(34,37,41,255)) # chão
d.polygon([(0,560),(330,880),(750,880),(1080,560),(1080,0),(0,0)],fill=(14,16,19,255)) # teto
# janela de luar na parede esquerda
d.polygon([(40,720),(230,880),(230,1040),(40,1130)],fill=(46,64,118,255))
d.polygon([(40,720),(230,880),(230,1040),(40,1130)],outline=(14,12,10,255),width=8)
d.line([(135,800),(135,1085)],fill=(14,12,10,255),width=6)
# balcão da recepção
d.polygon([(250,1180),(830,1180),(900,1330),(180,1330)],fill=(84,66,48,255))      # tampo
d.polygon([(180,1330),(900,1330),(900,1560),(180,1560)],fill=(58,45,33,255))     # frente
d.line([(180,1330),(900,1330)],fill=(120,98,72,255),width=5)
for x in (360,540,720):d.line([(x,1345),(x,1545)],fill=(42,32,23,255),width=4)
# placa RECEPÇÃO
# brilho âmbar do rádio
glow=Image.new('RGB',(W,H),(0,0,0));gd=ImageDraw.Draw(glow)
cx,cy=540,1130
for r,a in [(520,18),(380,34),(260,60),(150,110),(80,170)]:
    gd.ellipse([cx-r,cy-r*.8,cx+r,cy+r*.8],fill=(a,int(a*.55),int(a*.16)))
glow=glow.filter(ImageFilter.GaussianBlur(70))
img=ImageChops.add(img,glow)
d=ImageDraw.Draw(img,'RGBA')
# ondas de rádio
for i,r in enumerate([170,250,340,440]):
    al=int(190-i*42)
    d.arc([cx-r,cy-r,cx+r,cy+r],start=-125,end=-55,fill=(255,170,70,al),width=7)
    d.arc([cx-r,cy-r,cx+r,cy+r],start=235,end=305,fill=(255,170,70,0),width=1)
# rádio
rx,ry,rw,rh=cx-150,cy-95,300,190
d.rounded_rectangle([rx,ry,rx+rw,ry+rh],radius=14,fill=(58,56,50,255),outline=(10,10,10,255),width=6)
d.line([(rx+rw-40,ry),(rx+rw+40,ry-250)],fill=(160,166,172,255),width=8)           # antena
d.rounded_rectangle([rx+20,ry+22,rx+165,ry+168],radius=8,fill=(22,20,15,255))
for k in range(8):d.line([(rx+30,ry+40+k*15),(rx+155,ry+40+k*15)],fill=(110,100,84,255),width=4)
d.rounded_rectangle([rx+185,ry+25,rx+280,ry+75],radius=6,fill=(255,207,106,255),outline=(10,10,10,255),width=3) # dial aceso
d.line([(rx+240,ry+28),(rx+240,ry+72)],fill=(138,29,29,255),width=4)
for px in (rx+205,rx+255):d.ellipse([px-22,ry+125-22,px+22,ry+125+22],fill=(29,28,25,255),outline=(70,68,60,255),width=3)
d.ellipse([rx+264,ry+85,rx+280,ry+101],fill=(255,42,26,255))                        # LED
# chuva
rn=Image.new('RGBA',(W,H),(0,0,0,0));rd=ImageDraw.Draw(rn)
for _ in range(240):
    x=random.randint(0,W);y0=random.randint(0,H);l=random.randint(30,90)
    rd.line([(x,y0),(x-l*.28,y0+l)],fill=(180,200,225,random.randint(22,48)),width=2)
img=Image.alpha_composite(img.convert('RGBA'),rn)
# vinheta
v=np.zeros((H,W),float);yy,xx=np.mgrid[0:H,0:W];v=np.clip(((xx-540)/760)**2+((yy-1000)/1200)**2,0,1)
vig=Image.fromarray((v*215).astype('uint8')).filter(ImageFilter.GaussianBlur(40))
black=Image.new('RGBA',(W,H),(0,0,0,255));img=Image.composite(black,img,vig)
# degradê inferior p/ texto
gb=np.zeros((H,W),float);gb[1450:,:]=np.linspace(0,1,H-1450)[:,None]*.85
img=Image.composite(black,img,Image.fromarray((gb*255).astype('uint8')))
# textos
def fit(txt,sz,maxw=900,w='ExtraBold'):
    while font(sz,w).getlength(txt)>maxw:sz-=2
    return font(sz,w)
def grad_text(txt,fnt,cy,c1,c2,stroke=10):
    lay=Image.new('RGBA',(W,H),(0,0,0,0));ld=ImageDraw.Draw(lay)
    ld.text((540,cy),txt,font=fnt,fill=(0,0,0,255),anchor='mm',stroke_width=stroke,stroke_fill=(0,0,0,255))
    mask=Image.new('L',(W,H),0);ImageDraw.Draw(mask).text((540,cy),txt,font=fnt,fill=255,anchor='mm')
    bb=mask.getbbox();gr=Image.new('RGBA',(W,H));ga=np.zeros((H,W,4),np.uint8)
    t=np.clip((np.arange(H)-bb[1])/max(1,bb[3]-bb[1]),0,1)[:,None]
    for k in range(3):ga[:,:,k]=(c1[k]+(c2[k]-c1[k])*t).astype('uint8')
    ga[:,:,3]=255;gr=Image.fromarray(ga);lay.paste(gr,(0,0),mask);return lay
for args in [("O PLANTÃO",fit("O PLANTÃO",160,900),190,(252,252,252),(165,165,170)),("DA MADRUGADA",fit("DA MADRUGADA",118,900),340,(255,138,60),(214,50,24)),
             ("O RÁDIO SÓ TINHA CHIADO.",fit("O RÁDIO SÓ TINHA CHIADO.",58,900),1640,(255,255,255),(205,205,205)),("ATÉ CHAMAR SEU NOME.",fit("ATÉ CHAMAR SEU NOME.",84,900),1750,(255,138,60),(214,50,24))]:
    img=Image.alpha_composite(img,grad_text(*args,stroke=9 if args[2]<400 else 7))
dd=ImageDraw.Draw(img);dd.rectangle([310,462,770,466],fill=(235,235,235,255))
img=Image.alpha_composite(img,grad_text("EPISÓDIO 4",font(76),540,(255,214,112),(232,160,40),stroke=8))
img.convert('RGB').save('capas/capa_plantao_ep4.png')
print(img.size)
