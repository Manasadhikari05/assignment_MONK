# CA Monk Blog App

This is a simple blog application built with React. It lets users view blogs, read individual blog posts, create new blogs, and filter blogs by category. The app also has a dark mode toggle.

## Features

- View all blogs sorted by latest first
- Filter blogs by category
- Read full blog posts
- Create new blog posts
- Search for blogs by ID
- Dark and light mode toggle
- Responsive design

## Tech Used

- React with TypeScript
- TanStack Query for data fetching
- Tailwind CSS for styling
- shadcn/ui for components
- JSON Server as backend
- React Router for navigation

## Getting Started

1. Clone the repo
2. Install dependencies: `npm install`
3. Start the backend: `npm run server` (runs on port 3001)
4. Start the app: `npm run dev` (runs on port 5173)

## API

The app uses JSON Server with these endpoints:
- GET /blogs - get all blogs
- GET /blogs/:id - get one blog
- POST /blogs - create new blog

## Project Structure

- src/app/ - main app components
- src/app/components/ui/ - reusable UI components
- src/styles/ - CSS files
- db.json - mock data

That's it! A straightforward blog app for sharing and reading posts.
