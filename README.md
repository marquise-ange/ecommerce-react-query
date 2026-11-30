# E-Commerce React Query

A responsive e-commerce product browsing application built with React, Vite, Tailwind CSS, and TanStack Query. The application allows users to explore products, search, filter by category, add products, and load additional products through infinite scrolling.

## Features

- **Product Browsing:** Display products in a responsive grid.
- **Infinite Scrolling:** Automatically load more products as users scroll down.
- **Load More:** Allow users to manually load additional products.
- **Numbered Pagination:** Demonstrate traditional pagination on a separate page.
- **Search Products:** Search for products by keyword.
- **Category Filtering:** Filter products by category.
- **Add Products:** Add products using a product form.
- **Loading States:** Display skeleton loaders and loading indicators.
- **Error Handling:** Handle API errors with retry options.
- **Offline Detection:** Display network connection status.
- **Product Reviews:** Display product reviews.
- **Responsive Design:** Support desktop, tablet, and mobile screens.

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- TanStack Query (React Query)
- Axios
- React Router DOM
- React Error Boundary
- Lucide React
- DummyJSON API

## Project Structure

```text
ecommerce-react-query/
│
├── src/
│   ├── api/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── AddProductForm.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorState.jsx
│   │   ├── OfflineBanner.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductCardSkeleton.jsx
│   │   ├── ProductDetailsSkeleton.jsx
│   │   ├── ProductGridSkeleton.jsx
│   │   ├── ReviewsSection.jsx
│   │   ├── ReviewsWidget.jsx
│   │   └── WidgetFallback.jsx
│   │
│   ├── hooks/
│   │   ├── useDelayedFlag.js
│   │   ├── useInfiniteProducts.js
│   │   ├── useInView.js
│   │   ├── useOnlineStatus.js
│   │   ├── usePageParam.js
│   │   ├── useProductMutations.js
│   │   └── UseProducts.js
│   │
│   ├── pages/
│   │   ├── InfiniteScrollPage.jsx
│   │   ├── LoadMorePage.jsx
│   │   └── ProductsPage.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── package.json
├── package-lock.json
├── index.html
├── vite.config.js
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/marquise-ange/ecommerce-react-query.git
```

### 2. Navigate into the project

```bash
cd ecommerce-react-query
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## API

This project uses the [DummyJSON API](https://dummyjson.com/) to retrieve product information.

| Endpoint | Purpose |
|---|---|
| `/products` | Retrieve products |
| `/products/category-list` | Retrieve product categories |
| `/products/category/{category}` | Filter products by category |
| `/products/search?q={query}` | Search products |
| `/products/add` | Add a product |

## Product Loading Approaches

The project demonstrates different ways of loading products:

### 1. Numbered Pagination
Loads products in pages and allows users to navigate between page numbers.

### 2. Load More
Loads an additional batch of products when the user clicks the Load More button.

### 3. Infinite Scrolling
Automatically loads additional products when the user reaches the bottom of the page.

## Learning Objectives

- Fetching data using Axios.
- Managing server state with TanStack Query.
- Implementing `useQuery` and `useInfiniteQuery`.
- Implementing pagination and infinite scrolling.
- Managing loading, error, and empty states.
- Implementing search and category filtering.
- Handling asynchronous requests.
- Creating reusable React components.
- Building responsive user interfaces.

