// Mobile menu toggle
const navbar = document.getElementById("navbar");
const mobileToggle = document.getElementById("mobileToggle");

if (mobileToggle) {
  mobileToggle.addEventListener("click", () => {
    navbar.classList.toggle("mobile-open");
  });
}

// Chapter filter
const filterBtns = document.querySelectorAll(".filter-btn");
const chapterCards = document.querySelectorAll(".chapter-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    chapterCards.forEach(card => {
      card.style.display = (filter === "all" || card.dataset.cat === filter) ? "block" : "none";
    });
  });
});

// Auth Modal (Login / Register with form validation)
let authMode = "login";
const modal = document.getElementById("authModal");
const authMsg = document.getElementById("authMsg");

function openAuth(mode) {
  authMode = mode;
  const isReg = mode === "register";
  document.getElementById("authTitle").textContent = isReg
    ? "Đăng ký tài khoản TinHocPortal"
    : "Đăng nhập TinHocPortal";
  document.getElementById("nameField").style.display = isReg ? "block" : "none";
  document.getElementById("roleField").style.display = isReg ? "block" : "none";
  document.getElementById("authSubmitBtn").textContent = isReg
    ? "Tạo tài khoản & Bắt đầu lặn"
    : "Đăng nhập ngay";
  document.getElementById("authSwitchText").innerHTML = isReg
    ? 'Đã có tài khoản? <a href="#" onclick="openAuth(\'login\'); return false;">Đăng nhập</a>'
    : 'Chưa có tài khoản? <a href="#" onclick="openAuth(\'register\'); return false;">Đăng ký ngay</a>';

  authMsg.className = "form-msg";
  authMsg.textContent = "";
  modal.classList.add("open");
  navbar.classList.remove("mobile-open");
}

function closeAuth() {
  modal.classList.remove("open");
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeAuth();
  });
}

const authForm = document.getElementById("authForm");
if (authForm) {
  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const pass = document.getElementById("passInput").value;

    if (authMode === "register" && name.length < 2) {
      authMsg.className = "form-msg err";
      authMsg.textContent = "Vui lòng nhập họ và tên hợp lệ (ít nhất 2 ký tự).";
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      authMsg.className = "form-msg err";
      authMsg.textContent = "Email chưa đúng định dạng (VD: an.nm@university.edu.vn).";
      return;
    }
    if (pass.length < 6) {
      authMsg.className = "form-msg err";
      authMsg.textContent = "Mật khẩu phải có ít nhất 6 ký tự.";
      return;
    }

    authMsg.className = "form-msg ok";
    authMsg.textContent = authMode === "register"
      ? `Đăng ký thành công cho ${name}! Đang chuẩn bị tàu lặn vào Tầng Mặt Trời...`
      : `Đăng nhập thành công (${email})! Chào mừng trở lại TinHocPortal.`;
  });
}
