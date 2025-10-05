import { getToken, requireAuth } from "../utils/auth.js";
import { BASE_URL } from "../utils/api.js";
import { API_KEY } from "../utils/constants.js";
import { createPostCard } from "../components/post.js";
import { createLoader } from "../components/loader.js";
import { createMessage } from "../components/message.js";

requireAuth();

// Fetch posts from the API
async function fetchPosts(query = null) {
  const token = getToken();

  const requestOptions = "?_author=true&_comments=true&_reactions=true";
  let url;

  if (query) {
    url = `${BASE_URL}social/posts/search?q=${query}&${requestOptions.substring(
      1
    )}`;
  } else {
    url = `${BASE_URL}social/posts${requestOptions}`;
  }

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

    const data = await response.json();

    return data.data;
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return [];
  }
}

// Display posts in the UI
async function displayPosts(query = null) {
  const postsContainer = document.getElementById("posts-container");
  postsContainer.innerHTML = createLoader();
  const posts = await fetchPosts(query);
  postsContainer.innerHTML = "";

  if (posts.length === 0) {
    let messageText;
    if (query) {
      messageText = `No results found for "${query}". Try another search.`;
    } else {
      messageText = "No posts available. Be the first to create one!";
    }
    const messageHTML = createMessage(messageText, "info");
    postsContainer.innerHTML = messageHTML;
    return;
  }

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    const postCardHTML = createPostCard(post);
    postsContainer.innerHTML += postCardHTML;
  }
}

// Handle search form submission
function handleSearch(event) {
  event.preventDefault();

  const form = event.target;

  const query = form.query.value.trim();

  displayPosts(query);
}

const searchForm = document.getElementById("search-form");

searchForm.addEventListener("submit", handleSearch);

displayPosts();
