// SCROLL FADE-IN
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
  threshold: 0.1,
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

// FILTER FUNCTIONALITY
const filterBtns = document.querySelectorAll(".filter-buttons button");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    galleryItems.forEach(item => {
      if (filter === "all" || item.classList.contains(filter)) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});

// LOAD MORE FUNCTIONALITY
const loadMoreBtn = document.getElementById("loadMoreBtn");
loadMoreBtn.addEventListener("click", () => {
  const hiddenItems = document.querySelectorAll(".gallery-item.hidden");
  hiddenItems.forEach(item => item.classList.remove("hidden"));
  loadMoreBtn.style.display = "none"; // hide button after loading
});

// LIGHTBOX
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");

galleryItems.forEach(img => {
  img.addEventListener("click", e => {
    if (!img.classList.contains("hidden")) {
      lightbox.style.display = "flex";
      lightboxImg.src = img.querySelector("img").src;
    }
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", e => {
  if (e.target !== lightboxImg) {
    lightbox.style.display = "none";
  }
});
