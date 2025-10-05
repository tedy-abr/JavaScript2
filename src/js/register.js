import { BASE_URL } from "../utils/api.js";

const registerForm = document.getElementById("register-form");

function displayMessage(message, type) {
  const messageBox = document.getElementById("message-container");
  messageBox.textContent = message;

  if (type === "error") {
    messageBox.className =
      "rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700";
  }
  if (type === "success") {
    messageBox.className =
      "rounded-md border border-green-300 bg-green-50 p-3 text-sm text-green-700";
  }
}

//Checks the validity of the registration data
function validateRegistrationData(name, email, password) {
  if (password.length < 8) {
    displayMessage("Password must be at least 8 characters long.", "error");
    return false;
  }

  if (!email.endsWith("@stud.noroff.no")) {
    displayMessage("Email must be a valid stud.noroff.no address.", "error");
    return false;
  }

  if (!/^[A-Za-z0-9_]+$/.test(name)) {
    displayMessage(
      "Name can only contain letters, numbers, and underscores.",
      "error"
    );
    return false;
  }

  return true;
}

async function handleRegisterSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value.trim();

  const isDataValid = validateRegistrationData(name, email, password);

  if (!isDataValid) {
    return;
  }

  const registrationData = {
    name,
    email,
    password,
  };

  const submitButton = form.querySelector('button[type="submit"]');

  try {
    submitButton.disabled = true;
    submitButton.textContent = "Signing up...";

    const response = await fetch(`${BASE_URL}auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(registrationData),
    });

    const result = await response.json();
    if (response.ok) {
      alert("Registration successful! You can now log in.");
      window.location.href = "login.html";
    } else {
      let errorMessage = "An unknown error occurred.";
      if (result.errors && result.errors.length > 0) {
        errorMessage = result.errors[0].message;
      }
      displayMessage(errorMessage, "error");
    }
  } catch (error) {
    console.error("Registration failed:", error);
    displayMessage("An error occurred. Please try again later.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Sign up";
  }
}

registerForm.addEventListener("submit", handleRegisterSubmit);
