import { BASE_URL } from "../utils/api";
import { saveToken, saveUser } from "../utils/auth.js";

const loginForm = document.getElementById("login-form");

function displayMessage(message, type = "error") {
  const messageContainer = document.getElementById("message-container");
  messageContainer.textContent = message;

  if (type === "error") {
    messageContainer.className =
      "rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700";
  }
  if (type === "success") {
    messageContainer.className =
      "rounded-md border border-green-300 bg-green-50 p-3 text-sm text-green-700";
  }
}

async function handleLoginSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const email = form.email.value.trim();
  const password = form.password.value.trim();

  const loginData = {
    email,
    password,
  };

  const submitButton = form.querySelector('button[type="submit"]');

  try {
    submitButton.disabled = true;
    submitButton.textContent = "Logging in...";

    const response = await fetch(`${BASE_URL}auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });

    const result = await response.json();

    if (response.ok) {
      const { accessToken, ...user } = result.data;

      saveToken(accessToken);
      saveUser(user);

      window.location.href = "feed.html";
    } else {
      const errorMessage = result.errors[0].message;
      displayMessage(errorMessage, "error");
    }
  } catch (error) {
    console.error("Login failed:", error);
    displayMessage("An error occurred. Please try again.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Log in";
  }
}

loginForm.addEventListener("submit", handleLoginSubmit);
