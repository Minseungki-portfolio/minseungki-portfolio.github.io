// 언어 전환 (日本語 / 한국어)
(function () {
  const sw = document.querySelector('.lang-switch');
  if (!sw) return;

  const targets = document.querySelectorAll('[data-ko]');
  targets.forEach(function (el) {
    el.dataset.ja = el.innerHTML;
  });

  function apply(lang) {
    document.documentElement.lang = lang;
    targets.forEach(function (el) {
      el.innerHTML = lang === 'ko' ? el.dataset.ko : el.dataset.ja;
    });
    sw.classList.toggle('is-ko', lang === 'ko');
    sw.querySelectorAll('.lang-option').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
  }

  let saved = 'ja';
  try { saved = localStorage.getItem('lang') || 'ja'; } catch (e) {}

  sw.classList.add('no-anim');
  apply(saved);
  setTimeout(function () { sw.classList.remove('no-anim'); }, 50);

  sw.addEventListener('click', function (e) {
    const btn = e.target.closest('.lang-option');
    if (!btn) return;
    apply(btn.dataset.lang);
    try { localStorage.setItem('lang', btn.dataset.lang); } catch (e) {}
  });
})();
