// js/auth.js

function getUsers() {
  return JSON.parse(localStorage.getItem("ufs_users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("ufs_users", JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("ufs_current_user") || "null");
}

function setCurrentUser(user) {
  localStorage.setItem("ufs_current_user", JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem("ufs_current_user");
}

// demo user
(function ensureDemoUser() {
  const users = getUsers();
  if (!users.some(u => u.email === "demo@urbanflow.com")) {
    users.push({ name: "Demo Artist", email: "demo@urbanflow.com", password: "123456" });
    saveUsers(users);
  }
})();

function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "index.html";
  }
}

function setupLogoutButton() {
  const btn = document.getElementById("logoutBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      clearCurrentUser();
      window.location.href = "index.html";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const file = window.location.pathname.split("/").pop() || "index.html";

  // Login / registro
  if (file === "index.html") {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const loginError = document.getElementById("loginError");
    const registerMsg = document.getElementById("registerMsg");

    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = loginForm.loginEmail.value.trim();
        const password = loginForm.loginPassword.value.trim();

        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
          loginError.textContent = "Correo o contraseña incorrectos.";
          loginError.classList.remove("d-none");
          return;
        }

        loginError.classList.add("d-none");
        setCurrentUser(user);
        window.location.href = "dashboard.html";
      });
    }

    if (registerForm) {
      registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = registerForm.registerName.value.trim();
        const email = registerForm.registerEmail.value.trim();
        const password = registerForm.registerPassword.value.trim();

        const users = getUsers();
        if (users.some(u => u.email === email)) {
          registerMsg.textContent = "Este correo ya está registrado.";
          registerMsg.className = "small text-danger mb-2";
          return;
        }

        users.push({ name, email, password });
        saveUsers(users);

        registerMsg.textContent = "Cuenta creada. Ahora puedes iniciar sesión.";
        registerMsg.className = "small text-neon mb-2";
        registerForm.reset();
      });
    }
  }

  // Páginas internas
  if (["dashboard.html", "licencias.html", "cuenta.html"].includes(file)) {
    requireAuth();
    setupLogoutButton();
  }

  // Cargar datos en Mi Cuenta
  if (file === "cuenta.html") {
    const user = getCurrentUser();
    if (user) {
      const nameSpan = document.getElementById("userName");
      const emailSpan = document.getElementById("userEmail");
      if (nameSpan) nameSpan.textContent = user.name || "Artista sin nombre";
      if (emailSpan) emailSpan.textContent = user.email;
    }
  }
});

