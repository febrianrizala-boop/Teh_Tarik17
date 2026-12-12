# TEH TARIK 17

Website multi-halaman untuk menu, informasi brand, lokasi, kontak, profil browser, dan pemesanan melalui WhatsApp. Dibuat dengan HTML, CSS, dan JavaScript tanpa proses build.

## Menjalankan website

Buka `index.html` atau jalankan server statis dari folder proyek, misalnya `python -m http.server 8000`, lalu kunjungi `http://localhost:8000`. Server lokal disarankan agar fitur penyimpanan browser dan navigasi bekerja konsisten.

## Mengubah informasi usaha

Edit `js/config.js` untuk mengubah nomor WhatsApp, akun Instagram/TikTok, alamat, tautan Maps, dan jam operasional. Email bisnis sengaja dibiarkan kosong karena belum diberikan. Harga, deskripsi, kategori, dan foto produk diatur di `js/products.js`.

Foto digunakan secara lokal di dalam `images/`; nama file produk di `js/products.js` harus sesuai dengan file di `images/products/`.
Foto stok bersumber dari Unsplash, yang menyediakan foto di bawah Unsplash License untuk penggunaan komersial; foto ini adalah referensi visual, bukan dokumentasi produk/lokasi TEH TARIK 17. Untuk menampilkan produk/tempat secara persis, ganti dengan foto asli TEH TARIK 17. Sumber foto dapat ditelusuri melalui ID Unsplash berikut: `photo-1558857563-b371033873b8`, `photo-1572490122747-3968b75cc699`, `photo-1515823064-d6e0c04616a7`, `photo-1517578239113-b03992dcdd25`, `photo-1556679343-c7306c1976bc`, `photo-1576092768241-dec231879fc3`, `photo-1544787219-7f47ccb76574`, `photo-1571934811356-5cc061b6821f`, `photo-1445116572660-236099ec97a0`, `photo-1501339847302-ac426a4a7cbb`, `photo-1495474472287-4d71bcdd2085`.

## Fitur

- Halaman Home, Menu, Order, Space, Contact, About, dan Profile.
- Keranjang bersama antarhalaman berbasis LocalStorage.
- Filter menu, ubah jumlah/hapus produk, ringkasan total, dan pemesanan WhatsApp.
- Kritik dan saran divalidasi lalu disiapkan untuk dikirim melalui WhatsApp; tidak disimpan di server.
- Profil dan riwayat tersimpan lokal di browser; tidak ada backend, login, atau sinkronisasi akun.
- Navigasi mobile, tata letak responsif, dan animasi yang menghormati preferensi reduced motion.

Kontak resmi: WhatsApp 0812-2705-0694, Instagram [@febrianrizala_](https://www.instagram.com/febrianrizala_?cnvx=MTd5YnIzY2hlbzh6cg==), TikTok @febriant173, alamat 9VV8+MH7 Wirun, Kabupaten Sukoharjo, Jawa Tengah.
