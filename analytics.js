(() => {
  "use strict";

  const measurementId = "G-RJL0958M6G";
  const productionHostname = "dinopeng.com";
  const productionPathPrefix = "/ccp-stability-spending/";
  const location = window.location;
  const hostname = location.hostname.toLowerCase();
  const unbracketedHostname = hostname.replace(/^\[|\]$/g, "");
  const isIpv4Loopback = /^127(?:\.\d{1,3}){3}$/.test(unbracketedHostname);
  const isIpv6Loopback = ["::1", "0:0:0:0:0:0:0:1"].includes(unbracketedHostname);
  const isMappedIpv4Loopback =
    /^::ffff:127(?:\.\d{1,3}){3}$/.test(unbracketedHostname) ||
    /^::ffff:7f[\da-f]{2}:[\da-f]{1,4}$/.test(unbracketedHostname);
  const isLocalPreview =
    location.protocol === "file:" ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    isIpv4Loopback ||
    isIpv6Loopback ||
    isMappedIpv4Loopback;
  const isProductionHost =
    location.protocol === "https:" && hostname === productionHostname;
  const isProductionPage =
    isProductionHost && location.pathname.startsWith(productionPathPrefix);

  if (!isProductionPage) {
    window.__ccpAnalytics = Object.freeze({
      enabled: false,
      reason: isLocalPreview
        ? "local-preview"
        : isProductionHost
          ? "non-production-path"
          : "non-production-host",
    });
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const analyticsScript = document.createElement("script");
  analyticsScript.async = true;
  analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(analyticsScript);

  window.__ccpAnalytics = Object.freeze({
    enabled: true,
    measurementId,
    hostname: productionHostname,
  });
})();
