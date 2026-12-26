/* Launch offer banner.
   Turn off: set CALLUP_LAUNCH_OFFER to false.
   Edit copy: change the strings below. One file covers AU and US pages. */
(function () {
  var CALLUP_LAUNCH_OFFER = true;
  var HEADLINE = "Launch offer: First 5 signups get 6 months free";
  var DETAIL = "Total across Australia and the United States.";
  var CTA = "Start free trial";

  if (!CALLUP_LAUNCH_OFFER) return;
  if (document.querySelector(".launch-offer")) return;

  var header = document.querySelector("header");
  if (!header || !header.parentNode) return;

  var isUS = /^\/us(\/|$)/.test(location.pathname);
  var href = isUS
    ? "https://jobs.heartwoodew.com/app?region=US"
    : "https://app.callupapp.com.au/";

  var bar = document.createElement("aside");
  bar.className = "launch-offer";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Launch offer");

  var inner = document.createElement("div");
  inner.className = "wrap launch-offer-inner";

  var copy = document.createElement("p");
  copy.className = "launch-offer-copy";

  var strong = document.createElement("strong");
  strong.textContent = HEADLINE;

  var span = document.createElement("span");
  span.textContent = DETAIL;

  copy.appendChild(strong);
  copy.appendChild(span);

  var cta = document.createElement("a");
  cta.className = "btn btn-primary btn-sm";
  cta.href = href;
  cta.textContent = CTA;

  inner.appendChild(copy);
  inner.appendChild(cta);
  bar.appendChild(inner);
  header.parentNode.insertBefore(bar, header.nextSibling);
})();
