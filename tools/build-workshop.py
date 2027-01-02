"""Builds workshop.html and one page per project from workshop.json.
Run from the repo root: python3 tools/build-workshop.py
The header, menu and footer are copied from free-quests.html, so they always match the site."""
import json,re,html,datetime,os
V='20270107'
D=json.load(open('workshop.json'));S=D['stages'];P=D['projects'];e=lambda t:html.escape(t,quote=True)
T=open('free-quests.html').read().replace(' aria-current="page"','')
TOP=T[T.index('<header class="top">'):T.index('<main>')];FOOT=T[T.index('</main>')+7:]
when=datetime.date.fromisoformat(D['updated']);WHEN=f'{when:%B} {when.day}, {when.year}'
from PIL import Image
size=lambda f:Image.open('img/workshop/'+f).size
def head(url,title,desc,img,ld):
    h=T[:T.index('</head>')]
    h=h.replace('<script defer src="interest.js','<script defer src="interest.js')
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
FORM='https://api.leadconnectorhq.com/widget/form/FJNFQ6dNIrrAwG1afjKL?intl_interest='
def ask(k,text,about,cls='btn btn-primary'):
    from urllib.parse import quote
    return f'<a class="{cls}" href="{FORM}{quote(k)}" target="_blank" rel="noopener" data-interest="{e(k)}" data-about="{e(about)}">{e(text)}</a>'
SKILLS=[('Storytelling','Reading, writing, telling'),('Money sense','Earning, saving, choosing'),('People sense','Feelings and teamwork'),('AI and digital','Using tools wisely')]
def keep(h='Which skill should we write to you about?',p='Pick one. We’ll write when there’s something new to try, and send you our newsletter too.'):
    return f'<section class="section keep" id="keep"><div class="wrap"><h2>{h}</h2><p class="lead">{p}</p><div class="keep-row">'+''.join(ask(k,'§',k,'').replace('class="" ','').replace('§',f'{k}<small>{s}</small>') for k,s in SKILLS)+'</div></div></section>'
ORG={"@id":"https://intl.education/#org"};B='https://intl.education/'
for p in P:
    url=B+p['id'];img=B+'img/workshop/'+p['shots'][0][0]
    ld=[{"@type":"WebPage","name":p['title'].split(' | ')[0],"url":url,"description":p['desc'],"dateModified":D['updated'],"image":img,"publisher":ORG},
        {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"In the workshop","item":B+"workshop"},{"@type":"ListItem","position":2,"name":p['name'],"item":url}]}]
    road=''.join(f'<section class="r-{k}"><h3>{t}</h3><ul>{"".join(f"<li>{e(x)}</li>" for x in p[k])}</ul></section>' for k,t in (('now','Now'),('next','Next'),('later','Later')))
    others=''.join(f'<a href="{o["id"]}">{e(o["name"])}</a>' for o in P if o is not p)
    body=f'''<main class="ws">
<section class="section ws-hero{" ws-tall" if p.get("phone") else ""}"><div class="wrap"><div><p class="ws-crumb"><a href="workshop">In the workshop</a></p><h1>{e(p["name"])}</h1><p class="ws-line">{e(p["line"])}</p><p class="lead">{e(p["about"])}</p>{stage(p)}<div class="btn-row">{ask(p["interest"],p["cta"],p["name"])}</div><p class="ws-mail">Just your first name and email. Unsubscribe any time.</p></div>{shot(p,0,False)}</div></section>
<section class="section ws-look"><div class="wrap{" one" if len(p["shots"])<2 else ""}"><div><h2>A quick look</h2><dl>{"".join(f"<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>" for a,b in p["glimpses"])}</dl></div>{shot(p,1) if len(p["shots"])>1 else ""}</div></section>
<section class="section ws-road"><div class="wrap"><h2>Where it’s heading</h2><div class="ws-path">{road}</div><p class="ws-when">Updated <time datetime="{D["updated"]}">{WHEN}</time>. Plans change when families tell us something useful.</p></div></section>
<section class="section closing ws-join"><div class="wrap"><div><h2>Want to be first to try it?</h2><p>{e(p["who"])}. Join the list and we’ll write when there’s something to see.</p></div><div class="btn-row">{ask(p["interest"],p["cta"],p["name"],"btn btn-light")}</div></div></section>
<section class="section ws-more"><div class="wrap"><h2>Also in the workshop</h2><p>{others}</p></div></section>
</main>'''
    open(p['id']+'.html','w').write(head(url,p['title'],p['desc'],img,ld)+TOP+body+FOOT)
