import { requireAuth, getUser, getToken } from "../utils/auth.js";
import { BASE_URL } from "../utils/api.js";
import { API_KEY } from "../utils/constants.js";
import { createPostCard } from "../components/post.js";
import { createLoader } from "../components/loader.js";
import { createMessage } from "../components/message.js";

requireAuth();

async function fetchProfilePosts(username) {
  const token = getToken();
  const requestOptions = "?_author=true&_comments=true&_reactions=true";
  const url = `${BASE_URL}social/profiles/${username}/posts${requestOptions}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Noroff-API-Key": API_KEY,
        "Authorization": `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("Failed to fetch profile posts:", error);
    return [];
  }
}

async function deletePost(postId) {
  const token = getToken();
  const url = `${BASE_URL}social/posts/${postId}`;

  try {
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "X-Noroff-API-Key": API_KEY,
        "Authorization": `Bearer ${token}`,
      },
    });

    if (response.ok) {
      return true;
    } else {
      const errorData = await response.json();
      console.error("Failed to delete post:", errorData);
      return false;
    }
  } catch (error) {
    console.error("Error deleting post:", error);
    return false;
  }
}

function displayProfileHeader(user) {
  if (!user) {
    console.error("User data is missing, cannot display profile header.");
    return;
  }

  const profileContainer = document.getElementById("profile-container");
  const avatarUrl = user.avatar?.url || "https://picsum.photos/128";

  const profileHtml = `
    <div class="flex items-center gap-6">
      <img 
        src="${avatarUrl}" 
        alt="${user.name}'s Avatar" 
        class="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-gray-200"
      >
      <div class="space-y-1">
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">${user.name}</h1>
        <p class="text-sm text-gray-500">${user.email}</p>
      </div>
    </div>
  `;

  profileContainer.innerHTML = profileHtml;
}

async function displayProfilePosts(user) {
  const postsContainer = document.getElementById("profile-posts-container");

  postsContainer.innerHTML = createLoader();
  const posts = await fetchProfilePosts(user.name);

  postsContainer.innerHTML = "";
  if (posts.length === 0) {
    postsContainer.innerHTML = createMessage(
      "You have not created any posts yet.",
      "info"
    );
    return;
  }

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];

    const postCardHtml = createPostCard(post, false, true);
    postsContainer.innerHTML += postCardHtml;
  }
}

async function handlePostManagementClick(event) {
  if (event.target.matches(".delete-post-button")) {
    const userIsSure = confirm(
      "Are you sure you want to permanently delete this post?"
    );

    if (!userIsSure) {
      return;
    }

    const postId = event.target.dataset.postId;

    const success = await deletePost(postId);

    if (success) {
      event.target.closest("article").remove();
    } else {
      alert("There was an error deleting the post. Please try again.");
    }
  }
}

function setupProfilePage() {
  const user = getUser();

  if (user) {
    displayProfileHeader(user);
    displayProfilePosts(user);
  } else {
    console.error("Could not set up profile page: User not found in storage.");
  }
  const postsContainer = document.getElementById("profile-posts-container");
  postsContainer.addEventListener("click", handlePostManagementClick);
}

setupProfilePage();
