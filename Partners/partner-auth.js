(function () {
  const partnerSlug = document.currentScript && document.currentScript.dataset.partner;
  const sessionPartner = sessionStorage.getItem("suluPartnerSession");

  if (!partnerSlug || sessionPartner !== partnerSlug) {
    window.location.replace("./index.html?unauthorized=1");
    return;
  }

  document.documentElement.classList.add("partner-authorized");
})();
