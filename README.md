# React Blog — Now with API Integration, Login, and Landing Page

A React blog that pulls its posts, authors and comments from the JSONPlaceholder API.

## Running the project

1. Install Node.js if it is not already installed.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed in the terminal.

## Features

- Landing page at `/` with call-to-action buttons
- Login page using `useContext` (AuthContext): validation, demo accounts, login state persisted in localStorage, redirect after login, and logout
- Navbar shows Log in or Log out depending on login state
- Comment box only shows for logged-in users and uses the logged-in username as the commenter name
- Blog Posts page fetches posts from `/posts` and shows the first 3, each with a link
- Individual post pages at `/posts/:postId` (uses `useParams`) fetch the full post
- The post's author is fetched from `/users/{userId}` and shown with their name and email
- Comments are fetched from `/posts/{postId}/comments`
- Comment form sends a `POST` request, then adds the new comment to the list (empty/whitespace-only fields are rejected)
- Loading indicators and error messages for the posts, post, comments and comment form
- Contact form demonstration (no backend)
- Light/dark theme preference saved in `localStorage`
- Responsive styling for desktop and mobile

## Note about posting comments

JSONPlaceholder is a fake API. It accepts the POST request and sends back the new comment, but it does not actually save it, so a new comment disappears when the page is reloaded.

## Login

There is no real backend, so login checks against two demo accounts:

- username `mateo`, password `blog1234`
- username `guest`, password `guest1234`
