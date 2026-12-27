"use client";

import { useState, useEffect, useCallback } from "react";

/* ------------------------------------------------------------------ */
/*  Consent-gated analytics loader                                     */
/*  GTM, Google Analytics, Microsoft Clarity and LinkedIn Insight      */
/*  are injected ONLY after the visitor clicks "Accept".               */
/* ------------------------------------------------------------------ */

function loadTrackingScripts() {
  // Prevent double-injection
  if (document.getElementById("ms-clarity")) return;

  // --- Google Tag Manager ---
  const gtmScript = document.createElement("script");
  gtmScript.id = "gtm";
  gtmScript.async = true;
  gtmScript.textContent = `
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-WGJNQG8Q');
  `;
  document.head.appendChild(gtmScript);

  // GTM noscript fallback (body)
  const gtmNoscript = document.createElement("noscript");
  const gtmIframe = document.createElement("iframe");
  gtmIframe.src = "https://www.googletagmanager.com/ns.html?id=GTM-WGJNQG8Q";
  gtmIframe.height = "0";
  gtmIframe.width = "0";
  gtmIframe.style.display = "none";
  gtmIframe.style.visibility = "hidden";
  gtmNoscript.appendChild(gtmIframe);
  document.body.appendChild(gtmNoscript);

  // --- Microsoft Clarity ---
  const clarityScript = document.createElement("script");
  clarityScript.id = "ms-clarity";
  clarityScript.async = true;
  clarityScript.textContent = `
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "wi9k82krz0");
  `;
  document.head.appendChild(clarityScript);

  // --- LinkedIn Insight Tag ---
  const liScript = document.createElement("script");
  liScript.id = "linkedin-insight";
  liScript.async = true;
  liScript.textContent = `
    _linkedin_partner_id = "10029553";
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(_linkedin_partner_id);
    (function(l) {
      if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
      window.lintrk.q=[]}
      var s = document.getElementsByTagName("script")[0];
      var b = document.createElement("script");
      b.type = "text/javascript";b.async = true;
      b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
      s.parentNode.insertBefore(b, s);})(window.lintrk);
  `;
  document.head.appendChild(liScript);

  // LinkedIn noscript fallback
  const liNoscript = document.createElement("noscript");
  const liImg = document.createElement("img");
  liImg.height = 1;
  liImg.width = 1;
  liImg.style.display = "none";
  liImg.alt = "";
  liImg.src =
    "https://px.ads.linkedin.com/collect/?pid=10029553&fmt=gif";
  liNoscript.appendChild(liImg);
  document.body.appendChild(liNoscript);

  // --- Google Analytics (direct gtag.js) ---
  const gaLoader = document.createElement("script");
  gaLoader.async = true;
  gaLoader.src =
    "https://www.googletagmanager.com/gtag/js?id=G-H0EY8G0PLQ";
  document.head.appendChild(gaLoader);

  const gaConfig = document.createElement("script");
  gaConfig.id = "google-analytics";
  gaConfig.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-H0EY8G0PLQ');
  `;
  document.head.appendChild(gaConfig);
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (consent === "accepted") {
      loadTrackingScripts();
    } else if (!consent) {
      setVisible(true);
    }
    // "declined" → do nothing, scripts stay off
  }, []);

  const accept = useCallback(() => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
    loadTrackingScripts();
  }, []);

  const decline = useCallback(() => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[9999] bg-brand-dark border-t border-white/10 px-6 py-4">
      <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-white/80 leading-relaxed text-center sm:text-left">
          We use analytics, session recording, and LinkedIn tracking to improve
          our site and measure ad performance. Click Accept to allow, or Decline
          to browse without tracking.{" "}
          <a
            href="mailto:recruiting@3hrsome.com"
            className="underline text-white hover:text-brand-orange transition-colors"
          >
            Questions?
          </a>
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={decline}
            className="text-sm text-white/60 hover:text-white transition-colors px-4 py-2"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="bg-brand-orange text-white text-sm font-semibold px-5 py-2 rounded-md hover:bg-brand-orange-hover transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
