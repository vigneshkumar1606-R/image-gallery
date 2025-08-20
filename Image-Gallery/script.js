let currentIndex = 0;
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const images = document.querySelectorAll(".gallery-item img");

// Open Lightbox
function openLightbox(img) {
  lightbox.style.display = "flex";
  lightboxImg.src = img.src;
  currentIndex = Array.from(images).indexOf(img);
}

// Close Lightbox
function closeLightbox() {
  lightbox.style.display = "none";
}

// Next / Prev
function changeSlide(n) {
  currentIndex += n;
  if (currentIndex >= images.length) currentIndex = 0;
  if (currentIndex < 0) currentIndex = images.length - 1;
  lightboxImg.src = images[currentIndex].src;
}

// Filter Function
function filterSelection(category) {
  let items = document.querySelectorAll(".gallery-item");
  items.forEach(item => {
    if (category === "all" || item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}