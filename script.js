
document.addEventListener("DOMContentLoaded", function () {

  // PAGE NAVIGATION
  function showPage() {
    let page = window.location.hash.replace("#", "") || "home";

    const validPages = ["home", "explore", "login", "signup", "profile"];

    if (!validPages.includes(page)) {
      page = "home";
    }

    // Check login before opening profile
    if (page === "profile" && !localStorage.getItem("currentUser")) {
      page = "login";
      window.location.hash = "login";
    }

    document.querySelectorAll(".page-view").forEach(function (section) {
      section.classList.remove("active");
    });

    const selectedPage = document.getElementById(page);

    if (selectedPage) {
      selectedPage.classList.add("active");
    }

    document.querySelectorAll(".nav-link").forEach(function (link) {
      link.classList.toggle(
        "active",
        link.dataset.page === page
      );
    });

    updateProfile();
  }

  window.addEventListener("hashchange", showPage);
  showPage();


  // GET REGISTERED USERS
  function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
  }


  // SIGNUP
  const signupForm = document.getElementById("signup-form");

  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim().toLowerCase();
      const password = document.getElementById("signup-password").value;
      const confirmPassword = document.getElementById("signup-confirm").value;

      if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      const users = getUsers();

      const existingUser = users.find(function (user) {
        return user.email === email;
      });

      if (existingUser) {
        alert("Account already exists. Please log in.");
        window.location.hash = "login";
        return;
      }

      users.push({
        name: name,
        email: email,
        password: password
      });

      localStorage.setItem("users", JSON.stringify(users));

      localStorage.setItem("currentUser", JSON.stringify({
        name: name,
        email: email
      }));

      alert("Account created successfully!");

      signupForm.reset();
      window.location.hash = "profile";
    });
  }


  // LOGIN
  const loginForm = document.getElementById("login-form");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;

      const users = getUsers();

      const user = users.find(function (u) {
        return u.email === email && u.password === password;
      });

      if (user) {
        localStorage.setItem("currentUser", JSON.stringify({
          name: user.name,
          email: user.email
        }));

        alert("Login successful!");

        loginForm.reset();
        window.location.hash = "profile";

      } else {
        alert("Invalid email or password. Please sign up first.");
      }
    });
  }


  // DISPLAY USER PROFILE
  function updateProfile() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      return;
    }

    const name = currentUser.name;
    const firstLetter = name.charAt(0).toUpperCase();
    const username = name.toLowerCase().replace(/\s+/g, "");

    const profileName = document.getElementById("profile-name");
    const profileHandle = document.getElementById("profile-handle");
    const profileBio = document.getElementById("profile-bio");
    const profileAvatar = document.querySelector(".profile-avatar");

    if (profileName) {
      profileName.textContent = name;
    }

    if (profileHandle) {
      profileHandle.textContent = "@" + username + " · 0 followers";
    }

    if (profileBio) {
      profileBio.textContent =
        "Welcome, " + name + "! Start collecting ideas that inspire you.";
    }

    if (profileAvatar) {
      profileAvatar.textContent = firstLetter;
    }

    document.querySelectorAll(".mini-avatar").forEach(function (avatar) {
      avatar.textContent = firstLetter;
    });
  }


  // LOGOUT
  const logoutButton = document.getElementById("logout-button");

  if (logoutButton) {
    logoutButton.addEventListener("click", function () {
      localStorage.removeItem("currentUser");

      alert("You have logged out successfully!");

      window.location.hash = "home";
    });
  }


  // SEARCH IDEAS
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("site-search");

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const searchText = searchInput.value.trim().toLowerCase();

      window.location.hash = "explore";

      setTimeout(function () {
        const cards = document.querySelectorAll("#explore .pin-card");

        cards.forEach(function (card) {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(searchText) ? "" : "none";
        });
      }, 50);
    });

    searchInput.addEventListener("input", function () {
      if (searchInput.value.trim() === "") {
        document.querySelectorAll("#explore .pin-card").forEach(function (card) {
          card.style.display = "";
        });
      }
    });
  }


  // SAVE BUTTONS
  document.querySelectorAll(".save-button").forEach(function (button) {
    button.addEventListener("click", function () {
      const currentUser = localStorage.getItem("currentUser");

      if (!currentUser) {
        alert("Please log in to save ideas.");
        window.location.hash = "login";
        return;
      }

      if (button.textContent.trim() === "Save") {
        button.textContent = "Saved";
        alert("Idea saved successfully!");
      } else {
        button.textContent = "Save";
      }
    });
  });

});
