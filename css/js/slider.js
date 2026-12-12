/* ===== Slider ===== */
const slider = document.getElementById("slider");
if (slider) {
  const track = slider.querySelector(".slides");
  const total = track.children.length;
  const dotsBox = document.getElementById("dots");
  let index = 0, timer;

  for (let i = 0; i < total; i++) {
    const d = document.createElement("span");
    d.className = "dot";
    d.addEventListener("click", () => goTo(i));
    dotsBox.appendChild(d);
  }

  function goTo(i) {
    index = (i + total) % total;
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsBox.querySelectorAll(".dot").forEach((d, k) => d.classList.toggle("active", k === index));
    resetTimer();
  }
  function resetTimer() { clearInterval(timer); timer = setInterval(() => goTo(index + 1), 5000); }

  document.getElementById("prev").addEventListener("click", () => goTo(index - 1));
  document.getElementById("next").addEventListener("click", () => goTo(index + 1));
  goTo(0);
}