# Blog Post Project — React Blog with API Integration

This project is a React blog that pulls its posts, authors and comments from the JSONPlaceholder API.

## Running the project

1. Install Node.js if it is not already installed.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed in the terminal.

## Features

- Blog Posts page fetches posts from `/posts` with a link to each post
- Individual post pages at `/posts/:postId` (uses `useParams`) fetch the full post
- The post's author is fetched from `/users/{userId}` and shown with their name, and email
- Comments are fetched from `/posts/{postId}/comments`
- Comment form sends a `POST` request, then adds the new comment to the list (empty/whitespace-only fields are rejected)
- Loading indicators and error messages for the posts, post, comments and comment form
- Contact form demonstration (no backend)
- Light/dark theme preference saved in `localStorage`
- Responsive styling for desktop and mobile

## Note about posting comments

JSONPlaceholder is a fake API. It accepts the POST request and sends back the new comment, but it does not actually save it, so a new comment disappears when the page is reloaded.
