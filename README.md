# Frontend Admin Dashboard

A responsive Admin Dashboard built using Next.js, TypeScript, Material UI (MUI), Zustand, and DummyJSON APIs.

This project includes authentication, protected routes, users management, products management, pagination, search, and responsive UI components.

---

# Features

## Authentication
- Login page using Material UI
- Authentication using DummyJSON API
- Token-based authentication
- Protected dashboard routes
- Logout functionality

## Users Module
- Users list page
- Pagination
- Search functionality
- Responsive MUI table
- Single user details page

## Products Module
- Products list page
- Pagination
- Product search
- Category filtering
- Responsive product cards
- Single product details page

## State Management
- Zustand for global state management
- Separate stores for:
  - Authentication
  - Users
  - Products

## UI/UX
- Fully responsive design
- Material UI components
- Clean dashboard layout
- Navigation support

---

# Tech Stack

- Next.js
- TypeScript
- Material UI (MUI)
- Zustand
- DummyJSON API

---

# Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/frontend-admin-dashboard.git
```

## Navigate to Project Folder
```
cd frontend-admin-dashboard
```

## Install Dependencies
```
npm install
```

## Run Development Server
```
npm run dev
```

## Open the application in browser:
```
http://localhost:3000
```

# API Endpoints Used

## Authentication
```
https://dummyjson.com/auth/login
```

## Users API
```
https://dummyjson.com/users
```

## Products API
```
https://dummyjson.com/products
```

## Folder Structure

```txt
src/
 ├── app/
 ├── components/
 ├── store/
 ├── services/
 ├── types/
```