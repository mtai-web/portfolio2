const pricingContainer = document.querySelector(".pricing-container");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");
const pricingItems = document.querySelectorAll(".pricing-item");

let currentIndex = 0;

function updateSlider() {
  const itemWidth = pricingItems[0].offsetWidth;
  const gap = 24;
  const moveWidth = itemWidth + gap;

  pricingContainer.style.transform = `translateX(-${currentIndex * moveWidth}px)`;
}

nextBtn.addEventListener("click", function () {
  const visibleCount = 3;
  const maxIndex = pricingItems.length - visibleCount;

  if (currentIndex < maxIndex) {
    currentIndex++;
  }

  updateSlider();
});

prevBtn.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--;
  }

  updateSlider();
});

const pageTop = document.querySelector(".page-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 500) {
        pageTop.classList.add("show");
    } else {
        pageTop.classList.remove("show");
    }
});

pageTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const fadeItems = document.querySelectorAll(".fade-item");

function showFadeItems() {
  fadeItems.forEach(function (item) {
    const itemTop = item.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (itemTop < windowHeight - 100) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showFadeItems);
window.addEventListener("load", showFadeItems);