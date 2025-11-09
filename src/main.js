import "./scss/style.scss";
import "bootstrap";
import { Navbar } from "./components/navbar.js";
import { logout } from "./utils/auth.js";

function setUpNavbar() {
  const header = document.getElementById("header");
  if (header) {
    header.innerHTML = Navbar();

    const logoutButton = document.getElementById("logout-button");

    if (logoutButton) {
      logoutButton.addEventListener("click", () => {
        logout();
      });
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setUpNavbar();
});