import { getToken, requireAuth } from "../utils/auth.js";
import { BASE_URL } from "../utils/api.js";
import { API_KEY } from "../utils/constants.js";
import { createMessage } from "../components/message.js";

requireAuth();

async function createPost(postData) {
  const token = getToken();
  const url = `${BASE_URL}social/posts`;

  try {
    const response = await fetch(url, {
      method: "POST",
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
      return { error: result.errors[0]?.message || "Failed to create post." };
    }
  } catch (error) {
    console.error("Error creating post:", error);
    return { error: "An unexpected error occurred. Please try again." };
  }
}

async function handleCreatePostSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const messageContainer = document.getElementById("message-container");
  const submitButton = form.querySelector('button[type="submit"]');

  messageContainer.innerHTML = "";
  const title = form.title.value.trim();
  const body = form.body.value.trim();
  const mediaUrl = form.media.value.trim();

  const postData = {
    title: title,
  };

  if (body) {
    postData.body = body;
  }

  if (mediaUrl) {
    postData.media = {
      url: mediaUrl,
      alt: title,
    };
  }

  submitButton.disabled = true;
  submitButton.textContent = "Publishing...";

  const result = await createPost(postData);

  submitButton.disabled = false;
  submitButton.textContent = "Publish Post";

  if (result.error) {
    messageContainer.innerHTML = createMessage(result.error, "error");
  } else {
    alert("Post created successfully!");
    window.location.href = "feed.html";
  }
}

const createPostForm = document.getElementById("create-post-form");

createPostForm.addEventListener("submit", handleCreatePostSubmit);
