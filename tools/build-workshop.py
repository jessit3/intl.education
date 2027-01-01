"""Builds workshop.html and one page per project from workshop.json.
Run from the repo root: python3 tools/build-workshop.py
The header, menu and footer are copied from free-quests.html, so they always match the site."""
import json,re,html,datetime,os
V='20270106'
D=json.load(open('workshop.json'));S=D['stages'];P=D['projects'];e=lambda t:html.escape(t,quote=True)
T=open('free-quests.html').read().replace(' aria-current="page"','')
TOP=T[T.index('<header class="top">'):T.index('<main>')];FOOT=T[T.index('</main>')+7:]
when=datetime.date.fromisoformat(D['updated']);WHEN=f'{when:%B} {when.day}, {when.year}'
from PIL import Image
size=lambda f:Image.open('img/workshop/'+f).size
def head(url,title,desc,img,ld):
    h=T[:T.index('</head>')]
    h=re.sub(r'<script type="application/ld\+json">.*?</script>\n?','',h,flags=re.S)
    h=re.sub(r'<title>.*?</title>',lambda m:f'<title>{e(title)}</title>',h)
    for k,v in (('name="description"',desc),('property="og:title"',title.split(' | ')[0]),('property="og:description"',desc),('property="og:url"',url)):
        h=re.sub(rf'(<meta {re.escape(k)} content=")[^"]*',lambda m:m.group(1)+e(v),h)
    h=re.sub(r'(<link rel="canonical" href=")[^"]*',lambda m:m.group(1)+url,h)
    return h+f'<link rel="stylesheet" href="workshop.css?v={V}">\n<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@graph":ld},ensure_ascii=False)}</script>\n</head>\n<body>\n'
def shot(p,i,lazy=True):
    f,alt,cap=p['shots'][i];w,h=size(f)
    return f'<figure class="ws-shot{" ws-phone" if p.get("phone") else ""}"><div><img src="img/workshop/{f}" width="{w}" height="{h}" alt="{e(alt)}"{" loading=lazy" if lazy else ""}></div><figcaption>{e(cap)}</figcaption></figure>'
def stage(p):
    n=S.index(p['stage'])
    return f'<p class="sr-only">Stage now: {p["stage"]}.</p>'+'<ol class="ws-stage" aria-label="How far along it is">'+''.join(f'<li class="{"done" if i<n else "on" if i==n else ""}"{" aria-current=step" if i==n else ""}>{s}</li>' for i,s in enumerate(S))+'</ol>'
def mail(p):
    from urllib.parse import quote
    return f'mailto:hello@intl.education?subject={quote(p["subject"])}&amp;body={quote("Hi Jess and James,"+chr(10)*2+"I’d like to hear more about "+p["name"]+"."+chr(10)*2+"My name: ")}'
ORG={"@id":"https://intl.education/#org"};B='https://intl.education/'
for p in P:
    url=B+p['id'];img=B+'img/workshop/'+p['shots'][0][0]
    ld=[{"@type":"WebPage","name":p['title'].split(' | ')[0],"url":url,"description":p['desc'],"dateModified":D['updated'],"image":img,"publisher":ORG},
        {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"In the workshop","item":B+"workshop"},{"@type":"ListItem","position":2,"name":p['name'],"item":url}]}]
    road=''.join(f'<section class="r-{k}"><h3>{t}</h3><ul>{"".join(f"<li>{e(x)}</li>" for x in p[k])}</ul></section>' for k,t in (('now','Now'),('next','Next'),('later','Later')))
    others=''.join(f'<a href="{o["id"]}">{e(o["name"])}</a>' for o in P if o is not p)
    body=f'''<main class="ws">
<section class="section ws-hero{" ws-tall" if p.get("phone") else ""}"><div class="wrap"><div><p class="ws-crumb"><a href="workshop">In the workshop</a></p><h1>{e(p["name"])}</h1><p class="ws-line">{e(p["line"])}</p><p class="lead">{e(p["about"])}</p>{stage(p)}<div class="btn-row"><a class="btn btn-primary" href="{mail(p)}">{e(p["cta"])}</a></div><p class="ws-mail">Opens an email to hello@intl.education.</p></div>{shot(p,0,False)}</div></section>
<section class="section ws-look"><div class="wrap{" one" if len(p["shots"])<2 else ""}"><div><h2>A quick look</h2><dl>{"".join(f"<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>" for a,b in p["glimpses"])}</dl></div>{shot(p,1) if len(p["shots"])>1 else ""}</div></section>
<section class="section ws-road"><div class="wrap"><h2>Where it’s heading</h2><div class="ws-path">{road}</div><p class="ws-when">Updated <time datetime="{D["updated"]}">{WHEN}</time>. Plans change when families tell us something useful.</p></div></section>
<section class="section ws-more"><div class="wrap"><h2>Also in the workshop</h2><p>{others}</p></div></section>
</main>'''
    open(p['id']+'.html','w').write(head(url,p['title'],p['desc'],img,ld)+TOP+body+FOOT)
title='In the workshop: the apps and games we’re building for young people | INTL Edu'
desc='See what INTL Education is building: My Spark, Meridia, Rebels Path and Rebel Reader. Screenshots, honest status and what comes next.'
ld=[{"@type":"CollectionPage","name":"In the workshop","url":B+"workshop","description":desc,"dateModified":D['updated'],"publisher":ORG},{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"name":p['name'],"url":B+p['id']} for i,p in enumerate(P)]}]
rows=''.join(f'<article><a class="ws-pic" href="{p["id"]}" tabindex="-1" aria-hidden="true">{shot(p,0,i>0).split("<figcaption>")[0].replace(" alt=\""+e(p["shots"][0][1])+"\""," alt=\"\"")}</figure></a><div><h2><a href="{p["id"]}">{e(p["name"])}</a></h2><p class="ws-line">{e(p["line"])}</p><p>{e(p["about"])}</p>{stage(p)}<p class="ws-nx"><strong>Next:</strong> {e(p["next"][0])}</p><a class="btn btn-ghost" href="{p["id"]}">Look inside {e(p["name"])}</a></div></article>' for i,p in enumerate(P))
body=f'''<main class="ws">
<section class="section ws-intro"><div class="wrap"><h1>In the workshop</h1><p class="lead">These aren’t finished. That’s why we’re showing you. Have a look at what we’re making, how far along it is and where you could help.</p><p class="ws-when">Updated <time datetime="{D["updated"]}">{WHEN}</time>.</p></div></section>
<section class="wrap ws-list">{rows}</section>
<section class="section closing"><div class="wrap"><div><h2>Want to try something early?</h2><p>Tell us your child’s age range and what they love. We’ll say honestly if there’s something ready for them.</p></div><div class="btn-row"><a class="btn btn-light" href="mailto:hello@intl.education?subject=I%27d%20like%20to%20try%20something%20early">Email us</a></div></div></section>
</main>'''
open('workshop.html','w').write(head(B+'workshop',title,desc,'',ld)+TOP+body+FOOT)
print('built',[p['id'] for p in P],'and workshop')
