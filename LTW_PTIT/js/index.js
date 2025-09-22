document.addEventListener("DOMContentLoaded", () => {
  // ===== NAVBAR SCROLL =====
  const navLinks = document.querySelectorAll(".navbar a");
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ===== REGISTER BUTTON SCROLL =====
  const registerBtn = document.querySelector(".register-btn");
  if (registerBtn) {
    registerBtn.addEventListener("click", () => {
      const registerSection = document.getElementById("register");
      if (registerSection) {
        registerSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // ===== REGISTER FORMS =====
  const forms = document.querySelectorAll(".register-form");
  forms.forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const username = form.querySelector('input[type="text"]').value.trim();
      const phone = form.querySelector('input[type="tel"]').value.trim();
      const request = form.querySelector("textarea, input[placeholder='Yêu cầu']")
        ? form.querySelector("textarea, input[placeholder='Yêu cầu']").value.trim()
        : "";

      // === VALIDATION ===
      const nameRegex = /^[A-Za-zÀ-ỹ\s]+$/; // letters + VN accents
      const phoneRegex = /^[0-9]{9,11}$/;   // 9–11 digits only

      if (!username) {
        alert("Vui lòng nhập Họ Tên!");
        return;
      }
      if (username.length < 2 || !nameRegex.test(username)) {
        alert("Họ Tên không hợp lệ. Vui lòng nhập lại!");
        return;
      }

      if (!phone) {
        alert("Vui lòng nhập SĐT!");
        return;
      }
      if (!phoneRegex.test(phone)) {
        alert("SĐT không hợp lệ. Vui lòng nhập số từ 9–11 chữ số!");
        return;
      }

      // === SAVE TO LOCAL STORAGE ===
      const savedUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
      savedUsers.push({ username, phone, request });
      localStorage.setItem("registeredUsers", JSON.stringify(savedUsers));

      alert("Đăng ký thành công!");
      form.reset();
    });
  });
});
