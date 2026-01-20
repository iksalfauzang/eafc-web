const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector("ul");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});
const slides = document.querySelectorAll(".slide");
  let currentSlideIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.style.display = "block";
      } else {
        slide.style.display = "none";
      }
    });
  }

  function nextSlide() {
    currentSlideIndex++;
    if (currentSlideIndex >= slides.length) {
      currentSlideIndex = 0;
    }
    showSlide(currentSlideIndex);
  }

  // Set the interval for automatic scrolling (change slide every 3 seconds)
  const interval = setInterval(nextSlide, 3000);

  // Optionally, you can pause the slideshow when hovering over it
  const slideshowContainer = document.querySelector(".slideshow-container");
  slideshowContainer.addEventListener("mouseenter", () => {
    clearInterval(interval);
  });

  slideshowContainer.addEventListener("mouseleave", () => {
    interval = setInterval(nextSlide, 3000);
  });

  // Initial display of the first slide
  showSlide(currentSlideIndex);
