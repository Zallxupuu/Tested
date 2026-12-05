
# gas-nugas 🚀

**gas-nugas** adalah aplikasi **full-stack** berbasis **Laravel (Backend API)** dan **Frontend (React + Vite)** yang dibuat untuk tugas dan latihan pengembangan web.

---

## 🧠 Teknologi

- **Backend**: Laravel, PHP, Composer, MySQL
- **Frontend**: React, Vite, JavaScript
- **Tools**: NPM, Git

---

## 🚀 Instalasi & Menjalankan Project (SATU LANGKAH TERPADU)

Ikuti langkah berikut secara berurutan.

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Zallxupuu/Tested.git (NamaFolder)
cd (NamaFolder)

2️⃣ Install Dependencies Backend (Laravel)
composer install
cp .env.example .env
php artisan key:generate


⚠️ Konfigurasi database di file .env:

DB_DATABASE=nama_database
DB_USERNAME=root
DB_PASSWORD=


Lalu jalankan migrasi:

php artisan migrate


Jalankan server backend:

php artisan serve


Backend berjalan di:

http://localhost:8000

3️⃣ Install Dependencies Frontend

Masuk ke folder frontend:

cd frontend
npm install
npm run dev


Frontend berjalan di:

http://localhost:5173

🔁 Koneksi Frontend ke Backend

Pastikan frontend memanggil API:

http://localhost:8000/api


Jika perlu, sesuaikan URL API di file konfigurasi frontend (axios / fetch).

📁 Struktur Project (Ringkas)
(NamaFile)/
├── app/                # Backend Laravel
├── database/
├── routes/
├── frontend/           # Frontend React + Vite
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── .env.example
├── composer.json
└── README.md

🏗️ Build Production (Frontend)
npm run build


Output build ada di folder dist/.

👤 Author

Zallxupuu
GitHub: https://github.com/Zallxupuu

📜 Lisensi

Belum ditentukan.


---
