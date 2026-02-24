# 🛒 CORE API FEATURES (Required)

## 1️⃣ Products System

-   Fetch all products from API

-   Fetch single product by ID

-   Handle loading state

-   Handle error state

-   Show real images (use `thumbnail` + `images[]`)

-   Handle empty state

---

## 2️⃣ Search System

-   Search input in Header

-   Live search using API

-   Debounce (300–500ms)

-   Show “No results found”

-   Clear search option

---

## 3️⃣ Category Filtering

-   Fetch categories list

-   Dropdown filter

-   Filter products by category

-   Combine with search

-   Reset filters button

---

## 4️⃣ Pagination

-   limit + skip query params

-   Next / Previous buttons

-   Show current page number

-   Disable buttons when needed

-   Maintain total product count

---

## 5️⃣ Sorting

-   Sort by:

    -   Price low → high

    -   Price high → low

    -   Rating

-   Sorting should work with:

    -   search

    -   category

    -   pagination

---

# 🔐 AUTH FEATURES

Using DummyJSON login endpoint:

-   Real login API integration

-   Store JWT token

-   Persist login after refresh

-   Protect private routes

-   Logout functionality

-   Show user name in header

-   Prevent access when not logged in

---

# 🛍 CART FEATURES (Upgrade Yours)

-   Add quantity instead of duplicate IDs

-   Increase / decrease quantity

-   Remove item

-   Calculate:

    -   subtotal

    -   discount (DummyJSON provides discountPercentage)

    -   final total

-   Persist cart in localStorage

-   Clear cart after checkout

---

# 📄 PRODUCT DETAILS PAGE

-   Fetch by ID dynamically

-   Show:

    -   title

    -   description

    -   price

    -   rating

    -   stock

    -   brand

    -   category

-   Image gallery (click to change image)

-   Show discount badge

-   Show “Out of Stock” properly

---

# 🌐 URL STATE SYNC (Advanced but Important)

Your URL should reflect UI state:

```
Code

/home?page=2&search=phone&category=smartphones&sort=price-asc
```

Meaning:

-   Refresh does not reset filters

-   Shareable filtered links

---

# 🧠 UX IMPROVEMENTS

-   Skeleton loaders (not plain text loading)

-   Toast notifications:

    -   Item added to cart

    -   Login success

    -   Error message

-   Disable buttons while loading

-   Scroll to top on page change

---

# 🏗 ARCHITECTURE FEATURES

-   Create `/api` folder

    -   productApi.js

    -   authApi.js

-   No axios inside components

-   Centralized error handling

-   Reusable custom hooks:

    -   useProducts

    -   useAuth

    -   usePagination

-   Proper dependency arrays

-   Avoid unnecessary re-renders

---

# 💳 CHECKOUT SIMULATION

-   Show order summary

-   Display total items

-   Display final amount

-   Fake payment button

-   Clear cart after success

-   Redirect to success page

---

# 🏆 BONUS FEATURES (Mid-Level Dev Stuff)

-   Wishlist system

-   Recently viewed products

-   Dark mode (already have)

-   Responsive layout

-   Add rating stars visually

-   Show stock warning when < 10

-   Show related products (same category)

---

# 💎 HARDCORE BONUS (Hire-Ready Level)

-   API retry on failure

-   Global loading spinner

-   Axios interceptor for token

-   Auto logout on 401 error

-   Optimistic UI update

-   Code splitting with React.lazy

-   Error boundary component

---

# 🎯 If You Complete ALL This

You will have:

-   Real API integration

-   Real authentication flow

-   Real filtering system

-   Real production architecture

-   Real scalable state design

That’s **mid-level frontend developer skill set**.

---

If you want, I can now:

-   🔥 Turn this into a clean implementation roadmap (step order)

-   🧠 Give you a proper folder architecture design

-   🧪 Give you a self-evaluation checklist

-   💼 Simulate an interview based on this project

Tell me your next move.