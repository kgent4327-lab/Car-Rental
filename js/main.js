/* ===== Menuja per celular ===== */
const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");
menuBtn.addEventListener("click", () => navList.classList.toggle("open"));

/* ===== Show / Hide Password ===== */
document.querySelectorAll(".toggle-pw").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.textContent = show ? "Fshih" : "Shfaq";
  });
});


/* ===== Validimi i formulareve ===== */
function showMsg(text, ok) {
  const msg = document.getElementById("msg");
  msg.textContent = text;
  msg.className = "msg " + (ok ? "ok" : "err");
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    showMsg("Hyrja u krye me sukses!", true);
  });
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", e => {
    e.preventDefault();
    const p1 = document.getElementById("rpassword").value;
    const p2 = document.getElementById("rpassword2").value;
    if (p1 !== p2) return showMsg("Fjalekalimet nuk perputhen!", false);
    showMsg("Regjistrimi u krye me sukses!", true);
    registerForm.reset();
  });
}


/* ===== Lightbox per fotot ===== */
const box = document.createElement("div");
box.className = "lightbox";
box.innerHTML = '<span class="lb-close">&times;</span><img alt=""><p></p>';
document.body.appendChild(box);
const lbImg = box.querySelector("img");
const lbText = box.querySelector("p");

document.querySelectorAll(".car-img img, .gallery-item img").forEach(img => {
  img.addEventListener("click", () => {
    lbImg.src = img.src;
    lbText.textContent = img.alt;
    box.classList.add("open");
  });
});
box.addEventListener("click", () => box.classList.remove("open"));
document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });

/* ===== Kalkulatori i cmimit ===== */
const calcCar = document.getElementById("calcCar");
if (calcCar) {
  const calcDays = document.getElementById("calcDays");
  const calcTotal = document.getElementById("calcTotal");
  const update = () => {
    calcTotal.textContent = Number(calcCar.value) * Math.max(1, Number(calcDays.value) || 1);
  };
  calcCar.addEventListener("change", update);
  calcDays.addEventListener("input", update);
  update();
}


/* ===== Numeruesi i statistikave ===== */
document.querySelectorAll(".count").forEach(el => {
  const target = Number(el.dataset.target);
  const step = Math.max(1, Math.ceil(target / 60));
  let value = 0;
  const timer = setInterval(() => {
    value = Math.min(target, value + step);
    el.textContent = value;
    if (value === target) clearInterval(timer);
  }, 25);
});