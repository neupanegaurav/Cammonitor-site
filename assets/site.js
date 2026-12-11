(function(){
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var smooth = reduced ? 'auto' : 'smooth';

  var header = document.getElementById('siteHeader');
  var onScroll = function(){ header.classList.toggle('scrolled', scrollY > 12); };
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var navToggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobileNav');
  function setMenu(open){
    mobileNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  navToggle.addEventListener('click', function(){ setMenu(navToggle.getAttribute('aria-expanded') !== 'true'); });
  mobileNav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setMenu(false); }); });
  addEventListener('keydown', function(e){ if(e.key === 'Escape') setMenu(false); });

  requestAnimationFrame(function(){ document.querySelector('.hero').classList.add('is-loaded'); });

  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduced){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, {threshold:.14, rootMargin:'0px 0px -6% 0px'});
    revealEls.forEach(function(el, i){ el.style.setProperty('--i', i % 6); io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

  // Screens: iPhone / iPad switch, arrows and counter act on the rail on show.
  var rails = document.querySelectorAll('[data-rail]');
  var counter = document.getElementById('railCurrent');
  var current = function(){ return document.querySelector('[data-rail]:not([hidden])'); };
  var nearest = function(rail){
    var left = rail.getBoundingClientRect().left, best = 0, dist = Infinity;
    Array.prototype.forEach.call(rail.children, function(img, i){
      var d = Math.abs(img.getBoundingClientRect().left - left); if(d < dist){ dist = d; best = i; }
    });
    return best;
  };
  rails.forEach(function(rail){
    rail.addEventListener('scroll', function(){ counter.textContent = String(nearest(rail) + 1).padStart(2, '0'); }, {passive:true});
  });
  document.querySelectorAll('[data-step]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var rail = current(), n = rail.children.length;
      var i = (nearest(rail) + Number(btn.dataset.step) + n) % n;
      rail.scrollTo({left: rail.children[i].offsetLeft - rail.firstElementChild.offsetLeft, behavior: smooth});
    });
  });
  document.querySelectorAll('[data-device]').forEach(function(btn, _, all){
    btn.addEventListener('click', function(){
      all.forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
      rails.forEach(function(r){ r.hidden = r.dataset.rail !== btn.dataset.device; });
      current().scrollLeft = 0; counter.textContent = '01';
    });
  });

  if(!reduced && matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.querySelectorAll('[data-tilt]').forEach(function(el){
      el.addEventListener('pointermove', function(e){
        var b = el.getBoundingClientRect();
        var rx = ((e.clientY - b.top) / b.height - .5) * -5, ry = ((e.clientX - b.left) / b.width - .5) * 5;
        el.style.transform = 'perspective(1000px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
      });
      el.addEventListener('pointerleave', function(){ el.style.transform = ''; });
    });
  }

  var year = document.querySelector('[data-year]');
  if(year) year.textContent = new Date().getFullYear();
})();
