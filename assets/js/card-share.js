// Share button on the business-card pages (/oksana, /valentin)
(function () {
  var btn = document.getElementById('share');
  if (!btn) return;
  var label = btn.querySelector('span'), url = btn.getAttribute('data-url'), title = btn.getAttribute('data-title');
  function done(t) { label.textContent = t; setTimeout(function () { label.textContent = 'Share this page'; }, 2200); }
  btn.addEventListener('click', function () {
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { done('Link copied'); }, function () { done(url); });
    } else { done(url); }
  });
})();
