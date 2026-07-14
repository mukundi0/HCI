// Tab switching (Concept Note)
function switchTab(group, id, btn) {
  document.querySelectorAll('[id^="' + group + '-"]').forEach(p => p.classList.remove('on'));
  btn.closest('.tabs').querySelectorAll('.tbtn').forEach(b => b.classList.remove('on'));
  document.getElementById(group + '-' + id).classList.add('on');
  btn.classList.add('on');
}

// Prototype tab switching
function switchProto(id, btn) {
  document.querySelectorAll('[id^="proto-"]').forEach(p => p.classList.remove('on'));
  document.querySelectorAll('.proto-tab').forEach(b => b.classList.remove('on'));
  document.getElementById('proto-' + id).classList.add('on');
  btn.classList.add('on');
}

// Accordion
function toggleAcc(btn) {
  const item = btn.closest('.acc-item');
  const body = item.querySelector('.acc-body');
  const isOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.acc-item.open').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.acc-body').style.maxHeight = '0';
  });
  if (!isOpen) {
    item.classList.add('open');
    body.style.maxHeight = body.scrollHeight + 'px';
  }
}

// Scroll-triggered fade
const fades = document.querySelectorAll('.fade');
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), i * 60);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
fades.forEach(el => obs.observe(el));

// Active nav pill
const sections = ['empathize','define','ideate','prototype','test','research','persona'];
const navPills = {};
sections.forEach(id => { navPills[id] = document.querySelector('[data-s="' + id + '"]'); });

const secObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      Object.values(navPills).forEach(p => p && p.classList.remove('active'));
      const pill = navPills[e.target.id];
      if (pill) pill.classList.add('active');
    }
  });
}, { threshold: 0.3 });
sections.forEach(id => { const el = document.getElementById(id); if (el) secObs.observe(el); });
