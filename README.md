# Pinkan PWA

Tampilan aplikasi Pinkan (Pendataan Inventaris Kantor) di GitHub Pages. Data tetap di Google Sheets lewat Apps Script.

| File | Fungsi |
| --- | --- |
| `config.js` | Alamat server (link `/exec`). **Satu-satunya file yang wajib diubah.** |
| `index.html` | Tampilan aplikasi |
| `manifest.webmanifest` | Nama, warna, dan ikon saat dipasang di HP |
| `sw.js` | Membuat aplikasi cepat terbuka dan bisa dipasang |
| `icons/` | Ikon aplikasi |

> Jangan mengunggah `Code.gs` ke sini. Isinya memuat ID spreadsheet dan folder foto.

## 1. Setting Apps Script

1. Ganti isi `Code.gs` dengan versi yang memuat fungsi `doPost`, lalu simpan.
2. Buka **Deploy > Manage deployments > Edit** (ikon pensil).
3. Atur:
   - **Version**: New version
   - **Execute as**: Me
   - **Who has access**: Anyone (bukan "Anyone with Google account")
4. Jalankan `siapkan()` sekali dari editor dan setujui izinnya.
5. Klik **Deploy**, lalu salin link **Web app** yang berakhiran `/exec`.

6. Buka link itu di jendela penyamaran (Incognito). Harus tampil "Server Pinkan aktif" atau halaman login, tanpa diminta login Google.

## 2. Setting `config.js`

Ganti `GANTI_DENGAN_LINK_EXEC` dengan link tadi:

```js
window.PINKAN = {
  API_URL: 'https://script.google.com/macros/s/XXXXXXXX/exec'
};
```

## 3. Unggah ke GitHub

1. Di github.com klik **New repository**, beri nama `pinkan`, pilih **Public**, lalu **Create repository**.
2. Klik **uploading an existing file**, lalu seret semua isi folder ini, termasuk folder `icons`. `index.html` harus berada di halaman depan repository, bukan di dalam folder lain.
3. Klik **Commit changes**.

## 4. Setting GitHub Pages

1. Buka **Settings > Pages**.
2. **Source**: Deploy from a branch
3. **Branch**: `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1-2 menit. Alamat aplikasi: `https://NAMA-AKUN.github.io/pinkan/`
5. Pastikan **Enforce HTTPS** tercentang.

## 5. Pasang di perangkat

- **Android / komputer (Chrome, Edge)**: buka alamat aplikasi, tekan **Pasang aplikasi di perangkat ini** di bawah tombol Login.
- **iPhone / iPad**: buka di Safari, ketuk **Bagikan**, lalu **Tambahkan ke Layar Utama**.

## Memperbarui

- **Tampilan**: unggah ulang file yang berubah. Aplikasi mengambil versi baru sendiri.
- **Code.gs**: Deploy > Manage deployments > Edit > New version. Jangan memakai "New deployment" karena link `/exec` akan berubah.

## Bila ada masalah

| Pesan | Penyebab |
| --- | --- |
| API_URL di config.js belum diisi | Link di `config.js` belum diganti atau tidak berakhiran `/exec` |
| Server menolak atau tidak ditemukan | Akses deployment belum **Anyone**, belum memilih **New version**, izin belum diberikan (jalankan `siapkan()`), atau link di `config.js` salah |
| Server belum siap | Apps Script membalas dengan halaman kesalahan; buka link `/exec` untuk melihatnya |
| Halaman 404 | GitHub Pages belum aktif, atau `index.html` berada di dalam folder lain |
