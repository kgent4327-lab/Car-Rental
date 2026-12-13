/* ===== Filtrimi i makinave ===== */
const filters = document.querySelectorAll(".filter");
const cars = document.querySelectorAll(".car");

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    cars.forEach(c => c.classList.toggle("hidden", f !== "all" && c.dataset.category !== f));
  });
});