import math,random,re
random.seed(5)
INK="#0E1A1A";VN="#123C3A";MAR="#2A8C84";ME="#A9D4BE";TE="#8A4B2D";PE="#F0A56B";AM="#F4A83D"
def P(pts,fill,op=None,extra=""):
    o=f' opacity="{op}"' if op else ""
    return f'<polygon points="{pts}" fill="{fill}"{o} {extra}/>'
def SH(pts,op=.34): return P(pts,INK,op)
def L(pts,col=AM,w=1.6,op=.85): return f'<polyline points="{pts}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" opacity="{op}"/>'
def E(cx,cy,rx,ry,fill,op=None): 
    o=f' opacity="{op}"' if op else ""
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}"{o}/>'
def zig(cx,cy,rx,ry,n=18):
    pts=[]
    for i in range(n*2):
        a=math.pi*2*i/(n*2);k=1 if i%2==0 else .84
        pts.append(f"{cx+math.cos(a)*rx*k:.1f},{cy+math.sin(a)*ry*k:.1f}")
    return " ".join(pts)

def PT(pts,pat,op=.6): return f'<polygon points="{pts}" fill="url(#{pat})" opacity="{op}"/>'
EXP={"w":{"neutro":dict(yo=84,yi=86,op=1,lid=0,iy=0,m="line"),"surpresa":dict(yo=75,yi=76,op=1.75,lid=0,iy=0,m="o"),
 "saudade":dict(yo=91,yi=80,op=.85,lid=.25,iy=1.6,m="frown",tear=1),"esperanca":dict(yo=82,yi=83,op=1.15,lid=0,iy=-1.8,m="smile",spark=1),
 "determinacao":dict(yo=81,yi=91,op=.7,lid=0,iy=0,m="tight",furrow=1),"desespero":dict(yo=91,yi=78,op=1.5,lid=0,iy=0,m="scream",sweat=1)},
 "c":{"severo":dict(yo=83,yi=89,op=.85,lid=0,iy=0,m="line",furrow=1),"irritado":dict(yo=79,yi=92,op=.7,lid=0,iy=0,m="snarl",furrow=1),
 "cansado":dict(yo=89,yi=86,op=.65,lid=.5,iy=1,m="frown"),"grito":dict(yo=79,yi=92,op=1.1,lid=0,iy=0,m="scream",furrow=1),
 "alerta":dict(yo=75,yi=78,op=1.45,lid=0,iy=0,m="o"),"resignado":dict(yo=92,yi=84,op=.7,lid=.4,iy=2,m="frown")}}
