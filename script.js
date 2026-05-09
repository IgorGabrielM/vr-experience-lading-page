// VR Experience — scripts

// ── Carrossel Hero ──
(function () {
  const track = document.querySelector('.carousel-track');
  if (!track) return;

  const dots = document.querySelectorAll('.dot');
  const btnPrev = document.querySelector('.carousel-btn.prev');
  const btnNext = document.querySelector('.carousel-btn.next');
  const total = dots.length;
  let current = 0;
  let timer;

  function goTo(index) {
    current = (index + total) % total;
    const slideWidth = track.parentElement.offsetWidth;
    track.style.transform = `translateX(-${current * slideWidth}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 4500);
  }

  btnPrev.addEventListener('click', () => { goTo(current - 1); startTimer(); });
  btnNext.addEventListener('click', () => { goTo(current + 1); startTimer(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => { goTo(+dot.dataset.index); startTimer(); });
  });

  startTimer();
})();