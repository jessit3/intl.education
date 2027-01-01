/* Home page: the "where would you like to start" tabs and the rotating quotes */
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.wtabs [role=tab]'));
  function pick(t,f){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});t.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(tabs[(i+d+tabs.length)%tabs.length],true)}})});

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