def head(k,ex="neutro"):
    W=k=="w";e=EXP[k].get(ex) or list(EXP[k].values())[0];skin=PE if W else "#E09560";sh="#B5623F" if W else "#A8553A";my=121 if W else 127
    br="#2B1A12" if W else "#4A3A2E";s=[]
    hp="76,60 124,60 131,86 125,112 112,128 100,133 88,128 75,112 69,86"
    s+=[P("68,92 74,88 74,106 70,104",skin),P("132,92 126,88 126,106 130,104",skin),P(hp,skin),PT(hp,"pores",.55),P("100,60 124,60 131,86 125,112 112,128 100,133",sh,.52),P("76,60 90,60 80,90 72,86","#FFC08A",.35)]
    s+=[P("100,88 93,110 107,112",sh,.9),P("99,90 96,106 100,106","#FFD0A0",.5)]
    o=e["op"]
    for cx,sg in((87,-1),(113,1)):
        s+=[E(cx,94,7.8,3.5*o,"#F2EAD3"),E(cx+sg*0.6,94+e["iy"],2.9,2.9*min(o,1.25),INK),E(cx-1,93+e["iy"],.9,.9,"#FFFFFF")]
        if e.get("spark"): s.append(E(cx+1.6,95.2+e["iy"],.6,.6,"#FFFFFF"))
        if e["lid"]: s.append(P(f"{cx-8},{94-3.6*o} {cx+8},{94-3.6*o} {cx+8},{94-3.6*o+7.2*o*e['lid']} {cx-8},{94-3.6*o+7.2*o*e['lid']}",skin))
        s.append(f'<path d="M{cx-8},94 Q{cx},{94-4.4*o} {cx+8},94" fill="none" stroke="{INK}" stroke-width="1.6"/>')
    yo,yi=e["yo"],e["yi"]
    s+=[P(f"75,{yo-2} 96,{yi-2} 95,{yi+3} 77,{yo+4}",br),P(f"125,{yo-2} 104,{yi-2} 105,{yi+3} 123,{yo+4}",br)]
    if e.get("furrow"): s+=[L("98,83 98,92",sh,1.6,.9),L("102,83 102,92",sh,1.6,.9),L("84,72 116,72",sh,1.2,.5)]
    if W:
        s+=[P("80,108 86,120 100,140 114,120 120,108 112,114 100,112 88,114","#2B1A12"),P("86,110 100,114 114,110 108,117 100,115 92,117","#2B1A12")]
        for i in range(9): s.append(L(f"{86+i*3.4:.1f},114 {88+i*3:.1f},{128+abs(i-4)*-1.5:.1f}","#6A4A34",.9,.6))
    else:
        s+=[P("80,110 100,115 120,110 124,117 110,120 100,118 90,120 76,117","#5A544A"),L("112,76 122,100",sh,2,.7),PT("78,112 122,112 118,130 100,134 82,130","stubble",.7)]
    m=e["m"]
    if m=="line": s.append(P(f"94,{my-2} 106,{my-2} 104,{my+1} 96,{my+1}","#8A3A2A"))
    elif m=="o": s.append(E(100,my+1,4,5.5,"#3A1410"))
    elif m=="frown": s.append(f'<path d="M93,{my+2.5} Q100,{my-3} 107,{my+2.5}" fill="none" stroke="#5A2418" stroke-width="2.4" stroke-linecap="round"/>')
    elif m=="smile": s.append(f'<path d="M93,{my-1} Q100,{my+5} 107,{my-1}" fill="none" stroke="#5A2418" stroke-width="2.4" stroke-linecap="round"/>')
    elif m=="tight": s.append(P(f"92,{my-1} 108,{my-1} 107,{my+1.8} 93,{my+1.8}","#5A2418"))
    elif m=="scream": s+=[E(100,my+3,8,9.5,"#3A1410"),P(f"93,{my-3} 107,{my-3} 106,{my} 94,{my}","#F2EAD3"),E(100,my+8,5,3,"#B5483A")]
    elif m=="snarl": s+=[P(f"90,{my} 110,{my} 106,{my+5} 94,{my+5}","#3A1410"),P(f"92,{my} 108,{my} 107,{my+2} 93,{my+2}","#F2EAD3")]
    if e.get("tear"): s.append(E(81,108,2,3.4,"#CFE9F2",.9))
    if e.get("sweat"): s+=[E(129,72,2.2,3.8,"#CFE9F2",.9),E(70,76,1.8,3,"#CFE9F2",.9)]
    if W:
        s+=[P("70,66 76,36 124,36 130,66 100,60",VN),SH("100,36 124,36 130,66 100,60",.34),PT("70,66 76,36 124,36 130,66 100,60","weave",.6),P("68,62 132,62 130,72 70,72",INK),P("70,62 130,62 130,66 70,66",MAR,.6),
            f'<path d="M122,44 Q158,16 150,64" fill="none" stroke="{AM}" stroke-width="5" stroke-linecap="round"/>',f'<path d="M126,46 Q154,26 148,58" fill="none" stroke="#FFD27A" stroke-width="1.6"/>',E(118,50,4.5,4.5,AM)]
    else:
        s+=[P("76,64 80,14 120,14 124,64","#14211F"),SH("100,14 120,14 124,64 100,64",.4),PT("76,64 80,14 120,14 124,64","wool",.5),P("76,48 124,48 124,58 76,58",AM),P("94,46 106,46 106,60 94,60","#8A4B2D"),P("52,62 148,62 136,74 64,74",INK),P("54,62 146,62 144,66 56,66","#2A3A38")]
    return s
def bust(k,ex="neutro"):
    W=k=="w";skin=PE if W else "#E09560";s=[P("84,118 116,118 112,142 88,142",skin)]
    if W: s+=[P("56,150 144,150 152,196 48,196",VN),PT("56,150 144,150 152,196 48,196","quilt",.6),SH("100,150 144,150 152,196 100,196"),P(zig(100,136,44,15),ME),SH(zig(100,136,44,15),.14)]
    else: s+=[P("50,152 150,152 160,196 40,196",TE),PT("50,152 150,152 160,196 40,196","wool",.7),SH("100,152 150,152 160,196 100,196",.3),P("84,136 116,136 108,196 92,196",ME),P("82,128 118,128 112,146 88,146",MAR),P("70,130 86,124 92,138 76,144",ME),P("130,130 114,124 108,138 124,144",ME)]
    return s+head(k,ex)
