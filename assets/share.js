/* Share buttons for story pages: top, middle (long stories only) and bottom. */
(function () {
  var url = location.origin + location.pathname;
  var title = (document.querySelector('meta[property="og:title"]') || {}).content || document.title;
  var u = encodeURIComponent(url), t = encodeURIComponent(title);
  var I = {
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>',
    li: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.9 8.9H3.8V20h3.1V8.9zM5.35 3.6a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.2 13.6c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.8-2.8 1.5V8.9H10.2V20h3.1v-5.6c0-1.5.6-2.6 2-2.6s1.8 1.1 1.8 2.6V20h3.1v-6.4z"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></svg>'
  };
  var canNative = !!navigator.share;
  function btns(labels) {
    var h = '';
    if (canNative) h += '<button type="button" class="sh-b sh-native" aria-label="Share" title="Share">' + I.share + (labels ? '<span>Share</span>' : '') + '</button>';
    h += '<a class="sh-b" href="https://www.facebook.com/sharer/sharer.php?u=' + u + '" target="_blank" rel="noopener" aria-label="Share on Facebook" title="Facebook">' + I.fb + (labels ? '<span>Facebook</span>' : '') + '</a>';
    h += '<a class="sh-b" href="https://www.linkedin.com/sharing/share-offsite/?url=' + u + '" target="_blank" rel="noopener" aria-label="Share on LinkedIn" title="LinkedIn">' + I.li + (labels ? '<span>LinkedIn</span>' : '') + '</a>';
    h += '<a class="sh-b" href="https://twitter.com/intent/tweet?url=' + u + '&text=' + t + '" target="_blank" rel="noopener" aria-label="Share on X" title="X">' + I.x + (labels ? '<span>X</span>' : '') + '</a>';
    h += '<a class="sh-b" href="mailto:?subject=' + t + '&body=' + encodeURIComponent(title + '\n\n' + url) + '" aria-label="Forward by email" title="Email">' + I.mail + (labels ? '<span>Email</span>' : '') + '</a>';
    h += '<button type="button" class="sh-b sh-copy" aria-label="Copy link" title="Copy link">' + I.link + (labels ? '<span>Copy link</span>' : '') + '</button>';
    return h;
  }
  function wire(root) {
    var n = root.querySelector('.sh-native');
    if (n) n.addEventListener('click', function () { navigator.share({ title: title, url: url }).catch(function () {}); });
    var c = root.querySelector('.sh-copy');
    if (c) c.addEventListener('click', function () {
      var done = function () { var s = c.querySelector('span'); c.classList.add('ok'); if (s) s.textContent = 'Copied'; c.setAttribute('aria-label', 'Link copied');
        setTimeout(function () { c.classList.remove('ok'); if (s) s.textContent = 'Copy link'; c.setAttribute('aria-label', 'Copy link'); }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt('Copy this link:', url); });
      else prompt('Copy this link:', url);
    });
  }
  // top: small icon row under the headline
  var top = document.querySelector('[data-share="top"]');
  if (top) { top.innerHTML = btns(false); wire(top); }
  // middle: long stories only, after the paragraph closest to halfway
  var body = document.querySelector('.story .body');
  if (body) {
    var ps = [].filter.call(body.children, function (e) { return e.tagName === 'P'; });
    if (ps.length >= 10) {
      var mid = document.createElement('div');
      mid.className = 'sh-mid';
      mid.innerHTML = '<p>Know someone who would be inspired by this story?</p><div class="sh-row">' + btns(false) + '</div>';
      ps[Math.floor(ps.length / 2)].after(mid); wire(mid);
    }
  }
  // bottom: labeled buttons after the story
  var bot = document.querySelector('[data-share="bottom"]');
  if (bot) { bot.innerHTML = '<h2>Share this story</h2><p>Every share helps another family get connected to hope.</p><div class="sh-row sh-lg">' + btns(false) + '</div>'; wire(bot); }
})();
