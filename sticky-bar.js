/* ============================================================
   手機固定底部預約列（只在手機顯示，全站共用）
   - 往下捲 300px 後才出現；預約區進入畫面時自動隱藏，避免重複
   - 阿育吠陀頁指向預約表單，其餘頁指向 15 分鐘免費通話
   - 頁面已有自己的 .sticky-cta 時不插入
   ============================================================ */
(function () {
  if (document.querySelector('.sticky-cta') || document.getElementById('bwm-bar')) return;
  var path = location.pathname;
  var isAyur = path.indexOf('/ayurveda') === 0;
  var CAL = 'https://calendly.com/birthwithmilliya/15min';
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSeEDVIrbETJGQMQ1klpne87tIPtagF4qPY5_vfB6Mq5Wnez1A/viewform';
  var LINE = 'https://line.me/R/ti/p/@859uhxmv';
  var mainHref = isAyur ? FORM : CAL;
  var mainText = isAyur ? '預約療程' : '預約 15 分鐘對話';

  var css = '#bwm-bar{display:none}' +
    '@media(max-width:760px){' +
    '#bwm-bar{display:flex;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:90;' +
    'padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(250,246,241,.96);' +
    'box-shadow:0 -4px 18px rgba(60,35,25,.12);transform:translateY(110%);transition:transform .3s ease;' +
    'font-family:inherit}' +
    '#bwm-bar.show{transform:none}' +
    '#bwm-bar a{display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:999px;' +
    'font-size:15px;font-weight:500;text-decoration:none;letter-spacing:.04em;line-height:1}' +
    '#bwm-bar .bwm-main{flex:1.6;background:#c97e68;color:#fff}' +
    '#bwm-bar .bwm-line{flex:1;border:1.5px solid #c97e68;color:#a85f4a;background:#fff}' +
    'body.bwm-has-bar{padding-bottom:72px}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var bar = document.createElement('div');
  bar.id = 'bwm-bar';
  bar.setAttribute('role', 'complementary');
  bar.innerHTML = '<a class="bwm-main" href="' + mainHref + '" target="_blank" rel="noopener">' + mainText + '</a>' +
    '<a class="bwm-line" href="' + LINE + '" target="_blank" rel="noopener">LINE</a>';
  document.body.appendChild(bar);
  document.body.classList.add('bwm-has-bar');

  var inBookingArea = false;
  function update() {
    bar.classList.toggle('show', window.scrollY > 300 && !inBookingArea);
  }
  var targets = document.querySelectorAll('#contact,#booking,.booking-section');
  if ('IntersectionObserver' in window && targets.length) {
    var seen = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
      inBookingArea = seen.size > 0;
      update();
    }, { threshold: 0 });
    targets.forEach(function (t) { io.observe(t); });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
