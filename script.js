(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  // mobile nav
  var burger=$('.burger'),links=$('.links');
  burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  $$('.links a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open')})});
  // gallery filter
  var tabs=$$('.tab'),items=$$('.g');
  function apply(f,anim){var n=0;items.forEach(function(g){var t=g.dataset.t,hide=f==='all'?t==='shots':t!==f;g.classList.toggle('hide',hide);g.classList.remove('pop');if(!hide&&anim){void g.offsetWidth;g.style.animationDelay=(n++*60)+'ms';g.classList.add('pop')}})}
  tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');apply(b.dataset.f,true)})});
  apply('all');
  // lightbox
  var lb=$('#lb'),lbi=$('img',lb),lbp=$('p',lb);
  function open(src,cap){lbi.src=src;lbi.alt=cap||'';lbp.textContent=cap||'';lb.hidden=false;document.body.style.overflow='hidden'}
  function close(){lb.hidden=true;lbi.src='';document.body.style.overflow=''}
  var pm=$('#pm'),pmb=$('#pm-body');
  function esc(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function li(a){return a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')}
  function openProj(k){var p=window.PROJECTS&&window.PROJECTS[k];if(!p)return false;
    pmb.innerHTML='<p class="pm-tag">'+esc(p.tag)+'</p><h3 class="pm-t">'+esc(p.t)+'</h3><p class="pm-sum">'+esc(p.sum)+'</p>'+
    '<div class="pm-imgs"><figure><button data-full="assets/img/'+k+'.webp" data-cap="'+esc(p.t)+' — overview"><img src="assets/img/'+k+'.webp" alt="'+esc(p.t)+' overview infographic"></button><figcaption>Project overview</figcaption></figure>'+
    (p.shot?'<figure><button data-full="assets/img/'+p.shot+'" data-cap="'+esc(p.t)+' — workflow canvas"><img src="assets/img/'+p.shot+'" alt="'+esc(p.t)+' workflow canvas screenshot"></button><figcaption>The actual workflow canvas</figcaption></figure>':'')+'</div>'+
    '<h4>How it works</h4><ol class="pm-steps">'+li(p.steps)+'</ol>'+
    '<div class="pm-ba"><div><h4>Before</h4><ul class="no">'+li(p.before)+'</ul></div><div><h4>After</h4><ul class="yes">'+li(p.after)+'</ul></div></div>'+
    '<h4>Results</h4><ul class="pm-res">'+li(p.res)+'</ul>'+
    '<a class="btn" href="#contact" data-close="1">Want something like this? Get in touch</a>';
    pm.hidden=false;pm.scrollTop=0;document.body.style.overflow='hidden';return true}
  function closeProj(){pm.hidden=true;pmb.innerHTML='';document.body.style.overflow=''}
  document.addEventListener('click',function(e){
    var g=e.target.closest('.g[data-full]');
    if(g&&g.dataset.t!=='shots'){var m=g.dataset.full.match(/(info-\d+)/);if(m&&openProj(m[1]))return}
    if(!pm.hidden&&(e.target===pm||e.target.classList.contains('pm-x')||e.target.closest('[data-close]'))){closeProj();return}
    var b=e.target.closest('[data-full]');if(b){open(b.dataset.full,b.dataset.cap);return}if(!lb.hidden&&(e.target===lb||e.target.classList.contains('x')))close()});
  document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(!lb.hidden)close();else if(!pm.hidden)closeProj()});
  // reveal on scroll
  var rv=$$('.wrap > h2, .cards article, .reviews figure, .vid, .steps li, .case-grid, .verify');
  rv.forEach(function(el){el.classList.add('rv')});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}
  // count-up stats
  var counters=$$('[data-count]');
  function run(el){var end=+el.dataset.count,suf=el.dataset.suf||'',t0=null,d=1400;function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/d,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(end*e)+suf;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce&&'IntersectionObserver' in window){
    counters.forEach(function(el){el.textContent='0'+(el.dataset.suf||'')});
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);io2.unobserve(e.target)}})},{threshold:.6});
    counters.forEach(function(el){io2.observe(el)});
  }
  $('#yr').textContent=new Date().getFullYear();
})();
