import { requireAuth, getUser, getToken } from "../utils/auth.js";
import { BASE_URL } from "../utils/api.js";
import { API_KEY } from "../utils/constants.js";
import { createPostCard } from "../components/post.js";
import { createLoader } from "../components/loader.js";
import { createMessage } from "../components/message.js";

requireAuth();

async function fetchProfile(username) {
  const token = getToken();
  const url = `${BASE_URL}social/profiles/${username}?_followers=true&_following=true`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Noroff-API-Key": API_KEY,
        "Authorization": `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error("Failed to fetch profile data.");
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("Failed to fetch profile:", error);
    return null;
  }
}

async function fetchProfilePosts(username) {
  const token = getToken();
  const url = `${BASE_URL}social/profiles/${username}/posts?_author=true&_comments=true&_reactions=true`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Noroff-API-Key": API_KEY,
        "Authorization": `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error("Failed to fetch profile posts.");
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

function displayProfileHeader(profileData, loggedInUser) {
  const profileContainer = document.getElementById("profile-container");
  const avatarUrl = profileData.avatar?.url || "https://picsum.photos/128";

  let followButtonHTML = "";
  if (profileData.name !== loggedInUser.name) {
    const isFollowing = profileData.followers.some(
      (follower) => follower.name === loggedInUser.name
    );
    followButtonHTML = `
      <button class="follow-button mt-4 px-4 py-2 text-sm font-semibold rounded-md ${
        isFollowing ? "bg-gray-300 text-gray-800" : "bg-blue-600 text-white"
      }">
        ${isFollowing ? "Unfollow" : "Follow"}
      </button>
    `;
  }

  const profileHtml = `
    <div class="flex items-center gap-6">
      <img src="${avatarUrl}" alt="${profileData.name}'s Avatar" class="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-gray-200">
      <div class="space-y-1">
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">${profileData.name}</h1>
        <p class="text-sm text-gray-500">${profileData.email}</p>
        <div class="flex gap-4 text-sm text-gray-600 pt-2">
          <span>${profileData._count.followers} Followers</span>
          <span>${profileData._count.following} Following</span>
        </div>
        ${followButtonHTML}
      </div>
    </div>
  `;
  profileContainer.innerHTML = profileHtml;
}

function displayProfilePosts(posts, loggedInUser) {
  const postsContainer = document.getElementById("profile-posts-container");
  postsContainer.innerHTML = "";

  if (!posts || posts.length === 0) {
    postsContainer.innerHTML = createMessage(
      "This user has not created any posts yet.",
      "info"
    );
    return;
  }

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    const isOwner = loggedInUser.name === post.author.name;
    const isClickable = !isOwner;
    const showManagementButtons = isOwner;

    const postCardHtml = createPostCard(
      post,
      isClickable,
      showManagementButtons
    );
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

async function setupProfilePage() {
  const profileContainer = document.getElementById("profile-container");
  const postsContainer = document.getElementById("profile-posts-container");
  profileContainer.innerHTML = createLoader();
  postsContainer.innerHTML = createLoader();

  const loggedInUser = getUser();
  const params = new URLSearchParams(window.location.search);
  let profileNameToDisplay = params.get("name");

  if (!profileNameToDisplay) {
    profileNameToDisplay = loggedInUser.name;
  }
  const [profileData, profilePosts] = await Promise.all([
    fetchProfile(profileNameToDisplay),
    fetchProfilePosts(profileNameToDisplay),
  ]);

  if (profileData) {
    displayProfileHeader(profileData, loggedInUser);
  } else {
    profileContainer.innerHTML = createMessage(
      `Could not find a profile named "${profileNameToDisplay}".`,
      "error"
    );
    postsContainer.innerHTML = "";
  }

  if (profilePosts) {
    displayProfilePosts(profilePosts, loggedInUser);
  } else {
    postsContainer.innerHTML = createMessage(
      `Could not load posts for "${profileNameToDisplay}".`,
      "error"
    );
  }

  postsContainer.addEventListener("click", handlePostManagementClick);
}

setupProfilePage();
