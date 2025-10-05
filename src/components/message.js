// Reusable function to create HTML for displaying messages to the user

export function createMessage(text, type = "info") {
  let bgColor, textColor, borderColor;

  switch (type) {
    case "error":
      bgColor = "bg-red-50";
      textColor = "text-red-700";
      borderColor = "border-red-300";
      break;
    case "success":
      bgColor = "bg-green-50";
      textColor = "text-green-700";
      borderColor = "border-green-300";
      break;
    default:
      bgColor = "bg-blue-50";
      textColor = "text-blue-700";
      borderColor = "border-blue-300";
      break;
  }

  return `
    <div class="rounded-md border p-4 ${bgColor} ${textColor} ${borderColor}">
      <p>${text}</p>
    </div>
  `;
}