def front(k,ex="neutro"):
    W=k=="w";s=[E(100,392,54,5,INK,.3)]
    skin=PE if W else "#E09560";shade="#B5623F" if W else "#A8553A"
    if W:
        s+=[P("74,300 96,300 94,376 72,376","#3A2418"),P("104,300 126,300 128,376 106,376","#3A2418"),SH("104,300 126,300 128,376 106,376"),
            P("66,372 96,372 98,392 62,392",INK),P("104,372 134,372 138,392 102,392",INK),P("76,376 86,376 86,382 76,382",AM),P("114,376 124,376 124,382 114,382",AM),
            P("72,296 96,296 96,306 72,306",AM),P("104,296 128,296 128,306 104,306",AM),
            P("62,226 138,226 148,262 140,304 60,304 52,262",TE),PT("62,226 138,226 148,262 140,304 60,304 52,262","weave",.6)]
        for x in range(68,136,8): s.append(L(f"{x},232 {x+(x-100)*.12:.1f},298",ME,1.6,.5))
        s+=[SH("100,226 138,226 148,262 140,304 100,304"),
            P("64,132 136,132 146,164 142,226 58,226 54,164",VN),PT("64,132 136,132 146,164 142,226 58,226 54,164","quilt",.6),P("56,222 144,222 156,248 44,248",VN),SH("100,132 136,132 146,164 142,226 156,248 100,248"),
            L("58,140 54,164 58,226 48,246",AM,1.6,.8)]
        for y in range(150,226,11): s+=[f'<circle cx="100" cy="{y}" r="2.6" fill="{AM}"/>']
        for y in range(144,222,16): s.append(L(f"60,{y} 100,{y+8} 140,{y}",MAR,1.2,.45))
        s+=[P("56,214 144,214 144,224 56,224",INK),P("94,212 106,212 106,226 94,226",AM)]
    else:
        s+=[P("64,226 136,226 142,290 58,290","#2A1C16"),
            P("68,296 96,296 94,386 62,388 62,360","#1A100C"),PT("68,296 96,296 94,386 62,388 62,360","leather",.8),P("104,296 132,296 138,388 106,386 108,360","#1A100C"),SH("104,296 132,296 138,388 106,386"),
            P("64,272 98,272 100,302 64,302","#6A3820"),P("102,272 136,272 138,302 102,302","#6A3820"),L("64,274 64,302",AM,1.5,.8),
            P("56,132 144,132 158,172 162,292 38,292 42,172",TE),PT("56,132 144,132 158,172 162,292 38,292 42,172","wool",.7),SH("100,132 144,132 158,172 162,292 100,292",.3),
            P("84,134 116,134 108,204 92,204",ME),L("84,134 92,204",AM,1.2,.6)]
        for y in range(172,290,20): s+=[f'<circle cx="86" cy="{y}" r="3.4" fill="{AM}"/>',f'<circle cx="114" cy="{y}" r="3.4" fill="{AM}"/>']
        s+=[P("88,204 92,204 90,292 86,292",AM),P("108,204 112,204 114,292 110,292",AM),L("42,172 38,292",AM,1.8,.8),
            P("42,212 158,212 160,228 40,228",MAR),SH("100,212 158,212 160,228 100,228",.3)]
    sw_x,sw_y=(138,224) if W else (142,232)
    s+=[P(f"{sw_x},{sw_y} {sw_x+10},{sw_y} {sw_x+30},{sw_y+126} {sw_x+22},{sw_y+128}",INK),P(f"{sw_x-4},{sw_y-12} {sw_x+14},{sw_y-12} {sw_x+12},{sw_y-4} {sw_x-2},{sw_y-4}",AM),E(sw_x+4,sw_y-16,4,4,AM)]
    if W:
        s+=[P("52,138 68,134 66,190 58,238 42,234 46,190",TE),PT("52,138 68,134 66,190 58,238 42,234 46,190","weave",.6),P("132,134 148,138 154,190 158,234 142,238 134,190",TE),SH("132,134 148,138 154,190 158,234 142,238 134,190"),
            E(60,140,12,8,ME),E(140,140,12,8,ME),P("38,232 60,236 58,244 38,242",ME),P("142,236 162,232 162,242 142,244",ME),
            P("38,242 58,244 56,264 40,262",skin),P("142,244 162,242 160,262 144,264",skin),SH("142,244 162,242 160,262 144,264")]
    else:
        s+=[P("44,138 62,134 60,196 50,246 32,242 38,196",TE),L("44,138 38,196 32,242",AM,1.6,.8),
            P("140,134 156,142 162,190 150,222 136,214 142,184",TE),SH("140,134 156,142 162,190 150,222 136,214 142,184"),
            P("30,242 50,246 48,252 30,250",ME),P("30,250 50,252 48,270 32,268",skin),
            P("134,214 152,224 150,236 134,230",skin),SH("134,214 152,224 150,236 134,230")]
    if W: s+=[P(zig(100,128,42,14),ME),SH(zig(100,128,42,14),.14),P("84,118 116,118 112,134 88,134",skin)]
    else: s+=[P("84,118 116,118 112,134 88,134",skin),P("82,124 118,124 112,142 88,142",MAR),P("70,126 86,120 92,134 76,140",ME),P("130,126 114,120 108,134 124,140",ME)]
    s+=head(k,ex)
    s.append(L("66,86 72,112 86,130",AM,1.8,.7)); s.append(L("54,166 58,226",AM,1.6,.6))
    return s
