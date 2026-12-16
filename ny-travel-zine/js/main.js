(function () {
  const PAGES = [
    'Portada', 'Mapa', 'Fotos', 'Atardecer',
    'Polaroids', 'Comida', 'Estatua', 'Crónica'
  ];

  const stage = document.getElementById('stage');
  const book = document.getElementById('book');
  const counter = document.getElementById('counter');
  const hint = document.getElementById('hint');
  const btnPrev = document.getElementById('prev');
  const btnNext = document.getElementById('next');
  const btnFirst = document.getElementById('first');
  const btnFull = document.getElementById('full');

  const flip = new St.PageFlip(book, {
    width: 699,
    height: 1000,
    size: 'stretch',
    minWidth: 220,
    maxWidth: 1400,
    minHeight: 320,
    maxHeight: 2000,
    showCover: true,
    usePortrait: true,
    autoSize: true,
    drawShadow: true,
    maxShadowOpacity: 0.45,
    flippingTime: 850,
    mobileScrollSupport: false,
    swipeDistance: 30,
    clickEventForward: false,
    startPage: 0
  });

  flip.loadFromHTML(document.querySelectorAll('.page'));

  function update() {
    const i = flip.getCurrentPageIndex();
    const total = flip.getPageCount();
    counter.textContent = (PAGES[i] || '') + ' · ' + (i + 1) + '/' + total;
    btnPrev.disabled = i <= 0;
    btnFirst.disabled = i <= 0;
    btnNext.disabled = i >= total - 1;

    // En modo doble página, centramos la portada y la contratapa (que se ven solas)
    let shift = 0;
    if (flip.getOrientation() === 'landscape') {
      if (i === 0) shift = -25;
      else if (i === total - 1) shift = 25;
    }
    stage.style.transform = 'translateX(' + shift + '%)';
  }

  flip.on('flip', () => { update(); hint.classList.add('hide'); });
  flip.on('init', update);
  update();

  btnPrev.addEventListener('click', () => flip.flipPrev());
  btnNext.addEventListener('click', () => flip.flipNext());
  btnFirst.addEventListener('click', () => flip.flip(0));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') flip.flipNext();
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') flip.flipPrev();
    else if (e.key === 'Home') flip.flip(0);
    else if (e.key === 'End') flip.flip(flip.getPageCount() - 1);
  });

  btnFull.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      (document.documentElement.requestFullscreen || function () {}).call(document.documentElement);
    } else {
      document.exitFullscreen();
    }
  });
  if (!document.documentElement.requestFullscreen) btnFull.hidden = true;

  setTimeout(() => hint.classList.add('hide'), 6000);
})();
