const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const toggleSignupLink = document.getElementById("toggle-signup");
const toggleLoginLink = document.getElementById("toggle-login");
const formTitle = document.getElementById("form-title");
const messageContainer = document.getElementById("message-container");

// For forms toggling
function toggleForms(showLogin) {
  if (showLogin) {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    formTitle.textContent = "Sign in to your account";
  } else {
    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
    formTitle.textContent = "Create a new account";
  }
}

toggleSignupLink.addEventListener("click", (e) => {
  e.preventDefault();
  toggleForms(false);
});

toggleLoginLink.addEventListener("click", (e) => {
  e.preventDefault();
  toggleForms(true);
});

// Login and Sign Up message display
function showMessage(message, isSuccess) {
  messageContainer.textContent = message;
  messageContainer.classList.remove("hidden");
  if (isSuccess) {
    messageContainer.classList.remove("bg-red-100", "text-red-700");
    messageContainer.classList.add("bg-green-100", "text-green-700");
  } else {
    messageContainer.classList.remove("bg-green-100", "text-green-700");
    messageContainer.classList.add("bg-red-100", "text-red-700");
  }
}

// Login Submission
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = e.target.email.value;
  const password = e.target.password.value;

  try {
    const response = await fetch("https://reqres.in/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "reqres-free-v1",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      showMessage("Login successful! Welcome back.", true);
      console.log("Login Token:", data.token);
      localStorage.setItem("authToken", data.token);
      window.location.href = "dashboard.html";
    } else {
      showMessage(
        data.error || "Login failed. Please check your credentials.",
        false
      );
    }
  } catch (error) {
    showMessage("An error occurred. Please try again later.", false);
    console.error("Login error:", error);
  }
});

// Sign Up Submission
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = e.target.name.value;
  const email = e.target.email.value;
  const password = e.target.password.value;
  const confirmPassword = e.target["confirm-password"].value;

  if (password !== confirmPassword) {
    showMessage("Passwords do not match.", false);
    return;
  }

  try {
    const response = await fetch("https://reqres.in/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "reqres-free-v1",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      showMessage("Sign Up successful! Please log in.", true);
      console.log("Registration ID:", data.id);

      // Automatically switch to the login form after a successful sign-up
      setTimeout(() => toggleForms(true), 2000);
    } else {
      showMessage(
        data.error || "Registration failed. Please try again.",
        false
      );
    }
  } catch (error) {
    showMessage("An error occurred. Please try again later.", false);
    console.error("Registration error:", error);
  }
});
