/* AFFILIATE LINKS for the "Recommended tools" pages (EN /tools/, ES /es/herramientas/, PT /pt/ferramentas/).
   When a program approves CertITech, paste the affiliate link between the quotes. One change updates all 3 languages.
   Empty = the button goes to the brand's normal website. */
var CERTITECH_LINKS = {
  coursera: '',   // Coursera (Impact)
  whizlabs: '',   // Whizlabs (Awin)
  nordvpn:  'https://go.nordvpn.net/aff_c?offer_id=15&aff_id=164319&url_id=902',   // NordVPN (direct program)
  nordpass: 'https://go.nordpass.io/aff_c?offer_id=488&aff_id=164319&url_id=9356'    // NordPass (same NordVPN affiliate account)
};
document.querySelectorAll('a[data-aff]').forEach(function (a) {
  var u = CERTITECH_LINKS[a.getAttribute('data-aff')];
  if (u) a.href = u;
});
