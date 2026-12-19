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
  // The site collects no data: every "contact us" button opens a Telegram chat.
  // A partner cabinet (Scaleo tracker) will be linked here later; until then there is no login.
  admin: BS_ROOT + 'admin/',

  // Public contacts and files.
  links: {
    tgManager: 'https://t.me/bidsway_aff',   // personal chat behind "Стать партнёром", "Написать в Telegram" and every contact button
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
