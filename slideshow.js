const slideshow = document.querySelector(".hero-figure");
const slides = [...slideshow.querySelectorAll(".hero-slide")];
const controls = slideshow.querySelector(".slideshow-controls");
const toggle = slideshow.querySelector(".slideshow-toggle");
const [pauseLabel, playLabel] = toggle.querySelectorAll("span");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let currentSlide = 0;
let rotation;

function nextPhoto() {
  slides[currentSlide].hidden = true;
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].hidden = false;
}

function setPlaying(playing) {
  clearInterval(rotation);
  rotation = playing ? setInterval(nextPhoto, 5000) : undefined;
  pauseLabel.hidden = !playing;
  playLabel.hidden = playing;
}

toggle.addEventListener("click", () => setPlaying(rotation === undefined));
slideshow.querySelector(".slideshow-next").addEventListener("click", () => {
  setPlaying(false);
  nextPhoto();
});
reducedMotion.addEventListener("change", event => {
  if (event.matches) setPlaying(false);
});

controls.hidden = false;
setPlaying(!reducedMotion.matches);