def side(k):
    W=k=="w";skin=PE if W else "#E09560";shade="#B5623F" if W else "#A8553A";s=[E(100,392,56,5,INK,.3)]
    if W:
        s+=[P("80,300 100,300 94,376 76,376","#3A2418"),P("98,300 122,300 128,376 106,376","#3A2418"),SH("98,300 122,300 128,376 106,376"),
            P("66,372 98,372 98,392 62,392",INK),P("104,372 138,372 142,392 102,392",INK),P("84,376 94,376 94,382 84,382",AM),P("118,376 130,376 130,382 118,382",AM),
            P("72,296 100,296 100,306 72,306",AM),P("100,296 126,296 126,306 100,306",AM),
            P("72,226 130,226 140,262 132,304 70,304 62,262",TE),SH("112,226 130,226 140,262 132,304 112,304"),
            P("72,134 128,134 136,164 132,226 70,226 66,164",VN),PT("72,134 128,134 136,164 132,226 70,226 66,164","quilt",.6),P("62,222 136,222 148,248 56,248",VN),SH("108,134 128,134 136,164 132,226 148,248 108,248"),
            P("70,214 134,214 134,224 70,224",INK),P("108,212 122,212 122,226 108,226",AM)]
        for y in range(150,226,11): s.append(f'<circle cx="126" cy="{y}" r="2.4" fill="{AM}"/>')
        s+=[P("70,226 80,226 62,348 54,346",INK),P("66,212 84,212 82,222 68,222",AM),
            P("90,140 110,138 120,196 128,232 110,238 98,198",TE),SH("104,140 110,138 120,196 128,232 110,238",.3),P("106,232 130,228 130,238 108,242",ME),P("108,238 130,236 132,254 112,258",skin),E(100,140,15,9,ME),
            P(zig(104,128,30,13),ME),SH(zig(104,128,30,13),.14)]
    else:
        s+=[P("74,226 128,226 134,290 68,290","#2A1C16"),
            P("78,296 102,296 98,386 62,388 66,360","#1A100C"),P("100,296 126,296 136,388 104,386 106,360","#1A100C"),SH("100,296 126,296 136,388 104,386"),
            P("74,272 104,272 104,302 74,302","#6A3820"),P("102,272 130,272 132,302 102,302","#6A3820"),L("74,274 74,302",AM,1.5,.8),
            P("68,132 134,132 148,172 152,292 56,292 60,172",TE),PT("68,132 134,132 148,172 152,292 56,292 60,172","wool",.7),SH("104,132 134,132 148,172 152,292 104,292",.3),
            P("62,214 152,214 154,230 60,230",MAR),L("60,172 56,292",AM,1.8,.8)]
        for y in range(172,290,20): s.append(f'<circle cx="138" cy="{y}" r="3.4" fill="{AM}"/>')
        s+=[P("70,232 80,232 58,356 50,352",INK),P("62,216 84,216 82,228 64,228",AM),
            P("92,140 114,138 124,190 132,222 112,230 102,196",TE),SH("108,140 114,138 124,190 132,222 112,230",.3),P("108,226 132,220 134,232 110,238",ME),P("110,232 134,230 136,248 114,252",skin),E(102,140,16,10,TE),
            P("92,118 120,118 122,136 96,140",skin),P("90,126 122,126 124,142 96,146",MAR)]
    s+=[P("82,66 114,64 124,80 128,96 138,104 130,108 128,116 120,126 104,132 86,124 80,100",skin),
        P("112,68 124,80 128,96 138,104 130,108 128,116 120,126 112,128 116,100",shade,.5),P("82,66 96,66 86,96 80,100","#FFC08A",.3),
        P("94,92 104,100 98,106 92,100",shade,.7),
        P("96,94 108,92 108,99 96,100","#F2EAD3"),E(105,95.5,2.8,3,INK),E(104,94.5,.9,.9,"#FFFFFF")]
    if W: s+=[P("96,86 112,86 112,91 98,91","#2B1A12"),P("108,112 128,116 120,126 108,134 98,128 104,114","#2B1A12"),P("112,108 130,108 126,114 112,114","#2B1A12")]
    else: s+=[P("94,84 114,84 112,90 96,92","#4A3A2E"),P("110,108 132,110 128,117 110,117","#5A544A"),L("108,76 114,98",shade,2,.7)]
    if W: s+=[P("82,66 88,38 120,38 124,66",VN),SH("108,38 120,38 124,66 108,66",.34),P("78,62 128,62 128,72 80,72",INK),
              f'<path d="M92,44 Q58,14 62,62" fill="none" stroke="{AM}" stroke-width="5" stroke-linecap="round"/>',f'<path d="M90,46 Q64,24 66,56" fill="none" stroke="#FFD27A" stroke-width="1.6"/>',E(98,50,4.5,4.5,AM)]
    else: s+=[P("84,64 86,14 122,14 124,64","#14211F"),SH("108,14 122,14 124,64 108,64",.4),P("84,48 124,48 124,58 84,58",AM),P("62,62 140,62 130,74 72,74",INK)]
    s.append(L("84,70 82,98",AM,1.8,.6))
    return s
