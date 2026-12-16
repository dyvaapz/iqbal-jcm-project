# IQBAL.DEV — M. Iqbal Arrasid

Portfolio statis untuk mata kuliah Jaringan Cerdas Multimedia. Semua halaman aplikasi menggunakan HTML, CSS, dan JavaScript agar dapat di-host di Vercel.

## Struktur
- `index.html` — homepage
- `assignments.html` — daftar 12 tugas
- `about.html` — profil
- `JarCeMul.../` — aplikasi masing-masing tugas
- `supabase-config.js` — konfigurasi Supabase (isi setelah membuat project baru)
- `supabase/SUPABASE-SETUP-IQBAL.sql` — SQL untuk Tugas 01 dan 12

## Menyiapkan Supabase
1. Buat project Supabase baru khusus M. Iqbal Arrasid.
2. Buka Project Settings / API dan salin Project URL serta publishable key.
3. Isi `supabase-config.js`. Jangan gunakan secret/service_role key.
4. Buka SQL Editor, jalankan seluruh isi `supabase/SUPABASE-SETUP-IQBAL.sql`.
5. Uji upload, edit, dan delete pada Tugas 01 dan Tugas 12.

## Menjalankan lokal
Buka folder ini di VS Code lalu jalankan `index.html` dengan Live Server.

## Deploy
1. Buat repository GitHub baru, misalnya `iqbal-jcm-portfolio`.
2. Upload seluruh isi folder project ini ke root repository.
3. Import repository tersebut ke Vercel.
4. Framework Preset: Other. Build Command dan Install Command dikosongkan.
5. Deploy.

## Catatan
- Tugas 03 dibuat sebagai scanner browser-side. Browser tidak mengizinkan website membaca DNS/IP privat atau header server sembarang domain tanpa backend/CORS. Hasilnya adalah uji fetch dan durasi percobaan, bukan ping ICMP atau fingerprint server penuh.
- Tugas 04 memakai Web Speech API pada browser. Ketersediaan suara Bahasa Indonesia bergantung pada perangkat/browser.
- Tugas 05 memakai TensorFlow.js MobileNet dan perlu koneksi internet untuk memuat model.
- SQL memakai kebijakan akses publik untuk demo tugas. Jangan menyimpan data pribadi/sensitif. Untuk aplikasi produksi, tambahkan autentikasi dan kebijakan RLS yang membatasi akses per pengguna.


## Tugas 10 — GLOBE
Aplikasi atlas sejarah dunia interaktif berbasis peta 2D. Login visitor/admin merupakan simulasi frontend untuk demo; tidak menggunakan database.
