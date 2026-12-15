/*
 * Site settings. Everything that depends on the backend or on real contacts lives here.
 * Backend contract: README.md, section "Backend".
 */
// Where the site lives: "/" on its own domain, "/BidSway/" on GitHub Pages and so on.
// Taken from this file's own address, so nothing needs editing when the site moves.
window.BS_ROOT = (() => {
  const s = document.currentScript && document.currentScript.src;
  return s ? new URL(s).pathname.replace(/assets\/js\/config\.js$/, '') : '/';
})();

window.BS_CONFIG = Object.freeze({
  // Form endpoints. Each form sends POST application/json and expects 2xx.
  api: {
    apply: BS_ROOT + 'api/v1/leads/webmaster',     // join form (home, webmasters)
    brief: BS_ROOT + 'api/v1/leads/advertiser',    // advertiser brief
    job: BS_ROOT + 'api/v1/leads/job',             // careers application
    contact: BS_ROOT + 'api/v1/leads/contact',     // contacts form
    question: BS_ROOT + 'api/v1/leads/question'    // FAQ "ask the chief"
  },
  timeoutMs: 12000,

  // Personal account and admin panel live on their own routes or subdomain.
  cabinet: { login: BS_ROOT + 'cabinet/login', signup: BS_ROOT + 'cabinet/signup' },
  admin: BS_ROOT + 'admin/',

  // Public contacts and files.
  links: {
    telegramChannel: 'https://t.me/bidsway',
    tgWebmasters: 'https://t.me/bidsway_aff',
    tgAdvertisers: 'https://t.me/bidsway_biz',
    tgSupport: 'https://t.me/bidsway_help',
    pressEmail: 'press@bidsway.com',
    pressKit: {
      logos: BS_ROOT + 'press/bidsway-logos.zip',
      stickers: BS_ROOT + 'press/bidsway-chief-stickers.zip',
      factsheet: BS_ROOT + 'press/bidsway-factsheet.pdf'
    }
  }
});
