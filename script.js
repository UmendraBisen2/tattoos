const items = [...document.querySelectorAll(".gallery-item")];
const filters = document.querySelectorAll(".filter");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const title = document.querySelector("#lightboxTitle");
const place = document.querySelector("#lightboxPlace");
const position = document.querySelector("#position");
const count = document.querySelector("#photoCount");
let visibleItems = [...items];
let currentIndex = 0;

filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(filter => filter.classList.remove("active"));
  button.classList.add("active");
  const selected = button.dataset.filter;
  items.forEach(item => item.classList.toggle("hide", selected !== "all" && item.dataset.category !== selected));
  visibleItems = items.filter(item => !item.classList.contains("hide"));
  count.textContent = `${String(visibleItems.length).padStart(2, "0")} photographs`;
}));

function showImage(index) {
  currentIndex = (index + visibleItems.length) % visibleItems.length;
  const item = visibleItems[currentIndex];
  const image = item.querySelector("img");
  lightboxImage.src = image.src.replace("w=1200", "w=1800");
  lightboxImage.alt = image.alt;
  title.textContent = item.dataset.title;
  place.textContent = `${item.dataset.place} · ${item.dataset.category}`;
  position.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleItems.length).padStart(2, "0")}`;
}

items.forEach(item => item.addEventListener("click", () => {
  visibleItems = items.filter(card => !card.classList.contains("hide"));
  showImage(visibleItems.indexOf(item));
  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}));

function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelector(".close").addEventListener("click", closeLightbox);
document.querySelector(".next").addEventListener("click", event => { event.stopPropagation(); showImage(currentIndex + 1); });
document.querySelector(".prev").addEventListener("click", event => { event.stopPropagation(); showImage(currentIndex - 1); });
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("show")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") showImage(currentIndex + 1);
  if (event.key === "ArrowLeft") showImage(currentIndex - 1);
});
