/* ============================================================
   Birth with Milliya — 網站數據追蹤
   ------------------------------------------------------------
   目前狀態：已啟用（GA4 評估 ID：G-G9S3J48Y9B）
   資料從 2026-09-10 開始累積，Google Analytics 不回填先前的流量。

   要換成別的資源：改下面 MEASUREMENT_ID 的值即可，全站生效。
   要暫時停止追蹤：把它改成空字串 ''，這個檔案就什麼都不做——
   不載入任何外部程式、不放 cookie、不送出任何資料。
   ============================================================ */
(function () {
  var MEASUREMENT_ID = 'G-G9S3J48Y9B';

  if (!/^G-[A-Z0-9]{6,}$/i.test(MEASUREMENT_ID)) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID, {
    anonymize_ip: true   // 不記錄完整 IP
  });
})();

/* ============================================================
   聯絡點擊追蹤（GA4 事件）
   line_click     點了 Milliya 的官方 LINE
   booking_click  點了 Calendly、預約表單或諮詢表單
   booking_done   在網頁內嵌的 Calendly 完成預約
   只送事件名稱與頁面，不含任何個人資料。
   ============================================================ */
(function () {
  var LINE = /line\.me\/.*@(859uhxmv|birthwithmilliya)/i;
  var BOOKING = new RegExp([
    'calendly\\.com/birthwithmilliya',
    '1FAIpQLSeEDVIrbETJGQMQ1klpne87tIPtagF4qPY5_vfB6Mq5Wnez1A',  // 中文療程預約
    '1FAIpQLScybScq2cEMowCyMLvMx3ardIxugvnjcwlDD1FF4INz7DBWkg',  // 英文療程預約
    'forms\\.gle/(SQSEFrzTZygifxpH7|MCZ38b8pf2ByGyBk8)',          // 日文、中文預約
    '1FAIpQLSdJagNYkKjd6Wrai_hA0LXy6sro1r5UBquStFfUCMIju8VqFQ',  // 英文諮詢
    '1FAIpQLSfR3aJqSgYur-_cvvGXJvDYIArzPGuTLwWbvH9K0knGb8rAfA'   // 日文諮詢
  ].join('|'));

  function send(name) {
    if (window.gtag) window.gtag('event', name, { page_path: location.pathname });
  }
  function onClick(e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.href;
    try { href = decodeURIComponent(href); } catch (err) {}
    if (LINE.test(href)) send('line_click');
    else if (BOOKING.test(href)) send('booking_click');
  }
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', function (e) { if (e.button === 1) onClick(e); }, true);
  window.addEventListener('message', function (e) {
    if (e.origin === 'https://calendly.com' && e.data && e.data.event === 'calendly.event_scheduled') send('booking_done');
  });
})();
