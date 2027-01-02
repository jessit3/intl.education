/* Interest forms. Any link with data-interest="Meridia" opens the FEA Create
   "INTL interest form" in a small window. The form loads only after someone asks for it.
   The value of data-interest decides the tag in FEA Create, so keep it exactly as listed in NOTES.md.
   Never load this on kids.html, and never add a name, email or age to the link. */
(()=>{const F='https://api.leadconnectorhq.com/widget/form/FJNFQ6dNIrrAwG1afjKL';let d,from;
document.addEventListener('click',e=>{const a=e.target.closest('[data-interest]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!window.HTMLDialogElement)return;e.preventDefault();from=a;
 const k=a.dataset.interest,name=a.dataset.about||k,u=F+'?intl_interest='+encodeURIComponent(k)+'&utm_source=intl.education&utm_medium=website&utm_campaign=interest';
 if(!d){d=document.createElement('dialog');d.className='intr';d.setAttribute('aria-labelledby','intr-h');document.body.appendChild(d);
  d.addEventListener('click',x=>{if(x.target===d||x.target.closest('.intr-x'))d.close()});d.addEventListener('close',()=>{d.innerHTML='';from&&from.focus({preventScroll:true})})}
 d.innerHTML='<div><button type="button" class="intr-x" aria-label="Close">&times;</button><h2 id="intr-h"></h2><p>For grown-ups. Leave your name and email, and we’ll write when there’s news.</p><iframe title="Interest form: first name and email"></iframe><p class="intr-s"><a target="_blank" rel="noopener">Form not showing?</a></p></div>';
 d.querySelector('h2').textContent=name;d.querySelector('iframe').src=u;d.querySelector('a').href=u;d.showModal();
 if(typeof gtag=='function')gtag('event','interest_open',{interest:k})})})();
