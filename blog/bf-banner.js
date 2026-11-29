/* Black Friday 2026 banner. Shows until Dec 1, 2026 00:00 ET (05:00 UTC), then hides itself. Marketing. */
(function(){
  if (Date.now() >= Date.UTC(2026,11,1,5,0,0)) return;
  var fr = (document.documentElement.lang||'').toLowerCase().indexOf('fr')===0;
  var src = (document.body && document.body.dataset && document.body.dataset.bfsrc) || 'website';
  var url = 'https://play.google.com/store/apps/details?id=com.maplebooksoftware.maplebook&referrer=utm_source%3Dwebsite%26utm_medium%3Dbanner%26utm_campaign%3Dblackfriday2026';
  var d = document.createElement('div');
  d.setAttribute('role','region'); d.setAttribute('aria-label', fr?'Offre du Vendredi fou':'Black Friday offer');
  d.style.cssText='background:#A62C2B;color:#fff;padding:10px 16px;text-align:center;font-size:15px;line-height:1.4';
  var a = document.createElement('a'); a.href=url; a.rel='noopener'; a.style.cssText='color:#fff;text-decoration:underline;font-weight:600;white-space:nowrap';
  var p = document.createElement('div'); var b = document.createElement('strong');
  var s = document.createElement('div'); s.style.cssText='font-size:12.5px;opacity:.9;margin-top:2px';
  if (fr) {
    b.textContent='Vendredi fou : ';
    p.appendChild(b); p.appendChild(document.createTextNode('MapleBook Plus à 99 ¢ pour le premier mois. Nouveaux abonnés, forfait mensuel, jusqu’au 30 novembre, 23 h 59 (HE). '));
    a.textContent='Mettez l’appli à jour sur Google Play →';
    s.textContent='Puis 9,99 $ par mois, renouvellement automatique, annulez quand vous voulez dans Google Play. Canada seulement.';
  } else {
    b.textContent='Black Friday: ';
    p.appendChild(b); p.appendChild(document.createTextNode('MapleBook Plus is 99¢ for your first month. New subscribers, monthly plan, until Nov 30, 11:59 pm ET. '));
    a.textContent='Update the app on Google Play →';
    s.textContent='Then $9.99/month, renews automatically, cancel anytime in Google Play. Canada only.';
  }
  p.appendChild(a); d.appendChild(p); d.appendChild(s);
  document.body.insertBefore(d, document.body.firstChild.nextSibling || null);
})();