# Padrões (desenho do tecido) e filtros (um material para cada coisa)
DEFS=('<defs><pattern id="quilt" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0L12 12M12 0L0 12" stroke="#0E1A1A" stroke-width=".9" opacity=".75"/><circle cx="6" cy="6" r="1.3" fill="#F4A83D" opacity=".7"/></pattern>'
'<pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 2H4M2 0V4" stroke="#0E1A1A" stroke-width=".8" opacity=".6"/></pattern>'
'<pattern id="wool" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L3 0M3 6L6 0M1 3L2 2" stroke="#0E1A1A" stroke-width="1" opacity=".6"/><path d="M4 5L5 3" stroke="#F4D8A8" stroke-width=".9" opacity=".5"/></pattern>'
'<pattern id="leather" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M1 4Q6 1 11 5T17 3M2 12Q8 9 12 13T18 11M5 17Q9 15 13 17" fill="none" stroke="#000" stroke-width="1" opacity=".75"/></pattern>'
'<pattern id="pores" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#7A3A22" opacity=".7"/><circle cx="5.5" cy="5" r=".7" fill="#FFD0A0" opacity=".7"/></pattern>'
'<pattern id="stubble" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".5" fill="#4A4338" opacity=".7"/><circle cx="3" cy="3" r=".45" fill="#4A4338" opacity=".6"/></pattern>'
'<filter id="f_skin" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale=".9" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="66"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.12" result="m"/><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="9" result="b"/><feColorMatrix in="b" type="matrix" values="0 0 0 0 .78 0 0 0 0 .3 0 0 0 0 .24 0 0 0 .7 -.18" result="bl"/><feComposite in="bl" in2="SourceAlpha" operator="in" result="bc"/><feMerge><feMergeNode in="m"/><feMergeNode in="bc"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>'
'<filter id="f_cloth" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9 .14" numOctaves="2" seed="3" result="w"/><feTurbulence type="fractalNoise" baseFrequency=".14 .9" numOctaves="2" seed="6" result="f"/><feComposite in="w" in2="f" operator="arithmetic" k2=".5" k3=".5" result="t"/><feDiffuseLighting in="t" surfaceScale="2.4" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.3" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>'
'<filter id="f_felt" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="4" seed="2" result="n"/><feDiffuseLighting in="n" surfaceScale="1.1" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="62"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.2" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>'
'<filter id="f_lace" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="8" result="n"/><feDiffuseLighting in="n" surfaceScale="2.4" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="52"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.35" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>'
'<filter id="f_leather" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="turbulence" baseFrequency=".16" numOctaves="3" seed="5" result="n"/><feDiffuseLighting in="n" surfaceScale="4" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="55"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.4" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>'
'<filter id="f_hair" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9 .04" numOctaves="2" seed="7" result="n"/><feDiffuseLighting in="n" surfaceScale="2" lighting-color="#fff" result="l"><feDistantLight azimuth="200" elevation="58"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1.5" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>'
'<filter id="f_metal" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="bl"/><feSpecularLighting in="bl" surfaceScale="4" specularConstant="1.1" specularExponent="22" lighting-color="#FFF4D0" result="sp"><feDistantLight azimuth="225" elevation="48"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="sc"/><feComposite in="SourceGraphic" in2="sc" operator="arithmetic" k2="1" k3="1" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in"/></filter></defs>')
# Qual material cada cor representa
CLS={"skin":("#F0A56B","#E09560","#B5623F","#A8553A","#FFC08A","#FFD0A0"),"cloth":("#123C3A","#8A4B2D","#2A8C84","#6A3820","#2A1C16","#3A2418"),
 "felt":("#14211F","#2A3A38"),"lace":("#A9D4BE",),"leather":("#0E1A1A","#1A100C"),"metal":("#F4A83D","#FFD27A"),"hair":("#2B1A12","#4A3A2E","#5A544A","#6A4A34")}
