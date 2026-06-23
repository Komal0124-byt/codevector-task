# CodeVector Product Browser Backend

A small backend task for browsing around 200,000 products with category filtering and fast cursor-based pagination.

## Live URL

https://codevector-task-pmae.onrender.com

## GitHub Repo

https://github.com/Komal0124-byt/codevector-task

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Neon Database
- Render

## Features

- Browse products newest first
- Filter products by category
- Fast cursor-based pagination
- Handles changing data without duplicate or missed products
- Seed script for generating 200,000 products

## API Endpoints

### Home

GET /

### Products

GET /products

### Filter by Category

GET /products?category=Electronics

### Pagination

GET /products?cursorTime=2026-06-23T05:02:53.361Z&cursorId=20

## Why Cursor Pagination?

I used cursor-based pagination instead of offset pagination because offset pagination can show duplicate or missing products when new data is added or updated while the user is browsing.

The products are sorted by:

updated_at DESC, id DESC

The next page is fetched using the last product from the previous page.

## What I Would Improve With More Time

- Add simple frontend UI
- Add search by product name
- Add more filters like price range
- Add automated tests
- Add rate limiting and better error handling

## How I Used AI

I used AI to understand the best pagination approach, generate boilerplate code, and review edge cases. I made sure I understood the cursor pagination logic because I may need to explain and modify the code in the interview.