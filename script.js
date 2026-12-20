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
  document.addEventListener('click',function(e){var b=e.target.closest('[data-full]');if(b){open(b.dataset.full,b.dataset.cap);return}if(!lb.hidden&&(e.target===lb||e.target.classList.contains('x')))close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close()});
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
