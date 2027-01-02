// Landings (Presentación y Gracias): barra fija
(function () {
  // Cuándo aparece la barra (con fade):
  //   data-show="scroll" -> apenas se empieza a scrollear (Presentación)
  //   por defecto       -> después de pasar el botón principal (#cta-principal) (Gracias)
  // Si la página tiene agenda (#agenda), se esconde al llegar a ella para no tapar el calendario,
  // y también en el pie de página, para no tapar los links legales.
  var bar = document.getElementById('sticky-cta');
  if (!bar) return;
  var cta = document.getElementById('cta-principal');
  var agenda = document.getElementById('agenda');
  var onScroll = bar.getAttribute('data-show') === 'scroll';
  var shown = false, atAgenda = false, atPie = false;

  bar.hidden = false;
  function update() { bar.classList.toggle('is-visible', shown && !atAgenda && !atPie); }

  if (onScroll || !cta || !('IntersectionObserver' in window)) {
    var check = function () { shown = window.scrollY > 120; update(); };
    window.addEventListener('scroll', check, { passive: true });
    check();
  } else {
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      shown = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    }).observe(cta);
  }

  if (agenda && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      atAgenda = entries[0].isIntersecting;
      update();
    }, { rootMargin: '0px 0px -30% 0px' }).observe(agenda);
    var pie = document.querySelector('.site-footer');
    if (pie) new IntersectionObserver(function (entries) {
      atPie = entries[0].isIntersecting;
      update();
    }, { rootMargin: '0px 0px -60px 0px' }).observe(pie);
  }
})();

// Aparición suave de los bloques al scrollear
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = document.querySelectorAll(
    '.landing section:not(.hero):not(.confirm) .section-head, .case-grid, .cases-foot, .faq-list, .more-card, ' +
    '.pillar, .calendar-card'
  );
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight) return; // ya visible al abrir: sin animación
    el.classList.add('reveal'); io.observe(el);
  });

  // Respaldo: si se saltea un bloque (por ejemplo con el link a #agenda), se muestra igual
  function revealPassed() {
    var pending = document.querySelectorAll('.reveal:not(.is-in)');
    if (!pending.length) { window.removeEventListener('scroll', revealPassed); return; }
    pending.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) { el.classList.add('is-in'); io.unobserve(el); }
    });
  }
  window.addEventListener('scroll', revealPassed, { passive: true });
})();

// Llega del quiz del plan en verde (plan/app.js): aviso arriba del hero y, bajo el calendario, la opción de pedir solo el plan.
// Los datos llegan en el link (?de=plan&c=…&v=…&b=…, ninguno personal) o, en la vista previa de Vercel, en sessionStorage.
(function () {
  var aviso = document.getElementById('de-plan');
  if (!aviso || !window.dmWhatsApp) return;
  var q = new URLSearchParams(location.search);
  var guardado = '';
  try {
    if (q.get('de') === 'plan') sessionStorage.setItem('dm_de_plan', q.toString());
    guardado = sessionStorage.getItem('dm_de_plan') || '';
  } catch (e) {}
  if (q.get('de') !== 'plan' && !guardado) return;
  var d = q.get('de') === 'plan' ? q : new URLSearchParams(guardado);
  var wa = window.dmWhatsApp({ v: d.get('v'), c: d.get('c'), b: d.get('b') });
  if (!wa.url) return;
  document.querySelectorAll('.de-plan-wa').forEach(function (a) { a.href = wa.url; });
  aviso.hidden = false;
  var pie = document.getElementById('de-plan-pie');
  if (pie) pie.hidden = false;
})();

// Calendario diferido: el iframe de GHL (y su script) se cargan cuando la agenda está cerca o al tocar "Agendar"
(function () {
  var cal = document.querySelector('iframe[data-src]');
  if (!cal) return;
  var listo = false;
  // Si la persona ya dejó sus datos en el quiz o en la aplicación (cookie dm_lead), el calendario abre con nombre, email y WhatsApp cargados
  function precarga() {
    try {
      var m = document.cookie.match(/(?:^|;\s*)dm_lead=([^;]*)/);
      var l = m ? JSON.parse(decodeURIComponent(m[1])) : null;
      if (!l || !l.n || !l.e) return '';
      var partes = String(l.n).trim().split(/\s+/);
      var p = new URLSearchParams();
      p.set('first_name', partes[0]);
      if (partes.length > 1) p.set('last_name', partes.slice(1).join(' '));
      p.set('email', l.e);
      if (l.t) p.set('phone', '+' + String(l.t).replace(/\D/g, ''));
      return '?' + p.toString();
    } catch (e) { return ''; }
  }
  function cargar() {
    if (listo) return;
    listo = true;
    cal.src = cal.getAttribute('data-src') + precarga();
    var s = document.createElement('script');
    s.src = 'https://link.msgsndr.com/js/form_embed.js';
    document.body.appendChild(s);
  }
  document.querySelectorAll('a[href="#agenda"]').forEach(function (a) { a.addEventListener('click', cargar); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { cargar(); io.disconnect(); } }, { rootMargin: '1200px 0px' });
    io.observe(cal);
  } else {
    cargar();
  }
})();
