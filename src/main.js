import "./scss/style.scss";
import { Navbar } from "./components/navbar.js";
import { logout } from "./utils/auth.js";

function setUpNavbar() {
  const header = document.getElementById("header");
  if (header) {
    header.innerHTML = Navbar();

    const logoutButton = document.getElementById("logout-button");
    const logoutButtonMobile = document.getElementById("logout-button-mobile");

    if (logoutButton) {
      logoutButton.addEventListener("click", () => {
        logout();
      });
    }

    if (logoutButtonMobile) {
      logoutButtonMobile.addEventListener("click", () => {
        logout();
      });
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setUpNavbar();
});
