import { isLoggedIn } from "../utils/auth";

export function Navbar() {
  const loggedIn = isLoggedIn();
  const loggedInLinks = `
    <li class="nav-item">
      <a class="nav-link" href="feed.html">Feed</a>
    </li>
    <li class="nav-item">
      <a class="nav-link" href="profile.html">Profile</a>
    </li>
    <li class="nav-item">
      <button id="logout-button" class="btn btn-outline-danger btn-sm">Logout</button>
    </li>
  `;

  const loggedOutLinks = `
    <li class="nav-item">
      <a class="nav-link" href="register.html">Register</a>
    </li>
    <li class="nav-item">
      <a class="nav-link" href="login.html">Login</a>
    </li>
  `;

  return `
    <nav class="navbar navbar-expand-sm navbar-light bg-white shadow-sm">
      <div class="container"> <a class="navbar-brand text-primary fw-bold fs-4" href="index.html">
          SocialHub
        </a>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarContent">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            ${loggedIn ? loggedInLinks : loggedOutLinks}
          </ul>
        </div>

      </div>
    </nav>
  `;
}