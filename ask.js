/* ============================================================
   "Ask the compass": the small helper at the bottom right.
   It is a simple guide, not an AI. It matches words in a question
   to the answers below and links to the right page. Nothing typed
   is saved or sent anywhere. To teach it something new, add a line
   to A: [words to listen for, answer, [[button, link], ...], forKids].
   Put a phrase in the words list with underscores: "how_much".
   Links that start with "go:" open the compass at that card.
   ============================================================ */
(function(){
var KIDS=document.body.hasAttribute('data-kids'),BASE=window.COMPASS_DEMO?'https://intl.education/':'',CALL='https://calendar.app.google/jk6JABskxqexEBgn8',RR=['See Respectful Rebels','respectful-rebels'];
var A=[
['respectful rebels cohort teen teenager program programme course twelve_weeks 12_week rr 13 14 15 16 17','Respectful Rebels is our 12-week online program for ages 13 to 17. Teens plan and launch a real project of their own, with live calls and peers around the world.',[RR],1],
['when start starts date begin begins january next_cohort join_now deadline','The next Respectful Rebels group starts Friday, January 15, 2027, and runs for 12 weeks.',[RR]],
['cost price much fee pay payment afford expensive pounds dollars instalment installment how_much','Respectful Rebels is £197, or 3 payments of £69. In US dollars, it’s $250, or 3 of $90. Worldschooling Quest and the quest cards are free. ',[RR,['Get a free quest','go:quest:words']]],
['scholarship sponsored bursary cant_afford can’t_afford free_place discount low_income financial_help','There are a limited number of sponsored places if cost is a barrier. You can apply on the program page.',[['Sponsored places','respectful-rebels#sponsored']]],
['refund trial cancel money_back change_mind','Respectful Rebels has a 14-day trial. Email us by Friday, January 29 for a refund, minus a £50 setup fee for accounts and tech tools.',[RR,['Read the terms','legal']]],
['time hours commitment busy week schedule how_long alongside','Respectful Rebels takes a few hours a week, mostly at their own pace, so it fits alongside school or home education.',[RR]],
['idea no_idea project stuck what_project dont_know_what','That’s fine! Plenty of people start without an idea. The free Project Finder takes about three minutes.',[['Find a project','go:finder']],1],
['safe safety safeguarding background dbs checked online_safety moderated secure','We use secure, monitored platforms, and young people only work with background-checked adults. Peer interviews are supervised.',[RR,['Privacy','privacy']]],
['exam exams gcse sat grades test tutor tutoring homework','We’re not exam prep or tutoring. If an exam result is your main goal, we’re probably not the right fit. What we build is thinking, planning and confidence.',[['See what we do','go:parent']]],
['council ikc kids_council vote voting international_kids','The International Kids’ Council is where 7 to 17-year-olds lead projects and vote on real money. It isn’t taking new members right now.',[['About the Council','ikc'],['Tell me if it reopens','go:ikc']],1],
['one_to_one 1:1 one-to-one tutor bespoke personalized personalised individual plan support mentor_my','Our 1:1 support builds learning around one child. Places are very limited, and it needs three months at least. The info sheet has the details and prices.',[['About 1:1','1to1support'],['Download the info sheet','info/1to1-info.pdf']]],
['neurodivergent adhd autism autistic dyslexia dyslexic send sen gifted 2e twice_exceptional asd','Yes, we work with gifted, 2E and neurodivergent learners, and we plan around how your child thinks. Respectful Rebels suits teens who want room to do things their own way.',[RR,['Free quests','free-quests']]],
['book handbook amazon kindle ebook buy_book tyerman rebels_handbook read_about','The Rebels’ Handbook has nine quests for quietly curious tweens and teens. It comes in print, Kindle and eBook.',[['See the Handbook','rebels-handbook']],1],
['reader reading reluctant hates_reading wont_read won’t_read literacy writing words story stories book_for','For someone who’d rather not read, start with a story quest where they choose the route. It takes about 20 minutes.',[['Get the story quest','go:quest:words'],['Reluctant readers','go:read']]],
['money financial finance budget saving pocket_money spend earn entrepreneur business_skills','Try the one-pound problem: a free 20-minute money quest. Teens can go further in Respectful Rebels, where they budget like a founder.',[['Get the money quest','go:quest:money'],['More on money','go:mind']]],
['ai chatgpt gemini robot technology digital coding code vibe computer','Try our free quest, Catch the Robot Out. It’s about spotting what an AI gets wrong. Teens also use AI tools to build their own idea in Respectful Rebels.',[['Get the AI quest','go:quest:tech'],['More on AI','go:future']]],
['feelings emotion emotional anxious anxiety worry worried confidence confident shy friends lonely resilience angry sad','Try The Weather Inside, a free quest for putting feelings into words. It’s a conversation starter, not medical help. If worries stick around, your doctor is a good person to talk with.',[['Get the feelings quest','go:quest:heart']]],
['sdg sdgs global_goals climate environment planet change_world charity_project sustainability','Young people pick a Global Goal they care about and build a real project around it.',[['How it works','go:sdg']]],
['free freebie download printable worksheet quest card puzzle try sample activity','Here are four free quest cards: storytelling, money, feelings and AI. There’s also the Option C Diner, which has free puzzles.',[['Story','go:quest:words'],['Money','go:quest:money'],['Feelings','go:quest:heart'],['AI','go:quest:tech'],['About the quests','free-quests']]],
['diner puzzle puzzles game games option_c fun bored','The Option C Diner hides twelve puzzles around a retro diner. It’s free to play.',[['About the Diner','go:diner']],1],
['worldschool worldschooling homeschool homeschooling home_education home_educate unschool travel community families meet quest_community','Worldschooling Quest is our free community for adults: more than 1,100 families in 83 countries. You don’t need to be traveling to join.',[['See Worldschooling Quest','quest']]],
['younger age ages old 7 8 9 10 11 12 under_13 little primary elementary year_old','For ages 7 to 12, we have the free quests, The Rebels’ Handbook and Worldschooling Quest for you. Respectful Rebels starts at 13.',[['Find a good fit','go:parent'],['Free quests','go:quest:words']]],
['school teacher class classroom students learners pupils district headteacher group_of','We can bring the Respectful Rebels journey to your learners, planned around your calendar.',[['Book a chat',CALL],['Try a free quest','go:quest:tech']]],
['company business_partner corporate csr sponsor partner partnership brand employees benevity','Companies can fund places, mentor or judge pitches. You can also give through Benevity.',[['Back a rebel','back-a-rebel'],['Book a chat',CALL]]],
['foundation charity nonprofit ngo grant funder funding trust mudita','We design programs with charities and foundations. We already run a 12-week skills program with the Mudita Foundation.',[['Book a chat',CALL]]],
['donate donation give gift fund contribute','Thank you! A gift helps a young person lead a real project when cost is in the way.',[['Fund a place','go:cash']]],
['mentor volunteer volunteering help help_out my_time','We’d love that. Mentors join supervised group calls, and we background-check everyone first.',[['Be a mentor','go:time'],['Share your story','go:story']]],
['introduce introduction know_someone connect recommend refer','One hello can open a lot. Tell us who you have in mind.',[['Introduce us','go:door']]],
['leo leos lego bricks builds tin boredom','Leo’s Builds is run by our founders’ son, who turned his love of bricks into pocket-sized building tins.',[['About Leo’s Builds','go:leo']],1],
['spark chores my_spark value','My Spark helps children earn by making something useful. We’re testing it with a few families first.',[['See My Spark','my-spark']]],
['meridia money_game life_game financial_game simulation tycoon','Meridia is a money and life game for teens that we’re building now. An early version is playable.',[['See Meridia','meridia']]],
['rebels_path campfire_app project_app','Rebels Path is the app we’re building for Respectful Rebels: one quest a week, and a campfire that grows.',[['See Rebels Path','rebels-path']]],
['would_not_be_read could_not_be_read read_aloud accessibility easier_words dyslexia backpack interactive_story story_app reading_app offline offline_story screen_time tablet doom_scrolling choose_your_path','Would Not Be Read is an interactive campfire story we’re writing. It works with the internet off. Readers can pick easier or harder words, or have it read aloud.',[['See how it works','would-not-be-read'],['Get the story quest','go:quest:words']]],
['made_for_one progress_report weekly_email analytics parent_workshop make_a_game build_an_app own_app learning_game math_app maths_app vibe_coding make_my_own','Made for One is an online evening where parents and carers make a learning game for their own child. No coding. Leo’s version sends us a weekly email on what to work on next. The first date is coming soon.',[['See the game we made for Leo','made-for-one']]],
['newsletter email_list mailing_list updates keep_posted notify sign_up_for_news','Pick what you’d like to hear about and we’ll write when there’s news.',[['Choose a topic','workshop#keep']]],
['workshop building making apps app roadmap coming_soon coming_next new_app beta early_access try_early status','We’re building five things right now: Made for One, Would Not Be Read, Rebels Path, Meridia and My Spark. See screenshots and how far along each one is.',[['Look in the workshop','workshop']]],
['webinar recording replay watch video launch_event info_session youtube','You can watch our free Respectful Rebels webinar any time.',[['Watch the webinar','https://www.youtube.com/watch?v=eu3T61qEJuM'],RR]],
['who jess james founder founders team about cic company_number behind','We’re Jess and James, two educators who worldschool our own child. INTL Education is a UK Community Interest Company.',[['Read our story','about']],1],
['contact email call phone talk speak human person book_a_call message reach','You can write to hello@intl.education, or pick a time for a video call. Jess or James will answer.',[['Pick a time',CALL],['Write to us','go:else']]],
['privacy data cookies gdpr tracking personal_data terms legal','Here’s how we look after your information, in plain view.',[['Privacy','privacy'],['All terms','legal']]],
['blog article read_more news newsletter substack','Our stories and ideas live on the blog.',[['Read the blog','blog']]],
['outschool class classes live_class','We also teach on Outschool, including a Build the Change with LEGO course. Write to us and we’ll tell you what’s running.',[['Write to us','go:else']]],
['country countries where located timezone time_zone uk usa online location','Everything we run is online, and our families live in 83 countries. We’re based in Kent, UK.',[['About us','about']]],
['hello hi hey','Hello! Tell me who you’re here for, or what you’re hoping to find.',0,1]
];
var URGENT=/suicid|kill (my|him|her|them)sel|self.?harm|hurt(ing)? (my|him|her|them)sel|want(s)? to die|end my life|abus(e|ed|ing)|groom(ed|ing)|(hits?|hitting|touch(es|ed|ing)?|hurts?|hurting) me|not safe at home|unsafe at home|in danger/i;
var STOP=' a an the is are do does did i my me we you your it to of for in on and or can what how with have has be this that there if so our about would could should want need get some any '.split(' ');
var stem=function(w){w=w.replace(/[’']/g,'').replace(/([^s])s$/,'$1');return w.length>4?w.replace(/(ies)$/,'y').replace(/(ing|ers|er|ed|es|s)$/,''):w.replace(/s$/,'')};
var words=function(t){return t.toLowerCase().replace(/[^a-z0-9:’' -]/g,' ').split(/\s+/).filter(Boolean)};
var df={},IDX=A.map(function(e){return e[0].split(' ').map(function(k){var p=k.replace(/_/g,' '),s=p.indexOf(' ')>0?words(p).map(stem).join(' '):stem(k);df[s]=(df[s]||0)+1;return s})});
['teen','teenager','class','help','person'].forEach(function(k){df[stem(k)]=5});
function find(t){var w=words(t),all=' '+w.map(stem).join(' ')+' ',one=w.filter(function(x){return STOP.indexOf(x)<0}).map(stem);
 return A.map(function(e,i){if(KIDS&&!e[3])return[0,e];var s=0;IDX[i].forEach(function(k){if(k.indexOf(' ')>0){if(all.indexOf(' '+k+' ')>=0)s+=5}else if(one.indexOf(k)>=0)s+=3/Math.sqrt(df[k])});return[s,e]}).filter(function(x){return x[0]>=1.3}).sort(function(a,b){return b[0]-a[0]}).slice(0,3)}
var esc=function(t){var d=document.createElement('i');d.textContent=t;return d.innerHTML};
var mark='<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="48" fill="#0f4131"/><circle r="45" fill="none" stroke="#e9c877" stroke-width="5"/><g class="st">'+[0,90,180,270].map(function(a){return'<g transform="rotate('+a+')"><path d="M0-37L8-10 0 0Z" fill="#9a7029"/><path d="M0-37L-8-10 0 0Z" fill="#f4dc96"/></g>'}).join('')+'</g><circle r="6" fill="#0f4131" stroke="#f7e3a3" stroke-width="2.500"/></svg>';
var b=document.createElement('button');b.className='ask-b';b.type='button';b.setAttribute('aria-label','Ask the compass');b.setAttribute('aria-expanded','false');b.innerHTML=mark;
var p=document.createElement('div');p.className='ask-p';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Ask the compass');
p.innerHTML='<div class="ask-h"><b>Ask the compass</b><button type="button" aria-label="Close">×</button></div><div class="ask-l" role="log" aria-live="polite"></div><form class="ask-f"><input aria-label="Your question" placeholder="Type a question" autocomplete="off" maxlength="200"><button>Ask</button></form>';
document.body.appendChild(b);document.body.appendChild(p);
var log=p.querySelector('.ask-l'),inp=p.querySelector('input'),begun=false;
var link=function(l){var go=l[1].indexOf('go:')===0,k=go?l[1].slice(3):'',h=go?BASE+(k.indexOf('quest:')===0?'./?quest='+k.slice(6):'./?go='+k):(/^http/.test(l[1])?'':BASE)+l[1];return'<a href="'+h+'"'+(go?' data-k="'+k+'"':'')+(/^http/.test(h)?' target="_blank" rel="noopener"':'')+'>'+l[0]+'</a>'};
function say(h,me){var d=document.createElement('div');if(me)d.className='me';d.innerHTML=h;log.appendChild(d);log.scrollTop=me?log.scrollHeight:d.offsetTop-70}
var ask=function(a){return'<div class="ask-c">'+a.map(function(x){return'<button type="button" data-ask="'+x+'">'+x+'</button>'}).join('')+'</div>'};
var START=KIDS?['What can I do here?','I don’t have a project idea','Who are you?']:['What’s free?','How much does it cost?','My child hates reading','I want to help','I run a school'];
function reply(t){
 if(URGENT.test(t))return say('<p><strong>I’m only a website guide, so please talk to a real person now.</strong></p><p>If someone is in danger, call 999 in the UK, 911 in the US, or your local emergency number.</p><p>Under 19 in the UK? Call Childline free on 0800 1111. Adults can call Samaritans on 116 123. In the US, call or text 988. Elsewhere, <a href="https://findahelpline.com" target="_blank" rel="noopener">find a helpline near you</a>.</p>');
 if(KIDS&&/what can i do|what is this/i.test(t))return say('<p>Open the compass and pick a direction. You’ll get a challenge to try today. No sign-up.</p><div class="ask-c">'+link(['Open the compass','go:kid'])+'</div>');
 var f=find(t);
 if(!f.length)return say('<p>I don’t know that one yet. '+(KIDS?'Try the compass, or ask a grown-up to write to us.':'You could ask a person at <strong>hello@intl.education</strong>, or try one of these.')+'</p>'+(KIDS?'<div class="ask-c">'+link(['Open the compass','go:kid'])+'</div>':'<div class="ask-c">'+link(['I’m a parent or carer','go:parent'])+link(['I’d like to help','go:helper'])+link(['I’m from an organization','go:org'])+'</div>'));
 var e=f[0][1];say('<p>'+e[1]+'</p>'+(e[2]&&!KIDS?'<div class="ask-c">'+e[2].map(link).join('')+'</div>':KIDS&&e[2]?'<div class="ask-c">'+link(['Open the compass','go:kid'])+'</div>':ask(START)));
 if(typeof gtag=='function'&&!KIDS&&!window.COMPASS_DEMO)gtag('event','ask_topic',{topic:e[0].split(' ')[0]});
}
function toggle(o){p.hidden=!o;b.setAttribute('aria-expanded',o);if(o){if(!begun){begun=true;say('<p>'+(KIDS?'Hi! What are you looking for?':'Hello! What are you looking for?')+'</p><small>I’m a simple guide, not an AI. Nothing you type is saved.</small>'+ask(START))}inp.focus()}else b.focus()}
b.onclick=function(){toggle(p.hidden)};p.querySelector('.ask-h button').onclick=function(){toggle(false)};
p.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});
p.querySelector('form').onsubmit=function(e){e.preventDefault();var t=inp.value.trim();if(!t)return;say('<p>'+esc(t)+'</p>',true);inp.value='';reply(t)};
log.addEventListener('click',function(e){var q=e.target.closest('[data-ask]');if(q){say('<p>'+q.dataset.ask+'</p>',true);return reply(q.dataset.ask)}
 var a=e.target.closest('[data-k]');if(a&&window.COMPASS_GO&&!e.ctrlKey&&!e.metaKey){e.preventDefault();p.hidden=true;b.setAttribute('aria-expanded',false);COMPASS_GO(KIDS&&a.dataset.k==='kid'?undefined:a.dataset.k)}});
/* top menu: close on outside click or Escape, one open at a time */
var dd=[].slice.call(document.querySelectorAll('.nav details'));
document.addEventListener('click',function(e){dd.forEach(function(d){if(d.open&&!d.contains(e.target))d.open=false})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')dd.forEach(function(d){if(d.open){d.open=false;d.querySelector('summary').focus()}})});
window.ASK_FIND=find;
})();
