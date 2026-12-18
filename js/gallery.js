(function () {
  var root = document.getElementById('gallery-app');
  if (!root) return;

  var isNl = (document.documentElement.lang || '').toLowerCase().indexOf('nl') === 0;
  var base = root.getAttribute('data-base') || '';
  var jsonUrl = base + (root.getAttribute('data-json') || 'assets/gallery/data.json');

  var NL_COUNTRIES = {
    'Afghanistan': 'Afghanistan',
    'Albania': 'Albanië',
    'Algeria': 'Algerije',
    'Argentina': 'Argentinië',
    'Azerbaijan': 'Azerbeidzjan',
    'Bhutan': 'Bhutan',
    'Bolivia': 'Bolivia',
    'Bosnia and Herzegovina': 'Bosnië en Herzegovina',
    'Brazil': 'Brazilië',
    'Bulgaria': 'Bulgarije',
    'Burma': 'Birma',
    'Canada': 'Canada',
    'Chile': 'Chili',
    'China': 'China',
    'Congo': 'Congo',
    'Croatia': 'Kroatië',
    'Czech Republic': 'Tsjechië',
    'Denmark': 'Denemarken',
    'Egypt': 'Egypte',
    'Estonia': 'Estland',
    'Ethiopia': 'Ethiopië',
    'Finland': 'Finland',
    'France': 'Frankrijk',
    'Germany': 'Duitsland',
    'Ghana': 'Ghana',
    'Greece': 'Griekenland',
    'Guatemala': 'Guatemala',
    'Hungary': 'Hongarije',
    'India': 'India',
    'Indonesia': 'Indonesië',
    'Iran': 'Iran',
    'Ireland': 'Ierland',
    'Israel': 'Israël',
    'Italy': 'Italië',
    'Ivory Coast': 'Ivoorkust',
    'Japan': 'Japan',
    'Kenya': 'Kenia',
    'Korea': 'Korea',
    'Latvia': 'Letland',
    'Libya': 'Libië',
    'Lithuania': 'Litouwen',
    'Macedonia': 'Macedonië',
    'Malaysia': 'Maleisië',
    'Mali': 'Mali',
    'Mauritania': 'Mauritanië',
    'Mexico': 'Mexico',
    'Mongolia': 'Mongolië',
    'Morocco': 'Marokko',
    'Namibia': 'Namibië',
    'Nepal': 'Nepal',
    'Netherlands': 'Nederland',
    'Niger': 'Niger',
    'Norway': 'Noorwegen',
    'Oman': 'Oman',
    'Pakistan': 'Pakistan',
    'Peru': 'Peru',
    'Philippines': 'Filipijnen',
    'Poland': 'Polen',
    'Romania': 'Roemenië',
    'Russia': 'Rusland',
    'Senegal': 'Senegal',
    'Serbia': 'Servië',
    'Singapore': 'Singapore',
    'Somalia': 'Somalië',
    'South Africa': 'Zuid-Afrika',
    'Spain': 'Spanje',
    'Sweden': 'Zweden',
    'Syria': 'Syrië',
    'Tanzania': 'Tanzania',
    'Tibet': 'Tibet',
    'Trinidad': 'Trinidad',
    'Turkey': 'Turkije',
    'Turkmenistan': 'Turkmenistan',
    'Ukraine': 'Oekraïne',
    'United Kingdom': 'Verenigd Koninkrijk',
    'USA': 'VS',
    'Vietnam': 'Vietnam',
    'Zambia': 'Zambia',
    'Other': 'Overig'
  };

  var T = isNl ? {
    all: 'Alle landen',
    itemsLabel: 'Collectienr.',
    showing: function (n, total) { return n + ' van ' + total + ' foto’s'; },
    empty: 'Geen foto’s gevonden voor deze selectie.',
    loadError: 'De fotogalerij kon niet worden geladen.',
    openPhoto: function (label) { return 'Open foto: ' + label; },
    unlabelled: 'Archieffoto (zonder bijschrift)',
    showAllCountries: function (n) { return 'Toon alle ' + n + ' landen en regio’s'; },
    showFewerCountries: 'Toon minder landen'
  } : {
    all: 'All countries',
    itemsLabel: 'Item',
    showing: function (n, total) { return 'Showing ' + n + ' of ' + total + ' photos'; },
    empty: 'No photos match your filter or search.',
    loadError: 'Could not load the photo gallery.',
    openPhoto: function (label) { return 'Open photo: ' + label; },
    unlabelled: 'Archival photograph (unlabelled)',
    showAllCountries: function (n) { return 'Show all ' + n + ' countries & regions'; },
    showFewerCountries: 'Show fewer countries'
  };

  function displayCountry(c) {
    return isNl ? (NL_COUNTRIES[c] || c) : c;
  }

  var searchInput = document.getElementById('gallery-search');
  var clearBtn = document.getElementById('gallery-clear');
  var statusEl = document.getElementById('gallery-status');
  var filtersEl = document.getElementById('gallery-filters');
  var filtersToggle = document.getElementById('gallery-filters-toggle');
  var gridEl = document.getElementById('gallery-grid');

  var lb = document.getElementById('gallery-lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbTitle = document.getElementById('lightbox-title');
  var lbCountry = document.getElementById('lightbox-country');
  var lbItems = document.getElementById('lightbox-items');
  var lbCounter = document.getElementById('lightbox-counter');
  var lbPrev = document.getElementById('lightbox-prev');
  var lbNext = document.getElementById('lightbox-next');
  var lbClose = document.getElementById('lightbox-close');

  var allPhotos = [];
  var filteredPhotos = [];
  var activeCountry = 'ALL';
  var searchQuery = '';
  var currentIndex = -1;
  var lastFocused = null;
  var filtersExpanded = false;

  function photoLabel(p) {
    var c = displayCountry(p.country);
    if (p.caption) return c + ' — ' + p.caption;
    if (p.country === 'Other') return T.unlabelled;
    return c;
  }

  function renderFilters() {
    var counts = {};
    for (var i = 0; i < allPhotos.length; i++) {
      var c = allPhotos[i].country;
      counts[c] = (counts[c] || 0) + 1;
    }
    var countries = Object.keys(counts).sort(function (a, b) {
      if (a === 'Other') return 1;
      if (b === 'Other') return -1;
      return displayCountry(a).localeCompare(displayCountry(b), isNl ? 'nl' : 'en');
    });

    filtersEl.innerHTML = '';
    var frag = document.createDocumentFragment();

    function makeBtn(key, label, count) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill' + (activeCountry === key ? ' active' : '');
      btn.setAttribute('aria-pressed', activeCountry === key ? 'true' : 'false');
      btn.setAttribute('data-country', key);
      btn.innerHTML = '<span class="filter-label"></span> <span class="filter-count"></span>';
      btn.querySelector('.filter-label').textContent = label;
      btn.querySelector('.filter-count').textContent = String(count);
      btn.addEventListener('click', function () {
        activeCountry = key;
        updateFilterButtons();
        applyFilter();
      });
      return btn;
    }

    frag.appendChild(makeBtn('ALL', T.all, allPhotos.length));
    for (var j = 0; j < countries.length; j++) {
      var key = countries[j];
      frag.appendChild(makeBtn(key, displayCountry(key), counts[key]));
    }
    filtersEl.appendChild(frag);

    if (filtersToggle) {
      filtersToggle.textContent = filtersExpanded ? T.showFewerCountries : T.showAllCountries(countries.length);
      filtersToggle.setAttribute('aria-expanded', filtersExpanded ? 'true' : 'false');
    }
  }

  function updateFilterButtons() {
    var btns = filtersEl.querySelectorAll('.filter-pill');
    for (var i = 0; i < btns.length; i++) {
      var isAct = btns[i].getAttribute('data-country') === activeCountry;
      btns[i].classList.toggle('active', isAct);
      btns[i].setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
  }

  function applyFilter() {
    var q = searchQuery.trim().toLowerCase();
    filteredPhotos = allPhotos.filter(function (p) {
      if (activeCountry !== 'ALL' && p.country !== activeCountry) return false;
      if (!q) return true;
      var hay = (
        p.country + ' ' +
        displayCountry(p.country) + ' ' +
        (p.caption || '') + ' ' +
        (p.items || '')
      ).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    statusEl.textContent = T.showing(filteredPhotos.length, allPhotos.length);
    if (clearBtn) {
      clearBtn.hidden = !(q || activeCountry !== 'ALL');
    }
    renderGrid();
  }

  function renderGrid() {
    gridEl.innerHTML = '';
    if (!filteredPhotos.length) {
      var p = document.createElement('p');
      p.className = 'gallery-empty';
      p.textContent = T.empty;
      gridEl.appendChild(p);
      return;
    }

    var frag = document.createDocumentFragment();
    for (var i = 0; i < filteredPhotos.length; i++) {
      (function (idx) {
        var item = filteredPhotos[idx];
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'gallery-card';
        card.setAttribute('aria-label', T.openPhoto(photoLabel(item)));

        var frame = document.createElement('span');
        frame.className = 'gallery-thumb-wrap';

        var img = document.createElement('img');
        img.src = base + item.thumb;
        img.alt = photoLabel(item);
        img.loading = 'lazy';
        img.decoding = 'async';
        frame.appendChild(img);

        var meta = document.createElement('span');
        meta.className = 'gallery-meta';

        var cEl = document.createElement('span');
        cEl.className = 'gallery-country';
        cEl.textContent = displayCountry(item.country);
        meta.appendChild(cEl);

        if (item.caption) {
          var capEl = document.createElement('span');
          capEl.className = 'gallery-caption';
          capEl.textContent = item.caption;
          meta.appendChild(capEl);
        }

        if (item.items) {
          var itEl = document.createElement('span');
          itEl.className = 'gallery-items';
          itEl.textContent = T.itemsLabel + ' ' + item.items;
          meta.appendChild(itEl);
        }

        card.appendChild(frame);
        card.appendChild(meta);
        card.addEventListener('click', function () {
          openLightbox(idx, card);
        });
        frag.appendChild(card);
      })(i);
    }
    gridEl.appendChild(frag);
  }

  function showLightboxIndex(idx) {
    if (!filteredPhotos.length) return;
    currentIndex = (idx + filteredPhotos.length) % filteredPhotos.length;
    var item = filteredPhotos[currentIndex];
    lbImg.src = base + item.full;
    lbImg.alt = photoLabel(item);
    lbImg.width = item.w;
    lbImg.height = item.h;
    lbCountry.textContent = displayCountry(item.country);
    lbTitle.textContent = item.caption || (item.country === 'Other' ? T.unlabelled : displayCountry(item.country));
    if (item.items) {
      lbItems.textContent = T.itemsLabel + ': ' + item.items;
      lbItems.hidden = false;
    } else {
      lbItems.textContent = '';
      lbItems.hidden = true;
    }
    lbCounter.textContent = (currentIndex + 1) + ' / ' + filteredPhotos.length;
    var multi = filteredPhotos.length > 1;
    lbPrev.disabled = !multi;
    lbNext.disabled = !multi;
  }

  function openLightbox(idx, triggerEl) {
    lastFocused = triggerEl || document.activeElement;
    showLightboxIndex(idx);
    lb.hidden = false;
    document.body.classList.add('lightbox-open');
    lbClose.focus();
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.classList.remove('lightbox-open');
    lbImg.removeAttribute('src');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  lbPrev.addEventListener('click', function () { showLightboxIndex(currentIndex - 1); });
  lbNext.addEventListener('click', function () { showLightboxIndex(currentIndex + 1); });
  lbClose.addEventListener('click', closeLightbox);
  lb.addEventListener('click', function (e) {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showLightboxIndex(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showLightboxIndex(currentIndex + 1);
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      applyFilter();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      activeCountry = 'ALL';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      updateFilterButtons();
      applyFilter();
    });
  }

  if (filtersToggle) {
    filtersToggle.addEventListener('click', function () {
      filtersExpanded = !filtersExpanded;
      filtersEl.classList.toggle('expanded', filtersExpanded);
      var count = filtersEl.querySelectorAll('.filter-pill').length - 1;
      filtersToggle.textContent = filtersExpanded ? T.showFewerCountries : T.showAllCountries(count);
      filtersToggle.setAttribute('aria-expanded', filtersExpanded ? 'true' : 'false');
    });
  }

  fetch(jsonUrl)
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (items) {
      allPhotos = items;
      renderFilters();
      applyFilter();
    })
    .catch(function () {
      statusEl.textContent = T.loadError;
    });
})();
