export function createPostCard(
  post,
  isClickable = true,
  showManagementButtons = false
) {
  const authorAvatar = post.author?.avatar?.url || "https://picsum.photos/48";
  const authorName = post.author?.name || "Unknown Author";
  const postImage = post.media?.url;
  const postImageAlt = post.media?.alt || post.title;
  const postDate = new Date(post.created).toLocaleDateString();
  const TagName = isClickable ? "a" : "article";
  const linkHref = isClickable ? `href="single-post.html?id=${post.id}"` : "";

  let articleClasses = "card shadow-sm text-decoration-none text-dark";
  let titleClasses = "h5 card-title fw-semibold mb-2";

  if (isClickable) {
  }

  let managementFooterHTML = "";
  if (showManagementButtons) {
    managementFooterHTML = `
      <div class="card-footer bg-light d-flex justify-content-end gap-3">
        <a 
          href="edit-post.html?id=${post.id}" 
          class="btn btn-sm btn-outline-primary"
        >
          Edit
        </a>
        <button 
          data-post-id="${post.id}" 
          class="delete-post-button btn btn-sm btn-outline-danger"
        >
          Delete
        </button>
      </div>
    `;
  }

  let authorHTML;
  const authorClasses = "d-flex align-items-center gap-3";
  const avatarClasses = "rounded-circle object-fit-cover";

  if (!isClickable) {
    authorHTML = `
      <a href="profile.html?name=${authorName}" class="${authorClasses} text-decoration-none">
        <img src="${authorAvatar}" alt="${authorName}'s avatar" class="${avatarClasses}" style="width: 48px; height: 48px;"/>
        <div>
          <span class="small fw-medium text-dark">${authorName}</span>
          <p class="small text-muted mb-0">Posted on: ${postDate}</p>
        </div>
      </a>
    `;
  } else {
    authorHTML = `
      <div class="${authorClasses}">
        <img src="${authorAvatar}" alt="${authorName}'s avatar" class="${avatarClasses}" style="width: 48px; height: 48px;"/>
        <div>
          <span class="small fw-medium text-dark">${authorName}</span>
          <p class="small text-muted mb-0">Posted on: ${postDate}</p>
        </div>
      </div>
    `;
  }

  return `
    <${TagName} ${linkHref} class="${articleClasses}">
      <div class="card-header bg-white border-0 py-3">${authorHTML}</div>

      <div class="card-body pt-0">
        <h2 class="${titleClasses}">${post.title}</h2>
        ${
  postImage
    ? `<img src="${postImage}" alt="${postImageAlt}" class="post-image img-fluid rounded mb-3" />`
    : ""
}
        ${
          post.body
            ? `<p class="card-text">${post.body}</p>`
            : ""
        }
      </div>

      <div class="card-footer bg-white d-flex justify-content-between align-items-center small text-muted py-3">
        <button class="react-button btn btn-sm btn-outline-secondary d-flex align-items-center gap-1" data-post-id="${
          post.id
        }">
          <span>👍</span>
          <span id="reactions-count-${post.id}">${
    post._count.reactions
  }</span>
        </button>
        <span>💬 ${post._count.comments} Comments</span>
      </div>
      ${managementFooterHTML}
    </${TagName}>
  `;
}