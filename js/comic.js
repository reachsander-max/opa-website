(function () {
  var img = document.getElementById('lightbox-img');
  var full = document.getElementById('comic-full');
  var box = document.getElementById('gallery-lightbox');
  var start = document.querySelector('.comic-start[href="#scan-2"]');
  if (!img || !full || !box) return;
  function sync() {
    var src = img.getAttribute('src');
    if (src) full.setAttribute('href', src);
  }
  new MutationObserver(sync).observe(img, { attributes: true, attributeFilter: ['src'] });
  if (start) start.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    var first = document.querySelector('#scan-2 a');
    if (first) { e.preventDefault(); first.click(); }
  });
  box.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = [document.getElementById('lightbox-close'), document.getElementById('lightbox-prev'), document.getElementById('lightbox-next'), full];
    var i = f.indexOf(document.activeElement);
    e.preventDefault();
    e.stopPropagation();
    f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }, true);
})();
