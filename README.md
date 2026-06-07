# SocialHub

![SocialHub Home Page](./screenshots/SocialHub-HomePage.png)

## 📖 Description

SocialHub is a modern, responsive social media platform built for the Noroff JavaScript 2 course. It allows users to connect, create posts and interact with the community.

## Live Demo & Repository

- **Live Site:** [SocialHub on Netlify](https://teal-snickerdoodle-45cd7a.netlify.app/index.html)
- **GitHub Repository:** [JavaScript2](https://github.com/tedy-abr/JavaScript2)

## Tech Stack

- **HTML5** Semantic HTML
- **Vanilla JavaScript** ES Modules
- **Tailwind CSS** for responsive, utility-first styling
- **Vite** Build tool
- **Noroff Social API** Backend

## Main Features

- User registration and login using JWT authentication.
- View a global feed of posts with search functionality.
- Create, edit, and delete your own posts.
- React/Like functionality on posts.
- User profile page to manage personal posts.
- Fully responsive design using Tailwind CSS.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

1. Clone the repository:
   ```bash
   git clone https://github.com/tedy-abr/JavaScript2.git
   ```
2. Navigate to the project directory:
   ```bash
   cd JavaScript2
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173/`.

## Portfolio 2 Improvement

As part of the Portfolio 2 submission, the following meaningful improvement was made to this project:

**Accessibility & Semantic HTML Refactor + Mobile Menu Fix**

- **Semantic HTML & Accessibility**: The main `post` component was refactored. Previously, the entire post card was wrapped in a single `<a>` tag, which improperly contained other interactive elements like `Like`, `Edit`, and `Delete` buttons. Nested interactive elements are invalid HTML and break screen reader functionality. This was resolved by making only specific, relevant parts of the card (the title, image, and a new "View full post" link) clickable, significantly improving accessibility.
- **Mobile Navigation Polish**: The mobile menu toggle button was missing its icon, rendering it invisible to users on small screens. A raw SVG hamburger icon from Lucide was added along with proper `aria-label` and `aria-expanded` attributes to ensure the navigation is both visible and accessible.
