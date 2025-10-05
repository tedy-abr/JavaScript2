import { getToken, requireAuth } from "../utils/auth.js";
import { BASE_URL } from "../utils/api.js";
import { API_KEY } from "../utils/constants.js";
import { createMessage } from "../components/message.js";

requireAuth();

function getPostIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

async function fetchPostToEdit(postId) {
  const token = getToken();
  const url = `${BASE_URL}social/posts/${postId}`;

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
    console.error("Failed to fetch post for editing:", error);
    return null;
  }
}

async function updatePost(postId, postData) {
  const token = getToken();
  const url = `${BASE_URL}social/posts/${postId}`;

  try {
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Noroff-API-Key": API_KEY,
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    });

    const result = await response.json();

    if (response.ok) {
      return result.data;
    } else {
      return { error: result.errors[0]?.message || "Failed to update post." };
    }
  } catch (error) {
    console.error("Error updating post:", error);
    return { error: "An unexpected error occurred." };
  }
}

async function setupEditPage() {
  const postId = getPostIdFromUrl();
  const form = document.getElementById("edit-post-form");
  const messageContainer = document.getElementById("message-container");

  if (!postId) {
    messageContainer.innerHTML = createMessage(
      "No post ID found. Cannot edit post.",
      "error"
    );
    return;
  }

  const post = await fetchPostToEdit(postId);

  if (!post) {
    messageContainer.innerHTML = createMessage(
      "Could not load the post data for editing.",
      "error"
    );
    return;
  }
  form.title.value = post.title;
  form.body.value = post.body || "";
  form.media.value = post.media?.url || "";
}

async function handleEditPostSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const messageContainer = document.getElementById("message-container");
  const submitButton = form.querySelector('button[type="submit"]');

  messageContainer.innerHTML = "";

  // Get the new values from the form.
  const title = form.title.value.trim();
  const body = form.body.value.trim();
  const mediaUrl = form.media.value.trim();

  const updatedData = { title };
  if (body) {
    updatedData.body = body;
  }
  if (mediaUrl) {
    updatedData.media = { url: mediaUrl, alt: title };
  }

  const postId = getPostIdFromUrl();

  submitButton.disabled = true;
  submitButton.textContent = "Saving...";

  const result = await updatePost(postId, updatedData);

  submitButton.disabled = false;
  submitButton.textContent = "Save Changes";

  if (result.error) {
    messageContainer.innerHTML = createMessage(result.error, "error");
  } else {
    alert("Post updated successfully!");
    window.location.href = "profile.html";
  }
}

const editPostForm = document.getElementById("edit-post-form");
editPostForm.addEventListener("submit", handleEditPostSubmit);

setupEditPage();
