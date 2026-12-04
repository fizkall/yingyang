"""Sayfa başına sosyal medya önizleme görselleri (1200x630). Çalıştır: python3 tools/og.py (önce fontlar /tmp/ttf'e çevrilmeli)"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from fontTools.ttLib import TTFont
import os, math, random
R='/tmp/ttf/'
def pair(base, size):
    fs=[]
    for sub in ('latin','latin-ext'):
        p=R+base.replace('{s}',sub)+'.ttf'
        fs.append((ImageFont.truetype(p,size), set(TTFont(p).getBestCmap().keys())))
    return fs
def draw_text(d, xy, text, fonts, fill, spacing=0):
    x,y=xy
    for ch in text:
        f=next((f for f,cm in fonts if ord(ch) in cm), fonts[0][0])
        d.text((x,y),ch,font=f,fill=fill)
        x+=f.getlength(ch)+spacing
    return x
def width(text,fonts,spacing=0):
    return sum(next((f for f,cm in fonts if ord(c) in cm),fonts[0][0]).getlength(c)+spacing for c in text)
W,H=1200,630
logo=Image.open('assets/img/logo-400-v2.png').convert('RGBA')
def make(name, eyebrow, title, script, sub, art=None):
    im=Image.new('RGB',(W,H),(5,5,5))
    g=Image.new('L',(W,H),0);gd=ImageDraw.Draw(g)
    gd.ellipse((760,40,1260,600),fill=120);g=g.filter(ImageFilter.GaussianBlur(120))
    red=Image.new('RGB',(W,H),(120,14,10));im=Image.composite(red,im,g)
    g2=Image.new('L',(W,H),0);ImageDraw.Draw(g2).ellipse((-300,380,500,900),fill=60);g2=g2.filter(ImageFilter.GaussianBlur(140))
    im=Image.composite(Image.new('RGB',(W,H),(60,52,44)),im,g2)
    rnd=random.Random(name);d=ImageDraw.Draw(im)
    for _ in range(140):
        x=rnd.randrange(W);y=rnd.randrange(H);a=rnd.randrange(40,140);d.point((x,y),fill=(a,a,a))
    if art:
        a=Image.open(art).convert('RGB');s=max(470/a.height,420/a.width);a=a.resize((int(a.width*s),int(a.height*s)));
        a=a.crop(((a.width-420)//2,(a.height-470)//2,(a.width-420)//2+420,(a.height-470)//2+470))
        m=Image.new('L',a.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,419,469),28,fill=255)
        im.paste(a,(730,80),m);ImageDraw.Draw(im).rounded_rectangle((730,80,1149,549),28,outline=(80,70,60),width=2)
    else:
        L=logo.resize((400,400),Image.LANCZOS);glow=Image.new('L',(W,H),0);ImageDraw.Draw(glow).ellipse((760,115,1160,515),fill=255);glow=glow.filter(ImageFilter.GaussianBlur(40))
        im=Image.composite(Image.new('RGB',(W,H),(40,10,8)),im,glow.point(lambda v:v//2));m=Image.new('L',(400,400),0);ImageDraw.Draw(m).ellipse((2,2,397,397),fill=255);im.paste(L.convert('RGB'),(760,115),m);ImageDraw.Draw(im).ellipse((758,113,1161,516),outline=(90,40,34),width=3)
    d=ImageDraw.Draw(im)
    ey=pair('ibm-plex-sans-{s}-500-normal',22);draw_text(d,(80,92),eyebrow.upper(),ey,(217,27,20),spacing=5)
    d.line((80,138,140,138),fill=(217,27,20),width=3)
    tf=pair('cormorant-garamond-{s}-600-normal',104 if len(title)<12 else 84)
    y=170;lines=title.split('\n')
    for ln in lines:
        draw_text(d,(76,y),ln,tf,(243,230,200));y+=tf[0][0].size*1.02
    if script:
        sf=pair('great-vibes-{s}-400-normal',96);draw_text(d,(96,y-30),script,sf,(217,27,20));y+=70
    pf=pair('ibm-plex-sans-{s}-400-normal' if os.path.exists(R+'ibm-plex-sans-latin-400-normal.ttf') else 'ibm-plex-sans-{s}-500-normal',27)
    # alt metni sar
    words=sub.split();line='';yy=max(y+28,400)
    for w in words:
        t=(line+' '+w).strip()
        if width(t,pf)>600:draw_text(d,(80,yy),line,pf,(200,190,170));yy+=40;line=w
        else:line=t
    if line:draw_text(d,(80,yy),line,pf,(200,190,170))
    ft=pair('ibm-plex-sans-{s}-500-normal',21);draw_text(d,(80,560),'yvycal.online',ft,(243,230,200),spacing=2)
    draw_text(d,(80+width('yvycal.online',ft,2)+18,560),'·  YVYÇAL\'27',ft,(140,130,115),spacing=2)
    im.save(f'assets/img/og/{name}.jpg',quality=88,optimize=True,progressive=True)
P=[('komiteler','Komiteler','Beş komite,','iki kriz','Kriminoloji, Psikoloji, Teoloji ve Felsefe, Sanat ve Edebiyat, Tarih; Odyssey ve Hannibal kriz simülasyonları.',None),
('ekip-basvuru','Ekip başvuruları açık','Ekibe','katıl','Akademi, IT, PR, Press, Saha ve Güvenlik, Finans, İnsan Kaynakları. Departmanını seç, başvur.',None),
('delege','Delege başvurusu','Delege','başvurusu','Komiteni seç, zıtlıkların uyumunu birlikte tartışalım.',None),
('moderator','Akademi','Moderatör','başvurusu','Yin ve Yang Çalıştayı 2027 Akademi kadrosuna katıl.',None),
('akas','Akademi','AKAS','başvurusu','Yin ve Yang Çalıştayı 2027 Akademi kadrosuna katıl.',None),
('agac','Noel Ağacı','Noel ağacımı','süsle','Ağacını oluştur, linkini paylaş; arkadaşların süs ve mesaj bıraksın. Mesajlar 1 Ocak 2027\'de açılır.',None),
('oyun','Oyun · Taiji','Taiji',None,'Işık ile gölgenin kovalamacası. 8 bölüm, başarımlar ve liderlik tablosu; tarayıcıda, kurulumsuz.','assets/img/oyun-taiji.webp'),
('ekip','Ekip & Takvim','Ekibimiz',None,'Yin ve Yang Çalıştayı 2027 organizasyon kadrosu ve özel günler takvimi.',None),
('fotograflar','Fotoğraflar','Anılar',None,'Etkinlik fotoğrafları; filtrele ya da yüz eşleştirmeyle kendi karelerini bul.',None),
('kimlik','Dijital kimlik','Kimliğim',None,'Yin ve Yang Çalıştayı dijital kimlik kartı ve 8 haneli Yin-Yang kodu.',None)]
if __name__=='__main__':
    for p in P: make(*p)
    print('ok',len(P))