title='In the workshop: the apps and games we’re building for young people | INTL Edu'
desc='See what INTL Education is building: My Spark, Meridia, Rebels Path and Would Not Be Read. Screenshots, honest status and what comes next.'
ld=[{"@type":"CollectionPage","name":"In the workshop","url":B+"workshop","description":desc,"dateModified":D['updated'],"publisher":ORG},{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"name":p['name'],"url":B+p['id']} for i,p in enumerate(P)]}]
rows=''.join(f'<article><a class="ws-pic" href="{p["id"]}" tabindex="-1" aria-hidden="true">{shot(p,0,i>0).split("<figcaption>")[0].replace(" alt=\""+e(p["shots"][0][1])+"\""," alt=\"\"")}</figure></a><div><h2><a href="{p["id"]}">{e(p["name"])}</a></h2><p class="ws-line">{e(p["line"])}</p><p>{e(p["about"])}</p>{stage(p)}<p class="ws-nx"><strong>Next:</strong> {e(p["next"][0])}</p><a class="btn btn-ghost" href="{p["id"]}">Look inside {e(p["name"])}</a></div></article>' for i,p in enumerate(P))
body=f'''<main class="ws">
<section class="section ws-intro"><div class="wrap"><h1>In the workshop</h1><p class="lead">These aren’t finished. That’s why we’re showing you. Have a look at what we’re making, how far along it is and where you could help.</p><p class="ws-when">Updated <time datetime="{D["updated"]}">{WHEN}</time>.</p></div></section>
<section class="wrap ws-list">{rows}</section>
<section class="section ws-made"><div class="wrap"><div><h2>Or build one yourself</h2><p class="lead">We’re planning an evening for parents and carers: make a learning game for your own child, around the things they love.</p><div class="btn-row"><a class="btn btn-primary" href="made-for-one">See Made for One</a></div></div><a href="made-for-one" tabindex="-1" aria-hidden="true"><img src="img/workshop/leo-map.webp" width="1100" height="700" alt="" loading="lazy"></a></div></section>
{keep()}
</main>'''
open('workshop.html','w').write(head(B+'workshop',title,desc,'',ld)+TOP+body+FOOT)
# ---------- Made for One: the parent evening ----------
faq=[('Do I need to know how to code?','No. You describe what your child loves, and an AI tool writes the code. You decide what’s good and what needs changing.'),
('What will I leave with?','A first version of a game or activity made for your own child, and the prompts to keep improving it.'),
('What do I need?','A laptop, an evening and a few things you know about your child. Before you book, we’ll tell you which tool we’re using and whether it costs anything.'),
('Can my child join in?','This one is for grown-ups. The best next step is to hand it over and let them tell you what’s wrong with it.'),
('Does AI get things wrong?','Yes, so we show you how to check the answers before your child sees them, and what never to type in about a child.')]
mt='Made for One: make a learning game for your own child | INTL Edu'
md='An online evening for parents and carers. Make a learning game around what your own child loves, with no coding. See the math game Leo plays, and join the list for the first date.'
ld=[{"@type":"WebPage","name":"Made for One","url":B+"made-for-one","description":md,"dateModified":D['updated'],"image":B+"img/workshop/leo-map.webp","publisher":ORG},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]}]
body=f'''<main class="ws">
<section class="section ws-hero"><div class="wrap"><div><h1>Made for One</h1><p class="ws-line">Make a learning game for your own child, in one evening.</p><p class="lead">You bring what they can’t stop talking about. We’ll show you how to turn it into something they’ll want to play. No coding.</p><div class="btn-row">{ask("Made for One","Tell me the first date","Made for One")}</div><p class="ws-mail">For parents and carers. Online. First date coming soon.</p></div><figure class="ws-shot"><div><video controls muted playsinline loop preload="none" poster="img/workshop/leo-map.webp" width="1120" height="700" aria-label="A short silent clip of a math game with an ocean map, followed by a question about tens and hundreds"><source src="img/workshop/leo-app.mp4" type="video/mp4"></video></div><figcaption>The math game we made for Leo. Press play to look around.</figcaption></figure></div></section>
<section class="section ws-look"><div class="wrap"><div><h2>It started with one kid</h2><p class="lead">Our son Leo loves retro games, bricks and anything that lives in the sea. So his math lives at the bottom of the ocean, and he chooses where to dive.</p><p>It began as one message describing him: what he loves, what he’s learning and how he likes to play. Yours might be horses, trains or a bakery run by dragons.</p></div><figure class="ws-shot"><div><img src="img/workshop/leo-question.webp" width="1100" height="700" alt="A place value question from the game: adding 10 changes which digit, ones, tens or hundreds?" loading="lazy"></div><figcaption>It breaks a bigger problem into small steps.</figcaption></figure></div></section>
<section class="section ws-road"><div class="wrap"><h2>What we’ll do together</h2><div class="ws-path"><section class="r-now"><h3>Describe them</h3><ul><li>Write down what they love, and the one thing they’re stuck on.</li></ul></section><section class="r-next"><h3>Build it</h3><ul><li>Turn that into a prompt, make a first version and change what you don’t like.</li></ul></section><section class="r-later"><h3>Hand it over</h3><ul><li>Check the answers, send it to their tablet and watch what they do.</li></ul></section></div></div></section>
<section class="section faq"><div class="wrap"><h2>Good questions</h2>{"".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q,a in faq)}</div></section>
<section class="section closing"><div class="wrap"><div><h2>What would you make for yours?</h2><p>Join the list and you’ll hear the first date before anyone else.</p></div><div class="btn-row">{ask("Made for One","Tell me the first date","Made for One","btn btn-light")}</div></div></section>
</main>'''
open('made-for-one.html','w').write(head(B+'made-for-one',mt,md,'',ld)+TOP+body+FOOT)
# ---------- Back a rebel: sponsors and small businesses ----------
STRIPE='https://buy.stripe.com/28og0h59Yaji85WdQQ';CAL='https://calendar.app.google/jk6JABskxqexEBgn8'
bt='Back a rebel: sponsor a young person’s first real project | INTL Edu'
bd='For small businesses and people who do things their own way. Fund a place, lend your time or introduce us, and help a teen launch a real project.'
ld=[{"@type":"WebPage","name":"Back a rebel","url":B+"back-a-rebel","description":bd,"dateModified":D['updated'],"publisher":ORG}]
signs=['You asked “but why?” one time too many, and somebody sighed.','You were told that’s not how it’s done. You did it anyway, and you were kind about it.','You’d hire the kid with the odd project over the one with the perfect report.','Your business has a strange little story behind it, and it’s the bit people love.']
body=f'''<main class="ws bk">
<section class="section bk-hero"><div class="wrap"><h1>Somebody once said yes to you</h1><p class="ws-line">Before you’d earned it. Before it made sense.</p><p class="lead">A teacher, an aunt, the first person who gave you a job. Right now there’s a teenager with an idea and nobody to say yes to it. You could be the one who does.</p><div class="btn-row"><a class="btn btn-primary" href="{STRIPE}" target="_blank" rel="noopener">Fund a place</a>{ask("Partnerships","Keep me posted","Back a rebel","btn btn-ghost")}</div></div></section>
<section class="section bk-signs"><div class="wrap"><h2>You might be one of us</h2><ul>{"".join(f"<li>{s}</li>" for s in signs)}</ul><p class="lead">We call that a respectful rebel: someone who questions how things are done because they care about the people it touches. We’re raising more of them.</p></div></section>
<section class="section ws-road"><div class="wrap"><h2>What your yes turns into</h2><p class="lead">One full place in Respectful Rebels is £197. That’s twelve weeks for one teen, aged 13 to 17.</p><div class="ws-path"><section class="r-now"><h3>“I don’t know”</h3><ul><li>They name what they’re good at and choose a project that matters to them.</li></ul></section><section class="r-next"><h3>“What if I…”</h3><ul><li>They plan it, budget it and build it, with other teens alongside.</li></ul></section><section class="r-later"><h3>“Look what I built”</h3><ul><li>They launch it, and keep a portfolio that proves it.</li></ul></section></div></div></section>
<section class="section bk-ways"><div class="wrap"><h2>Pick your kind of yes</h2><dl><div><dt>Fund a place</dt><dd>Give any amount through Stripe. £197 covers one teen.</dd><dd><a href="{STRIPE}" target="_blank" rel="noopener">Give through Stripe</a></dd></div><div><dt>Back a group</dt><dd>Your business funds several places, and your people can listen to the final pitches.</dd><dd><a href="{CAL}" target="_blank" rel="noopener">Book a chat</a></dd></div><div><dt>Lend an hour</dt><dd>Tell a small group how you really got here. We background-check everyone first.</dd><dd><a href="./?go=story" data-compass="story">Share your story</a></dd></div><div><dt>Open a door</dt><dd>You know another business like yours. Introduce us.</dd><dd><a href="./?go=door" data-compass="door">Make an introduction</a></dd></div></dl><p class="ws-mail">INTL Education is a Community Interest Company, not a charity, so we can’t claim Gift Aid. We only share a young person’s work with their family’s permission.</p></div></section>
<section class="section closing"><div class="wrap"><div><h2>Who said yes to you?</h2><p>Tell us when you write. It’s our favorite question.</p></div><div class="btn-row">{ask("Partnerships","I’d like to back a rebel","Back a rebel","btn btn-light")}<a class="btn btn-light" href="{CAL}" target="_blank" rel="noopener">Book a chat</a></div></div></section>
</main>'''
open('back-a-rebel.html','w').write(head(B+'back-a-rebel',bt,bd,'',ld)+TOP+body+FOOT)
open('rebel-reader.html','w').write('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>This page has moved</title><meta name="robots" content="noindex"><link rel="canonical" href="https://intl.education/would-not-be-read"><meta http-equiv="refresh" content="0;url=would-not-be-read"></head><body><p>This page has moved to <a href="would-not-be-read">Would Not Be Read</a>.</p></body></html>')
print('built',[p['id'] for p in P],'and workshop')
