import Script from 'next/script';

// Public Google Ads identifiers. Env vars override these when set in Vercel.
const DEFAULT_ADS_ID = 'AW-18373298705';
const DEFAULT_CALL_LABEL = 'jBhOCNSP6MEdEJGUiblE';

// The number exactly as it appears on the site, and its digits for tel: links.
const DISPLAY_NUMBER = '(646) 942-9394';
const NUMBER_DIGITS = '6469429394';

export default function GoogleAdsTag() {
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || DEFAULT_ADS_ID;
  const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const callLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL || DEFAULT_CALL_LABEL;
  const loaderId = analyticsId || adsId;

  // Google returns a forwarding number only for visitors who came from an ad.
  // The callback swaps the visible number and every tel: link to it, and keeps
  // it swapped as pages change during client-side navigation.
  const callTrackingConfig = `
    (function () {
      var DISPLAY = ${JSON.stringify(DISPLAY_NUMBER)};
      var DIGITS = ${JSON.stringify(NUMBER_DIGITS)};
      var swap = null;

      function apply() {
        if (!swap || !document.body) return;
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
          acceptNode: function (node) {
            var p = node.parentNode && node.parentNode.nodeName;
            if (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
            return node.nodeValue && node.nodeValue.indexOf(DISPLAY) !== -1
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_REJECT;
          }
        });
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (n) { n.nodeValue = n.nodeValue.split(DISPLAY).join(swap.formatted); });
        var links = document.querySelectorAll('a[href^="tel:"]');
        for (var i = 0; i < links.length; i++) {
          var href = links[i].getAttribute('href') || '';
          if (href.replace(/\\D/g, '').slice(-10) === DIGITS) {
            links[i].setAttribute('href', 'tel:' + swap.mobile);
          }
        }
      }

      var timer = null;
      function schedule() {
        if (timer) return;
        timer = setTimeout(function () { timer = null; apply(); }, 50);
      }

      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('config', ${JSON.stringify(`${adsId}/${callLabel}`)}, {
        'phone_conversion_number': DISPLAY,
        'phone_conversion_callback': function (formatted, mobile) {
          if (!formatted) return;
          swap = { formatted: formatted, mobile: (mobile || formatted).replace(/[^\\d+]/g, '') };
          apply();
          if (window.MutationObserver && document.body) {
            new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
          }
        }
      });
    })();
  `;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${loaderId}`} strategy="afterInteractive" />
      <Script id="google-ads-tag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
          ${analyticsId ? `gtag('config', '${analyticsId}');` : ''}
          gtag('config', '${adsId}');
          ${callTrackingConfig}
        `}
      </Script>
    </>
  );
}
