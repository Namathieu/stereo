(function () {
  'use strict';

  /* ========================================================================
     1. Gestion du thème Clair / Sombre
     ======================================================================== */
  const STORAGE_KEY = 'stereopoly-theme';
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      if (themeMeta) themeMeta.setAttribute('content', '#0c0e12');
    } else {
      root.removeAttribute('data-theme');
      if (themeMeta) themeMeta.setAttribute('content', '#ffffff');
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  }

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
      toggleBtn.setAttribute(
        'aria-label',
        next === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'
      );
    });
  }

  /* ========================================================================
     2. Recherche & Filtres sur la page d'accueil
     ======================================================================== */
  const searchInput = document.getElementById('job-search');
  const searchClear = document.getElementById('search-clear');
  const catTabs = Array.from(document.querySelectorAll('.cat-tab'));
  const quickChips = Array.from(document.querySelectorAll('.quick-chip'));
  const categoryBlocks = Array.from(document.querySelectorAll('.category-block'));
  const jobCards = Array.from(document.querySelectorAll('.job-card'));
  const resultsCount = document.getElementById('results-count');
  const resetBtn = document.getElementById('reset-filters');
  const emptyState = document.getElementById('empty-state');
  const emptyResetBtn = document.getElementById('empty-reset');

  if (jobCards.length > 0 && catTabs.length > 0) {
    let activeCat = 'all';
    let activeQuick = 'all';
    let query = '';

    function normalize(str) {
      return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    function updateDirectory() {
      const q = normalize(query.trim());
      let visibleTotal = 0;

      categoryBlocks.forEach(function (block) {
        const blockCat = block.getAttribute('data-cat');
        const catMatches = activeCat === 'all' || blockCat === activeCat;
        const cards = Array.from(block.querySelectorAll('.job-card'));
        let blockVisible = 0;

        cards.forEach(function (card) {
          if (!catMatches) {
            card.classList.add('is-hidden');
            return;
          }

          let quickMatches = true;
          if (activeQuick === 'no-diploma') {
            quickMatches = card.getAttribute('data-diploma') === 'none';
          } else if (activeQuick === 'public') {
            quickMatches = card.getAttribute('data-sector') === 'public';
          } else if (activeQuick === 'prive') {
            quickMatches = card.getAttribute('data-sector') === 'prive';
          } else if (activeQuick === 'spec') {
            quickMatches = card.getAttribute('data-spec') === 'yes';
          }

          const haystack = normalize(card.getAttribute('data-search') || card.textContent);
          const searchMatches = !q || haystack.indexOf(q) !== -1;

          if (quickMatches && searchMatches) {
            card.classList.remove('is-hidden');
            blockVisible += 1;
            visibleTotal += 1;
          } else {
            card.classList.add('is-hidden');
          }
        });

        block.classList.toggle('is-hidden', blockVisible === 0);
        const countEl = block.querySelector('.category-count');
        if (countEl) {
          countEl.textContent =
            blockVisible === 1 ? '1 métier' : blockVisible + ' métiers';
        }
      });

      const isFiltered = activeCat !== 'all' || activeQuick !== 'all' || q.length > 0;
      if (resultsCount) {
        if (visibleTotal === jobCards.length && !isFiltered) {
          resultsCount.innerHTML =
            'Affichage des <strong>' + jobCards.length + ' métiers</strong> répartis en 8 domaines';
        } else {
          resultsCount.innerHTML =
            '<strong>' +
            visibleTotal +
            '</strong> ' +
            (visibleTotal > 1 ? 'métiers trouvés' : 'métier trouvé') +
            ' sur ' +
            jobCards.length;
        }
      }

      if (resetBtn) resetBtn.classList.toggle('is-visible', isFiltered);
      if (searchClear) searchClear.classList.toggle('is-visible', query.length > 0);
      if (emptyState) emptyState.classList.toggle('is-visible', visibleTotal === 0);
    }

    function resetAll() {
      activeCat = 'all';
      activeQuick = 'all';
      query = '';
      if (searchInput) searchInput.value = '';
      catTabs.forEach(function (t) {
        const active = t.getAttribute('data-cat') === 'all';
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      quickChips.forEach(function (c) {
        const active = c.getAttribute('data-quick') === 'all';
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      updateDirectory();
    }

    catTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeCat = tab.getAttribute('data-cat') || 'all';
        catTabs.forEach(function (t) {
          const isCurrent = t === tab;
          t.classList.toggle('is-active', isCurrent);
          t.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        });
        updateDirectory();
      });
    });

    quickChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        const val = chip.getAttribute('data-quick') || 'all';
        activeQuick = activeQuick === val && val !== 'all' ? 'all' : val;
        quickChips.forEach(function (c) {
          const isCurrent = c.getAttribute('data-quick') === activeQuick;
          c.classList.toggle('is-active', isCurrent);
          c.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        });
        updateDirectory();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        query = e.target.value;
        updateDirectory();
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', function () {
        query = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        updateDirectory();
      });
    }

    if (resetBtn) resetBtn.addEventListener('click', resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

    // Gérer les ancres directes (#cat-sans-diplome, etc.)
    const hash = window.location.hash;
    if (hash && hash.startsWith('#cat-')) {
      const targetCat = hash.replace('#cat-', '');
      const matchingTab = catTabs.find(function (t) {
        return t.getAttribute('data-cat') === targetCat;
      });
      if (matchingTab) {
        matchingTab.click();
      }
    }
  }

  /* ========================================================================
     3. Pages Tutoriels : Déplier/Replier toutes les lois + Sommaire actif
     ======================================================================== */
  const lawsToggle = document.getElementById('toggle-all-laws');
  if (lawsToggle) {
    const lawCards = Array.from(document.querySelectorAll('.law-card'));
    lawsToggle.addEventListener('click', function () {
      const allOpen = lawCards.every(function (d) { return d.open; });
      lawCards.forEach(function (d) { d.open = !allOpen; });
      lawsToggle.textContent = allOpen ? 'Tout déplier' : 'Tout replier';
    });
  }

  const tocLinks = Array.from(document.querySelectorAll('.toc-list a[href^="#"]'));
  if (tocLinks.length > 0 && 'IntersectionObserver' in window) {
    const sections = tocLinks
      .map(function (link) {
        const id = link.getAttribute('href').slice(1);
        return { link: link, el: document.getElementById(id) };
      })
      .filter(function (item) { return item.el !== null; });

    if (sections.length > 0) {
      sections[0].link.classList.add('is-current');
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              sections.forEach(function (s) {
                s.link.classList.toggle('is-current', s.el === entry.target);
              });
            }
          });
        },
        { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
      );
      sections.forEach(function (s) { observer.observe(s.el); });
    }
  }

  /* ========================================================================
     4. Zoom Lightbox sur les captures d'écran de cours
     ======================================================================== */
  const figureImgs = Array.from(document.querySelectorAll('.course-figure img'));
  if (figureImgs.length > 0) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Aperçu agrandi de la capture');
    overlay.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="Fermer">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
      '</button>' +
      '<div class="lightbox-inner"><img src="" alt=""><div class="lightbox-caption"></div></div>';
    document.body.appendChild(overlay);

    const lbImg = overlay.querySelector('img');
    const lbCap = overlay.querySelector('.lightbox-caption');
    const lbClose = overlay.querySelector('.lightbox-close');

    function closeLightbox() {
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    figureImgs.forEach(function (img) {
      img.addEventListener('click', function () {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
        const fig = img.closest('figure');
        const cap = fig ? fig.querySelector('figcaption span:first-child') || fig.querySelector('figcaption') : null;
        lbCap.textContent = cap ? cap.textContent.trim() : '';
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeLightbox();
    });
  }

  /* ========================================================================
     5. Mini-quiz interactif de validation de cours
     ======================================================================== */
  const quizItems = Array.from(document.querySelectorAll('.quiz-item'));
  if (quizItems.length > 0) {
    const scoreEl = document.getElementById('quiz-score');
    const resetQuizBtn = document.getElementById('quiz-reset');
    let answered = 0;
    let correct = 0;

    function updateScore() {
      if (!scoreEl) return;
      if (answered === 0) {
        scoreEl.textContent = 'Répondez aux ' + quizItems.length + ' mises en situation pour vérifier vos acquis';
      } else {
        scoreEl.textContent = 'Score : ' + correct + ' / ' + quizItems.length + ' (' + answered + ' répondu' + (answered > 1 ? 'es' : 'e') + ')';
      }
    }

    quizItems.forEach(function (item) {
      const opts = Array.from(item.querySelectorAll('.quiz-opt'));
      const fb = item.querySelector('.quiz-feedback');
      const explanation = item.getAttribute('data-explanation') || '';

      opts.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (item.getAttribute('data-answered') === 'yes') return;
          item.setAttribute('data-answered', 'yes');
          answered += 1;

          const isRight = btn.getAttribute('data-correct') === 'true';
          if (isRight) {
            correct += 1;
            btn.classList.add('is-correct');
          } else {
            btn.classList.add('is-wrong');
            opts.forEach(function (o) {
              if (o.getAttribute('data-correct') === 'true') o.classList.add('is-correct');
            });
          }

          opts.forEach(function (o) { o.disabled = true; });
          if (fb) {
            fb.className = 'quiz-feedback is-visible ' + (isRight ? 'is-good' : 'is-bad');
            fb.innerHTML = '<strong>' + (isRight ? 'Bonne réponse.' : 'Attention :') + '</strong> ' + explanation;
          }
          updateScore();
        });
      });
    });

    if (resetQuizBtn) {
      resetQuizBtn.addEventListener('click', function () {
        answered = 0;
        correct = 0;
        quizItems.forEach(function (item) {
          item.removeAttribute('data-answered');
          item.querySelectorAll('.quiz-opt').forEach(function (o) {
            o.disabled = false;
            o.classList.remove('is-correct', 'is-wrong');
          });
          const fb = item.querySelector('.quiz-feedback');
          if (fb) {
            fb.className = 'quiz-feedback';
            fb.textContent = '';
          }
        });
        updateScore();
      });
    }

    updateScore();
  }
})();
