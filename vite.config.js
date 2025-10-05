import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        login: resolve(__dirname, "login.html"),
        register: resolve(__dirname, "register.html"),
        feed: resolve(__dirname, "feed.html"),
        profile: resolve(__dirname, "profile.html"),
        "single-post": resolve(__dirname, "single-post.html"),
        "create-post": resolve(__dirname, "create-post.html"),
        "edit-post": resolve(__dirname, "edit-post.html"),
      },
    },
  },
});
