// Saves auth token to local storage
export function saveToken(token) {
  localStorage.setItem("authToken", token);
}

// Retrieves auth token from local storage
export function getToken() {
  return localStorage.getItem("authToken");
}

// Saves user profile data to local storage
export function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// Retrieves user profile data from local storage
export function getUser() {
  const user = localStorage.getItem("user");
  if (user) {
    return JSON.parse(user);
  }
  return null;
}

//Check user status
export function isLoggedIn() {
  const token = getToken();

  if (token) {
    return true;
  } else {
    return false;
  }
}

// Logout function to clear token and user data
export function logout() {
  localStorage.removeItem("authToken");
  localStorage.removeItem("user");

  window.location.href = "login.html";
}

// Non public pages protector
export function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}
