export function Navbar() {
  return `
    <nav class="bg-white shadow-sm">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="index.html" class="text-2xl font-semibold text-blue-600">
          SocialHub
        </a>
        <ul class="flex items-center gap-6 text-sm font-medium text-slate-600">
          <li><a class="hover:text-blue-600" href="feed.html">Feed</a></li>
          <li><a class="hover:text-blue-600" href="profile.html">Profile</a></li>
          <li><a class="hover:text-blue-600" href="register.html">Register</a></li>
          <li><a class="hover:text-blue-600" href="login.html">Login</a></li>
        </ul>
      </div>
    </nav>
  `;
}
