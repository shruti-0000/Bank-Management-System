// simple utilities used across pages
function showMessage(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.style.display = 'block';
  // auto-hide after 3.5s for non-critical messages
  setTimeout(()=>{ if(el && el.dataset.persistent !== "true") el.style.display = 'none'; }, 3500);
}

function showError(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.style.display = 'block';
}

function confirmDelete(message){
  // custom message optional
  const msg = message || 'Are you sure you want to delete this record?';
  return confirm(msg);
}
// Carousel logic
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n){
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if(i === n) slide.classList.add('active');
  });
}

function moveSlide(step){
  currentSlide = (currentSlide + step + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Auto rotate
setInterval(() => {
  moveSlide(1);
}, 5000);

// Show first slide
document.addEventListener("DOMContentLoaded", () => {
  showSlide(currentSlide);
});
