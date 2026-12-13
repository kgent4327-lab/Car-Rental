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