FIL={c.lower():"f_"+k for k,v in CLS.items() for c in v}
def material(markup):
    def rep(m):
        t=m.group(0)
        f=re.search(r'fill="(#[0-9A-Fa-f]{6})"',t)
        if not f: return t
        c=f.group(1).lower()
        if c=="#0e1a1a" and 'opacity=' in t: return t
        n=FIL.get(c)
        return t[:-2]+f' filter="url(#{n})"/>' if n else t
    return re.sub(r'<(?:polygon|ellipse|circle|rect)\b[^>]*/>',rep,markup)
def svg(parts,vb="0 0 200 400",w=None,h=None,extra=""):
    wh=f' width="{w}" height="{h}"' if w else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{wh}{extra}>'+DEFS+material("".join(parts))+'</svg>'
def eyes(k):
    W=k=="w";skin=PE if W else "#E09560";shade="#B5623F" if W else "#A8553A"
    s=[f'<rect width="400" height="140" fill="{skin}"/>',P("200,0 400,0 400,140 214,140",shade,.5),P("0,0 60,0 0,60","#FFC08A",.3)]
    s+=[P("190,40 210,40 224,110 176,110",shade,.55),P("196,40 206,40 200,100 192,100","#FFD0A0",.4)]
    for cx,sg in ((110,-1),(290,1)):
        s+=[P(f"{cx-46},68 {cx},52 {cx+46},68 {cx},86","#F2EAD3"),E(cx+sg*4,69,15,16,"#4A2E1A" if W else "#2F4A44"),E(cx+sg*4,69,8,9,INK),E(cx+sg*4-4,63,3.5,3.5,"#FFFFFF"),
            f'<path d="M{cx-46},68 Q{cx},46 {cx+46},68" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>',f'<path d="M{cx-44},71 Q{cx},92 {cx+44},71" fill="none" stroke="{shade}" stroke-width="2.5"/>']
    br="#2B1A12" if W else "#4A3A2E";ty=28 if W else 36
    s+=[P(f"58,{ty+12} 150,{ty-6} 154,{ty+4} 60,{ty+24}",br),P(f"250,{ty-6} 342,{ty+12} 340,{ty+24} 246,{ty+4}",br)]
    if not W: s+=[L("178,30 184,54",shade,3,.9),L("222,30 216,54",shade,3,.9),L("326,20 346,90",shade,2.5,.7)]
    return svg(s,"0 0 400 140")
if __name__=="__main__":
    import os
    os.makedirs("svg",exist_ok=True)
    for k,n in (("w","john_white"),("c","capitao")):
        open(f"svg/{n}_frente.svg","w").write(svg(front(k)))
        open(f"svg/{n}_lado.svg","w").write(svg(side(k)))
        open(f"svg/{n}_olhos.svg","w").write(eyes(k))
        for e in EXP[k]: open(f"svg/{n}_exp_{e}.svg","w").write(svg(bust(k,e),"40 0 120 200"))
    print("svg/ gerada")
