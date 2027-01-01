/* Home page: the "where would you like to start" tabs and the rotating quotes */
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.wtabs [role=tab]'));
  function pick(t,f){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(tabs[(i+d+tabs.length)%tabs.length],true)}})});

  /* the four words at the top open the matching tab */
  document.addEventListener('click',function(e){var a=e.target.closest('[data-tab]');if(!a)return;e.preventDefault();var t=document.getElementById('t-'+a.getAttribute('data-tab'));pick(t);document.querySelector('.ways').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});t.focus({preventScroll:true})});
  /* sundae: tap a layer or a name; on wide screens lines join the two */
  var sb=document.querySelector('.sbox');
  if(sb){var T={changemaker:[174,88],explorer:[144,188],inquirer:[58,286],connector:[134,322],catalyst:[261,209],innovator:[298,237],pathfinder:[284,276],trailblazer:[342,300],advocate:[282,420]},art=sb.querySelector('.sundae'),ln=sb.querySelector('.slines'),now='';
    var lit=function(k){now=k;sb.classList.toggle('picked',!!k);[].forEach.call(sb.querySelectorAll('[data-r]'),function(e){var on=e.getAttribute('data-r')===k;e.classList.toggle('on',on);if(e.tagName==='BUTTON')e.setAttribute('aria-pressed',on)})};
    var lines=function(){var o=sb.getBoundingClientRect(),m=art.getScreenCTM();if(!m||getComputedStyle(ln).display==='none')return;ln.innerHTML=[].map.call(sb.querySelectorAll('button'),function(b){var k=b.getAttribute('data-r'),r=b.getBoundingClientRect(),left=b.closest('.sl'),x=(left?r.right+4:r.left-4)-o.left,y=r.top+24-o.top,tx=T[k][0]*m.a+m.e-o.left,ty=T[k][1]*m.d+m.f-o.top;return'<path data-r="'+k+'" d="M'+x+' '+y+'L'+tx+' '+ty+'"/><circle cx="'+x+'" cy="'+y+'" r="6"/><circle cx="'+tx+'" cy="'+ty+'" r="4"/>'}).join('');lit(now)};
    sb.addEventListener('click',function(e){var t=e.target.closest('[data-r]');if(t){var k=t.getAttribute('data-r');lit(k===now?'':k);if(t.tagName!=='BUTTON'&&innerWidth<=960&&now)sb.querySelector('button[data-r="'+k+'"]').scrollIntoView({block:'nearest',behavior:'smooth'})}});
    sb.addEventListener('mouseover',function(e){if(innerWidth>960){var t=e.target.closest('[data-r]');if(t)lit(t.getAttribute('data-r'))}});sb.addEventListener('mouseleave',function(){if(innerWidth>960)lit('')});
    addEventListener('resize',lines);addEventListener('load',lines);lines()}

  var box=document.querySelector('.voices');if(!box)return;
  var q=[].slice.call(box.querySelectorAll('[data-q]')),dots=box.querySelector('.vdots'),play=box.querySelector('.vplay'),n=0,hold=false,going=!matchMedia('(prefers-reduced-motion:reduce)').matches;
  q.forEach(function(_,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Quote '+(i+1)+' of '+q.length);b.onclick=function(){stop();show(i)};dots.appendChild(b)});
  function show(i){n=(i+q.length)%q.length;q.forEach(function(x,j){x.inert=j!==n;x.classList.toggle('on',j===n)});[].forEach.call(dots.children,function(b,j){b.setAttribute('aria-current',j===n)})}
  function label(){play.textContent=going?'Pause':'Play'}
  function stop(){going=false;label()}
  box.querySelector('.vbar').addEventListener('click',function(e){var v=e.target.getAttribute('data-v');if(v===null)return;if(v==='0'){going=!going;label()}else{stop();show(n+ +v)}});
  ['mouseenter','focusin'].forEach(function(e){box.addEventListener(e,function(){hold=true})});['mouseleave','focusout'].forEach(function(e){box.addEventListener(e,function(){hold=false})});
  setInterval(function(){if(going&&!hold&&!document.hidden&&!document.querySelector('dialog[open]'))show(n+1)},6500);
  label();show(0);
})();
