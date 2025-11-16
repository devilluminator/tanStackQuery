# TanStack Query (React Query) Example with Bun

This is a simple example showing how to use TanStack Query (formerly React Query) with Bun to fetch and save data to a JSON file.

## Features

- Fetch posts from a JSON file using TanStack Query
- Add new posts using mutations
- Automatic cache invalidation and refetching

## Setup

1. Install dependencies:
   ```
   bun install
   ```

2. Start the JSON server (runs on port 3001):
   ```
   bun run server
   ```

3. In a separate terminal, start the React development server (runs on port 3000):
   ```
   bun run dev
   ```

4. Open your browser to http://localhost:3000

## How it works

- The `db.json` file acts as a simple database
- TanStack Query handles all the data fetching and caching
- When adding a new post, the mutation automatically invalidates the posts query, causing a refetch to show the new data

## Dependencies

- React 18+
- TanStack Query v5
- Axios for HTTP requests
- JSON Server for the fake API
- Vite for the build tool