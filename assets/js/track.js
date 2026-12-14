/* Rastreamento: eventos de clique no WhatsApp enviados ao dataLayer (GTM / GA4 / Google Ads).
   Não envia dados pessoais: apenas serviço, local do clique e página de origem. */
(function () {
  'use strict';
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-wa]');
    if (!a) return;
    var area = a.closest('[id]');
    window.dataLayer.push({
      event: 'whatsapp_click',
      wa_service: a.getAttribute('data-wa'),
      wa_section: area ? area.id : '',
      page_path: location.pathname,
      page_title: document.title
    });
  });
})();
