const presentation = document.querySelector('#presentation');
const dialog = document.querySelector('#image-dialog');

if (presentation) {
  const deck = document.querySelector('#deck');
  const chapters = [...deck.querySelectorAll('.chapter')];
  const chapterSelect = document.querySelector('#chapter');
  const reading = document.querySelector('#reading');
  const fullscreen = document.querySelector('#fullscreen');
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const controls = document.querySelector('.deck-controls');
  const status = document.querySelector('#slide-status');
  let index = 0;
  let readingMode = false;

  function updateChapter(destination, { focus = false, updateURL = false } = {}) {
    index = Math.max(0, Math.min(destination, chapters.length - 1));
    const current = chapters[index];
    for (const chapter of chapters) {
      chapter.hidden = !readingMode && chapter !== current;
      chapter.classList.remove('enter');
    }
    if (!readingMode) current.classList.add('enter');
    chapterSelect.value = current.id;
    previous.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === chapters.length - 1));
    status.textContent = `${index + 1} / ${chapters.length} · ${current.querySelector('h3').textContent}`;
    if (updateURL) window.history.replaceState(null, '', `#${current.id}`);
    if (focus) current.querySelector('h3').focus();
    return current;
  }

  function followHash() {
    const destination = chapters.findIndex(chapter => '#' + chapter.id === location.hash);
    if (destination >= 0) updateChapter(destination).scrollIntoView();
  }

  function move(delta) {
    const destination = index + delta;
    if (destination < 0 || destination >= chapters.length) return;
    updateChapter(destination, { focus: true, updateURL: true });
  }

  document.querySelector('.deck-toolbar').hidden = false;
  deck.classList.add('enhanced');
  controls.hidden = false;
  updateChapter(0);
  followHash();
  window.addEventListener('hashchange', followHash);
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  chapterSelect.addEventListener('change', () => {
    const destination = chapters.findIndex(chapter => chapter.id === chapterSelect.value);
    updateChapter(destination, { focus: true, updateURL: true });
  });
  reading.addEventListener('click', () => {
    readingMode = !readingMode;
    reading.setAttribute('aria-pressed', String(readingMode));
    deck.classList.toggle('enhanced', !readingMode);
    controls.hidden = readingMode;
    updateChapter(index);
  });

  presentation.addEventListener('keydown', event => {
    if (event.defaultPrevented || readingMode || dialog.open || event.altKey || event.ctrlKey ||
        event.metaKey || event.shiftKey || event.target.closest('input, select, textarea, [contenteditable]')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });

  let touchStart;
  deck.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 && !event.target.closest('button, select, input, summary')
      ? event.touches[0] : null;
  }, { passive: true });
  deck.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
  deck.addEventListener('touchend', event => {
    if (!touchStart || readingMode || event.touches.length) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touchStart.clientX;
    const dy = clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
  }, { passive: true });

  if (document.fullscreenEnabled && presentation.requestFullscreen) {
    fullscreen.hidden = false;
    fullscreen.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await presentation.requestFullscreen();
      } catch {
        fullscreen.textContent = 'Fullscreen unavailable';
      }
    });
    document.addEventListener('fullscreenchange', () => {
      fullscreen.textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
    });
  }

  if (dialog.showModal) {
    const preview = dialog.querySelector('img');
    const zoom = dialog.querySelector('#image-zoom');
    zoom.addEventListener('click', () => {
      zoom.setAttribute('aria-pressed', String(dialog.classList.toggle('zoomed')));
    });
    dialog.addEventListener('close', () => {
      dialog.classList.remove('zoomed');
      zoom.setAttribute('aria-pressed', 'false');
    });
    deck.addEventListener('click', event => {
      const link = event.target.closest('.image-link');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.src = link.href;
      preview.alt = link.querySelector('img').alt;
      document.querySelector('#image-caption').textContent = preview.alt;
      dialog.showModal();
    });
  }

  const ballast = document.querySelector('#ballast');
  const ballastData = document.querySelector('#ballast-data');
  const ballastRows = [...ballastData.querySelectorAll('tbody tr')];
  function showBallastResult() {
    const row = ballastRows.find(item => item.cells[0].textContent === ballast.value);
    document.querySelector('#ballast-result').textContent =
      `Factor of safety ${row.cells[1].textContent}. Limiting groundwater ${row.cells[2].textContent} m AOD.`;
  }
  document.querySelector('#ballast-controls').hidden = false;
  ballastData.open = false;
  ballast.addEventListener('change', showBallastResult);
  showBallastResult();
}

const library = document.querySelector('#library-search');
if (library) {
  const discipline = document.querySelector('#discipline');
  const documents = [...document.querySelectorAll('.documents li')];
  const resultCount = document.querySelector('#document-count');
  function filterLibrary() {
    const terms = library.value.toLowerCase().trim().split(/\s+/);
    let matches = 0;
    for (const item of documents) {
      const searchable = (item.textContent + ' ' + item.dataset.keywords).toLowerCase();
      item.hidden = (discipline.value !== 'all' && discipline.value !== item.dataset.discipline) ||
        !terms.every(term => searchable.includes(term));
      if (!item.hidden) matches++;
    }
    resultCount.textContent = matches === 0 ? 'No documents match your search.' :
      `${matches} ${matches === 1 ? 'document' : 'documents'}`;
  }
  document.querySelector('.library-filter').hidden = false;
  library.addEventListener('input', filterLibrary);
  discipline.addEventListener('change', filterLibrary);
  filterLibrary();
}
