export function createCommentHTML(comment, loggedInUser) {
  const authorName = comment.author?.name || "Anonymous";
  const authorAvatar =
    comment.author?.avatar?.url || "https://picsum.photos/40";
  const commentDate = new Date(comment.created).toLocaleString();

  let deleteButtonHTML = "";

  if (
    loggedInUser &&
    (loggedInUser.name === comment.owner || loggedInUser.name === authorName)
  ) {
    deleteButtonHTML = `
      <button 
        class="delete-comment-button text-xs text-red-500 hover:underline"
        data-comment-id="${comment.id}"
      >
        Delete
      </button>
    `;
  }

  return `
    <div class="comment-element flex items-start gap-3 p-4 border-b border-gray-200">
      <img
        src="${authorAvatar}"
        alt="${authorName}'s avatar"
        class="w-10 h-10 rounded-full object-cover"
      />
      <div class="flex-1">
        <div class="flex items-baseline justify-between">
          <div class="flex items-baseline gap-2">
            <p class="font-semibold text-gray-800">${authorName}</p>
            <p class="text-xs text-gray-500">${commentDate}</p>
          </div>
          ${deleteButtonHTML}
        </div>
        <p class="text-gray-700 mt-1">${comment.body}</p>
      </div>
    </div>
  `;
}
