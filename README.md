# PulseBoard

A modern Admin Dashboard built with **Next.js (App Router)**, **Material UI (MUI)**, **NextAuth**, and **Zustand**, powered by the **DummyJSON Public API**.

PulseBoard allows administrators to authenticate, manage users, and manage products with pagination, search, and filtering functionality.

---

## 🚀 Tech Stack

- **Next.js 13+ (App Router)**
- **Material UI (MUI)**
- **NextAuth (Credentials Provider)**
- **Zustand (State Management)**
- **DummyJSON API**
- **TypeScript**

---

## 📁 Project Structure

```
src/
 ├── app/
 │   ├── (auth)/
 │   │    └── login/page.tsx
 │   ├── (dashboard)/
 │   │    ├── layout.tsx
 │   │    ├── users/
 │   │    │    ├── page.tsx
 │   │    │    └── [id]/page.tsx
 │   │    ├── products/
 │   │    │    ├── page.tsx
 │   │    │    └── [id]/page.tsx
 │   ├── layout.tsx
 │
 ├── components/
 │    ├── Sidebar.tsx
 │    ├── UserCard.tsx
 │    ├── ProductCard.tsx
 │
 ├── store/
 │    ├── authStore.ts
 │    ├── userStore.ts
 │    ├── productStore.ts
```

---

# 🛠 Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/PulseBoard.git
cd PulseBoard
```

## 2️⃣ Install Dependencies

```bash
npm install
```

## 3️⃣ Add Environment Variables

Create a `.env.local` file:

```
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

Generate secret:

```bash
openssl rand -base64 32
```

## 4️⃣ Run Development Server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

# 🔐 Authentication

Authentication is handled using:

- **NextAuth Credentials Provider**
- **DummyJSON Auth API**

## Login API

```
POST https://dummyjson.com/auth/login
```

### Example Request:

```json
{
  "username": "kminchelle",
  "password": "0lelplR"
}
```

### Example Response:

```json
{
  "id": 15,
  "username": "kminchelle",
  "email": "kminchelle@x.dummyjson.com",
  "token": "..."
}
```

## Flow

1. User submits login form.
2. NextAuth `authorize()` calls DummyJSON API.
3. If valid → session created (JWT strategy).
4. Token stored in:
   - NextAuth session
   - Zustand `authStore`

---

# 🛡 Route Protection

Protected routes are handled using **NextAuth Middleware**.

### middleware.ts

```ts
export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/users/:path*", "/products/:path*"],
};
```

If user is not authenticated → redirected to login page.

---

# 📊 Dashboard Layout

- Sidebar navigation (Users, Products)
- Persistent layout using Next.js App Router nested layouts
- Responsive design using MUI Drawer & Grid

---

# 👥 Users Section

## 📌 Users List Page

### API

```
GET https://dummyjson.com/users?limit=10&skip=0
```

### Search

```
GET https://dummyjson.com/users/search?q=John
```

### Pagination Logic

```ts
const skip = (page - 1) * limit;
```

### Displayed Fields

- First Name
- Last Name
- Email
- Gender
- Phone
- Company

Each row includes a **View Button** → navigates to `/users/{id}`

---

## 👤 Single User Page

### API

```
GET https://dummyjson.com/users/{id}
```

### Displayed Data

- Full Name
- Email
- Phone
- Gender
- Age
- Birth Date
- Address
- Company Details

Includes:

```
← Back to Users
```

---

# 🛍 Products Section

## 📦 Products List Page

### API

```
GET https://dummyjson.com/products?limit=10&skip=0
```

### Search

```
GET https://dummyjson.com/products/search?q=phone
```

### Category Filter

```
GET https://dummyjson.com/products/category/{category}
```

Example:

```
GET https://dummyjson.com/products/category/smartphones
```

### Displayed Data

- Thumbnail Image
- Title
- Price
- Category
- Rating

Grid layout using MUI `Grid` + `Card`.

---

## 📄 Single Product Page

### API

```
GET https://dummyjson.com/products/{id}
```

### Displayed Data

- Large Product Image
- Title
- Category (Chip)
- Rating (Stars)
- Price
- Description
- Stock
- Brand

Includes:

```
← Back to Products
```

---

# 🧠 Zustand Store Architecture

## 1️⃣ authStore.ts

```ts
{
  user: object | null,
  token: string | null,
  login(),
  logout()
}
```

Handles authentication state.

---

## 2️⃣ userStore.ts

```ts
{
  users: [],
  total: number,
  loading: boolean,
  fetchUsers(),
  searchUsers()
}
```

Manages users data and pagination.

---

## 3️⃣ productStore.ts

```ts
{
  products: [],
  total: number,
  loading: boolean,
  fetchProducts(),
  searchProducts(),
  filterByCategory()
}
```

Manages products state and filtering.

---

# ⚡ Performance Optimizations

- `useMemo` for computed values
- `useCallback` for stable handlers
- API-side pagination (limit & skip)
- Global state caching with Zustand

---

# 📚 How To Test Locally

### Login with DummyJSON credentials:

```
Username: kminchelle
Password: 0lelplR
```

Then:

- Navigate to Users
- Navigate to Products
- Test search
- Test pagination
- Test category filter
- Test detail pages

---

# 🏁 Assignment Completion Checklist

- [x] Authentication using DummyJSON
- [x] NextAuth integration
- [x] Protected routes
- [x] Users list with pagination & search
- [x] Single user page
- [x] Products grid with pagination & search
- [x] Category filtering
- [x] Single product page
- [x] Zustand state management
- [x] Responsive UI with MUI
- [x] Clean folder structure

---

# 🏆 Conclusion

PulseBoard demonstrates:

- Modern Next.js App Router architecture
- Secure authentication flow
- Clean state management with Zustand
- Efficient API consumption
- Responsive UI design using Material UI

This project reflects best practices for building scalable frontend dashboards.

---
