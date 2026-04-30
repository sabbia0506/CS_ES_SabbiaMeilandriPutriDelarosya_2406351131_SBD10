# 🏀 Ballers Pasundan — Basketball Footwear (Frontend)

## Cara Setup

### 1. Copy folder `frontend` ke dalam folder `CS_ES_SabbiaMeilandriPutrriDelarosya_2406351131_SBD10`

Struktur folder jadi kayak gini:
```
CS_ES_SabbiaMeilandriPutrriDelarosya_2406351131_SBD10/
├── completed_backend/    ← backend yang sudah ada
├── frontend/             ← TARUH DISINI
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
```

### 2. Install Dependencies

Buka terminal, masuk ke folder frontend:
```bash
cd frontend
npm install
```

### 3. Jalankan Backend (di terminal terpisah)

```bash
cd completed_backend
npm start
```
Backend jalan di `http://localhost:3000`

### 4. Jalankan Frontend

```bash
cd frontend
npm run dev
```
Frontend jalan di `http://localhost:5173`

### 5. Buka Browser

Buka `http://localhost:5173`

## Fitur

- ✅ Landing Page dengan Hero Carousel, Signature Players, Shop by Brand
- ✅ Login & Register (terhubung ke backend)
- ✅ Navbar dengan dropdown per brand (Nike, Air Jordan, Adidas, Puma)
- ✅ Katalog produk per brand per kategori (4 brand × 2 kategori × 3 produk)
- ✅ Detail produk dengan pilih size, Add to Cart, Checkout
- ✅ Shopping Cart dengan summary
- ✅ Profile page setelah login
- ✅ Wishlist
- ✅ Notifikasi
- ✅ Blog page dengan 5 artikel
- ✅ Search produk
- ✅ Footer
- ✅ Color palette sesuai spesifikasi (Palladian, Oatmeal, Blue Fantastic, Burning Flame, Truffle Trouble, Abyssal)
- ✅ Responsive (desktop & mobile)

## Tech Stack

- React 18
- React Router DOM
- Vite
- Lucide React (icons)
- Axios

## Deploy

Untuk build production:
```bash
npm run build
```
Hasil build ada di folder `dist/`, upload ke Netlify/Vercel/GitHub Pages.

---
© 2026, Ballers Pasundan. By Sabbia Meilandri Putri Delarosya
