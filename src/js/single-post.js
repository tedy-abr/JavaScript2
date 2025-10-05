import { getToken, requireAuth, getUser } from "../utils/auth.js";
import { BASE_URL } from "../utils/api.js";
import { API_KEY } from "../utils/constants.js";
import { createPostCard } from "../components/post.js";
import { createLoader } from "../components/loader.js";
import { createMessage } from "../components/message.js";
import { createCommentHTML } from "../components/comment.js";

requireAuth();

// Fetch a single post by ID from the API
async function fetchSinglePost(postId) {
  const token = getToken();
  const requestOptions = "?_author=true&_comments=true&_reactions=true";
  const url = `${BASE_URL}social/posts/${postId}${requestOptions}`;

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
    console.error("Failed to fetch single post:", error);
    return null;
  }
}

// Post a new comment to the API
async function postComment(postId, commentBody) {
  const token = getToken();
  const url = `${BASE_URL}social/posts/${postId}/comment`;

  const commentData = {
    body: commentBody,
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Noroff-API-Key": API_KEY,
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(commentData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.errors[0]?.message || "Failed to post comment");
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("Failed to post comment:", error);
    return { error: error.message };
  }
}

// Delete a comment by ID from the API
async function deleteComment(postId, commentId) {
  const token = getToken();
  const url = `${BASE_URL}social/posts/${postId}/comment/${commentId}`;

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
      console.error("Failed to delete comment:", response.statusText);
      return false;
    }
  } catch (error) {
    console.error("Error deleting comment:", error);
    return false;
  }
}

// React to a post (like/unlike)
async function reactToPost(postId) {
  const token = getToken();
  const url = `${BASE_URL}social/posts/${postId}/react/👍`;

  try {
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "X-Noroff-API-Key": API_KEY,
        "Authorization": `Bearer ${token}`,
      },
    });

    if (response.ok) {
      const result = await response.json();
      return result.data;
    } else {
      const errorData = await response.json();
      console.error("Failed to react to post:", errorData);
      return null;
    }
  } catch (error) {
    console.error("Error reacting to post:", error);
    return null;
  }
}

// Get the post ID from the URL query parameters
function getPostIdFromUrl() {
  const urlParamsString = window.location.search;
  const params = new URLSearchParams(urlParamsString);
  return params.get("id");
}

// Display the single post and its comments in the UI
async function displaySinglePost() {
  const postContainer = document.getElementById("post-container");
  const commentsContainer = document.getElementById("comments-container");

  // Show a loading
  postContainer.innerHTML = createLoader();

  commentsContainer.innerHTML = "";

  // Get the post ID from the URL
  const postId = getPostIdFromUrl();

  if (!postId) {
    postContainer.innerHTML = createMessage(
      "No post ID found in the URL.",
      "error"
    );
    return;
  }

  // Fetch the specific post using the ID.
  const post = await fetchSinglePost(postId);

  postContainer.innerHTML = "";

  if (!post) {
    postContainer.innerHTML = createMessage(
      `Could not find a post with ID ${postId}.`,
      "error"
    );
    return;
  }

  const postHtml = createPostCard(post, false);
  postContainer.innerHTML = postHtml;

  if (post.comments && post.comments.length > 0) {
    const loggedInUser = getUser();
    for (let i = 0; i < post.comments.length; i++) {
      const comment = post.comments[i];
      const commentHtml = createCommentHTML(comment, loggedInUser);
      commentsContainer.innerHTML += commentHtml;
    }
  } else {
    commentsContainer.innerHTML = createMessage(
      "No comments yet. Be the first to comment!",
      "info"
    );
  }
}

// Handle the comment form submission
async function handleCommentSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const commentBody = form.body.value.trim();
  const messageContainer = document.getElementById("comment-message-container");
  const submitButton = form.querySelector('button[type="submit"]');

  messageContainer.innerHTML = "";

  if (!commentBody) {
    messageContainer.innerHTML = createMessage(
      "Comment cannot be empty.",
      "error"
    );
    return;
  }

  const postId = getPostIdFromUrl();

  submitButton.disabled = true;
  submitButton.textContent = "Posting...";

  const result = await postComment(postId, commentBody);

  submitButton.disabled = false;
  submitButton.textContent = "Post Comment";

  if (result.error) {
    messageContainer.innerHTML = createMessage(result.error, "error");
  } else {
    form.body.value = "";

    const currentUser = getUser();
    const newCommentData = {
      ...result,
      author: {
        name: currentUser.name,
        avatar: {
          url: currentUser.avatar?.url || "https://picsum.photos/40",
        },
      },
    };

    const commentsContainer = document.getElementById("comments-container");

    if (commentsContainer.textContent.includes("No comments yet")) {
      commentsContainer.innerHTML = "";
    }

    const newCommentHtml = createCommentHTML(newCommentData);
    commentsContainer.innerHTML += newCommentHtml;
  }
}

// Handle clicks on the comments container (for delete buttons)
async function handleCommentsContainerClick(event) {
  if (event.target.matches(".delete-comment-button")) {
    const userIsSure = confirm("Are you sure you want to delete this comment?");
    if (!userIsSure) {
      return;
    }

    const commentId = event.target.dataset.commentId;
    const postId = getPostIdFromUrl();
    const success = await deleteComment(postId, commentId);

    if (success) {
      event.target.closest(".comment-element").remove();
    } else {
      alert("There was an error deleting the comment. Please try again.");
    }
  }
}

// Handle clicks on the post container (for reaction buttons)
async function handlePostContainerClick(event) {
  const reactButton = event.target.closest(".react-button");

  if (reactButton) {
    const postId = reactButton.dataset.postId;
    const result = await reactToPost(postId);

    if (result) {
      const reactionsCountSpan = document.getElementById(
        `reactions-count-${postId}`
      );

      let newTotalReactions = 0;
      for (let i = 0; i < result.reactions.length; i++) {
        newTotalReactions += result.reactions[i].count;
      }
      reactionsCountSpan.textContent = newTotalReactions;
    } else {
      alert("Failed to update reaction. Please try again.");
    }
  }
}

// Attach event listener to the comment form
const commentForm = document.getElementById("comment-form");
commentForm.addEventListener("submit", handleCommentSubmit);

// Attach event listener to the comments container for delete buttons
const commentsContainer = document.getElementById("comments-container");
commentsContainer.addEventListener("click", handleCommentsContainerClick);

// Attach event listener to the post container for reaction buttons
const postContainer = document.getElementById("post-container");
postContainer.addEventListener("click", handlePostContainerClick);

displaySinglePost();
