/* Book collection: open a cover larger in the site's lightbox (falls back to the image link without JS). */
(function () {
  var grid = document.querySelector('.book-cover-grid');
  var box = document.getElementById('gallery-lightbox');
  if (!grid || !box) return;
  var links = Array.prototype.slice.call(grid.querySelectorAll('.book-cover a'));
  var img = document.getElementById('lightbox-img');
  var title = document.getElementById('lightbox-title');
  var counter = document.getElementById('lightbox-counter');
  var btnClose = document.getElementById('lightbox-close');
  var btnPrev = document.getElementById('lightbox-prev');
  var btnNext = document.getElementById('lightbox-next');
  var current = 0;
  var opener = null;

  function show(i) {
    current = (i + links.length) % links.length;
    var a = links[current];
    var thumb = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = thumb ? thumb.getAttribute('alt') : '';
    var fig = a.parentNode.querySelector('figcaption');
    title.textContent = fig ? fig.textContent : '';
    counter.textContent = (current + 1) + ' / ' + links.length;
  }
  function open(i, from) {
    opener = from;
    show(i);
    box.hidden = false;
    document.body.classList.add('lightbox-open');
    btnClose.focus();
  }
  function close() {
    box.hidden = true;
    document.body.classList.remove('lightbox-open');
    img.src = '';
    if (opener) opener.focus();
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      open(i, a);
    });
  });
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', function () { show(current - 1); });
  btnNext.addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'Tab') {
      var f = [btnClose, btnPrev, btnNext];
      var idx = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
})();

