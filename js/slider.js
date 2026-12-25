(() => {
  const slider = document.getElementById("promoSlider");
  if (!slider) return;
  const slides = [...slider.querySelectorAll(".slide")];
  const dots = document.getElementById("sliderDots");
  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `نمایش اسلاید ${i + 1}`);
    dot.addEventListener("click", () => show(i));
    dots.appendChild(dot);
  });

  function show(index) {
    slides[current].classList.remove("active");
    const oldVideo = slides[current].querySelector("video");
    if (oldVideo) oldVideo.pause();
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    [...dots.children].forEach((d, i) => {
      d.classList.toggle("active", i === current);
      d.setAttribute("aria-current", i === current ? "true" : "false");
    });
    resetTimer();
  }
  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!document.hidden && !slides[current].querySelector("video")) show(current + 1);
    }, 6000);
  }
  document.getElementById("slidePrev").addEventListener("click", () => show(current - 1));
  document.getElementById("slideNext").addEventListener("click", () => show(current + 1));
  show(0);
})();
