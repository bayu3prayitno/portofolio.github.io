# KickDraw untuk portofolio

Paket tambahan untuk bayu3prayitno/portofolio.github.io pada revisi 14d517c. URL tujuan https://triprayitno.my.id/kickdraw/ setelah diterbitkan.

## Memasang

1. Ekstrak isi ZIP ke akar salinan repositori. Gabungkan folder, pertahankan file yang sudah ada. Pastikan folder tersembunyi `.github` ikut tersalin.
2. Jalankan `npm ci`, `npm run build`, kemudian `npm run preview`. Buka /kickdraw/ di alamat yang ditampilkan. Vite menyalin public/kickdraw ke dist/kickdraw secara otomatis. Halaman utama dan menu tidak berubah.
3. Tinjau perubahan dengan `git status --short`. Saat siap, masukkan public/kickdraw, tools/kickdraw, dan .github/workflows/kickdraw-sync.yml ke cabang main melalui alur GitHub Anda. Workflow deploy.yml yang sudah ada menerbitkan situs.
4. Di GitHub Actions, jalankan **KickDraw data sync** dari main untuk menguji pembaruan. Workflow perlu izin contents write untuk menyimpan data di main dan actions write untuk memanggil deploy.yml. Aturan perlindungan cabang dapat menolak push bot. Jangan menonaktifkan aturan tanpa meninjau dampaknya.
5. Opsional, tambahkan API_FOOTBALL_KEY di Settings → Secrets and variables → Actions. Jangan menaruh kunci di public, template, atau variabel VITE_. Tanpa kunci, sinkronisasi tetap memakai ESPN.

## Pembaruan

Jadwal harian pukul 03.23 WIB (20.23 UTC). GitHub bisa menunda eksekusi atau menonaktifkan jadwal pada repositori publik yang lama tidak aktif. Setelah sinkronisasi, workflow memanggil deployment portofolio yang sudah ada. Refresh halaman untuk memuat data baru. Versi ZIP offline adalah salinan saat diunduh.

ESPN memasok fase utama UCL, UEL, AFC Champions League Elite dan AFC Champions League 2 serta liga domestik terkonfigurasi di sync.py. API-Football diprioritaskan untuk Indonesia dan Arab Saudi bila ada kunci, dan menjadi cadangan liga lain. Akses bergantung pada kuota dan musim yang didukung paket Anda. Endpoint ESPN dapat berubah. Musim dimulai Juli. Jika format kompetisi berubah, sesuaikan jumlah peserta di sync.py. Empat kompetisi antarklub diperbarui bersamaan setelah semua daftar lengkap. Sumber yang gagal mempertahankan data terakhir. Periksa status di Database Tim dan log Actions.

Tim nasional, liga di luar konfigurasi, tier, rating dan alias tetap dikelola manual. Perbarui tools/kickdraw/teams.json tanpa mengurutkan ulang ID. Klub baru mendapat tier perkiraan. Logo dari ESPN, API-Sports dan FlagCDN diperiksa bergiliran selama 14 hari bila tersedia ID sumber. Logo lama dipertahankan jika unduhan gagal. Klub baru tanpa gambar mendapat inisial sementara. Periksa lisensi logo dan ketentuan sumber sebelum publikasi. Data bukan daftar resmi Konami.

## Menjalankan secara lokal

Dari tools/kickdraw dengan Python 3.12, jalankan rangkaian berikut.

```sh
python -m pip install 'Pillow>=11,<14'
python sync.py
python build.py
```

Untuk membangun ulang dari snapshot tanpa jaringan, cukup jalankan `python build.py`. Aplikasi memuat data tertanam dalam index.html yang dibuat dari JSON. Service worker hanya mengelola /kickdraw/ dan menyimpan halaman terakhir untuk akses offline setelah kunjungan online berhasil. Nama pemain dan hasil undian tersimpan di browser. Penyimpanan pratinjau dan domain portofolio terpisah.

## Membatalkan

Nonaktifkan workflow KickDraw data sync dan hapus hanya file tambahan paket dari repositori, kemudian terbitkan kembali situs melalui deploy.yml.
