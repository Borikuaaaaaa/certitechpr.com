/* AFFILIATE LINKS for the "Recommended tools" pages (EN /tools/, ES /es/herramientas/, PT /pt/ferramentas/).
   When a program approves CertITech, paste the affiliate link between the quotes. One change updates all 3 languages.
   Empty = the button goes to the brand's normal website. */
var CERTITECH_LINKS = {
  coursera: '',   // Coursera (Impact)
  whizlabs: '',   // Whizlabs (Awin)
  nordvpn:  '',   // NordVPN (direct program)
  nordpass: ''    // NordPass (same NordVPN affiliate account)
};
document.querySelectorAll('a[data-aff]').forEach(function (a) {
  var u = CERTITECH_LINKS[a.getAttribute('data-aff')];
  if (u) a.href = u;
});
