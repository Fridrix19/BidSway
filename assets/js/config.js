/*
 * Site settings. Everything that depends on the backend or on real contacts lives here.
 * Backend contract: README.md, section "Backend".
 */
window.BS_CONFIG = Object.freeze({
  // Form endpoints. Each form sends POST application/json and expects 2xx.
  api: {
    apply: '/api/v1/leads/webmaster',     // join form (home, webmasters)
    brief: '/api/v1/leads/advertiser',    // advertiser brief
    job: '/api/v1/leads/job',             // careers application
    contact: '/api/v1/leads/contact',     // contacts form
    question: '/api/v1/leads/question'    // FAQ "ask the chief"
  },
  timeoutMs: 12000,

  // Personal account and admin panel live on their own routes or subdomain.
  cabinet: { login: '/cabinet/login', signup: '/cabinet/signup' },
  admin: '/admin/',

  // Public contacts and files.
  links: {
    telegramChannel: 'https://t.me/bidsway',
    tgWebmasters: 'https://t.me/bidsway_aff',
    tgAdvertisers: 'https://t.me/bidsway_biz',
    tgSupport: 'https://t.me/bidsway_help',
    pressEmail: 'press@bidsway.com',
    pressKit: {
      logos: '/press/bidsway-logos.zip',
      stickers: '/press/bidsway-chief-stickers.zip',
      factsheet: '/press/bidsway-factsheet.pdf'
    }
  }
});
