export function createPostCard(
  post,
  isClickable = true,
  showManagementButtons = false,
) {
  const authorAvatar = post.author?.avatar?.url || "https://picsum.photos/48";
  const authorName = post.author?.name || "Unknown Author";
  const postImage = post.media?.url;
  const postImageAlt = post.media?.alt || post.title;
  const postDate = new Date(post.created).toLocaleDateString();

  let articleClasses = "bg-white rounded-xl shadow-md overflow-hidden";
  let titleClasses = "text-xl font-semibold text-gray-900 mb-2";

  let titleHTML = `<h2 class="${titleClasses}">${post.title}</h2>`;
  let imageHTML = postImage
    ? `<img src="${postImage}" alt="${postImageAlt}" class="w-full h-auto max-h-96 object-cover rounded-md" />`
    : "";

  if (isClickable) {
    articleClasses += " transition-shadow hover:shadow-lg";
    titleHTML = `
      <a href="single-post.html?id=${post.id}" class="hover:underline hover:text-blue-600 transition-colors inline-block mb-2">
        <h2 class="text-xl font-semibold text-gray-900">${post.title}</h2>
      </a>`;
    if (postImage) {
      imageHTML = `
        <a href="single-post.html?id=${post.id}" class="block hover:opacity-90 transition-opacity">
          <img src="${postImage}" alt="${postImageAlt}" class="w-full h-auto max-h-96 object-cover rounded-md" />
        </a>`;
    }
  }

  let managementFooterHTML = "";

  if (showManagementButtons) {
    managementFooterHTML = `
      <div class="border-t border-gray-200 px-6 py-3 flex justify-end gap-4">
        <a 
          href="edit-post.html?id=${post.id}" 
          class="text-sm font-medium text-blue-600 hover:underline"
        >
          Edit
        </a>
        <button 
          data-post-id="${post.id}" 
          class="delete-post-button text-sm font-medium text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    `;
  }

  let authorHTML;
  if (!isClickable) {
    authorHTML = `
      <a href="profile.html?name=${authorName}" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <img src="${authorAvatar}" alt="${authorName}'s avatar" class="w-12 h-12 rounded-full object-cover"/>
        <div>
          <span class="text-sm font-medium text-gray-700">${authorName}</span>
          <p class="text-xs text-slate-500">Posted on: ${postDate}</p>
        </div>
      </a>
    `;
  } else {
    authorHTML = `
      <div class="flex items-center gap-3">
        <img src="${authorAvatar}" alt="${authorName}'s avatar" class="w-12 h-12 rounded-full object-cover"/>
        <div>
          <span class="text-sm font-medium text-gray-700">${authorName}</span>
          <p class="text-xs text-slate-500">Posted on: ${postDate}</p>
        </div>
      </div>
    `;
  }

  return `
      <article class="${articleClasses}">
        <div class="px-6 py-4">${authorHTML}</div>
        <div class="px-6 py-4 border-t border-gray-100 space-y-4">
          ${titleHTML}
          ${imageHTML}
          ${post.body ? `<p class="text-gray-600">${post.body}</p>` : ""}
          ${isClickable ? `<a href="single-post.html?id=${post.id}" class="inline-block mt-2 text-sm font-semibold text-blue-600 hover:underline">View full post &rarr;</a>` : ""}
        </div>
        <div class="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 px-6 py-4">
          <button class="react-button flex items-center gap-1 hover:text-blue-600" aria-label="Like post" data-post-id="${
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
      </article>
  `;
}
