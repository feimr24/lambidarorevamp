# LAMBIDARO

Frontend Next.js dengan katalog layanan publik statis, aset aplikasi dari Figma, dan navigasi ke layanan resmi. Sumber halaman berada di src/app. Semua gambar dan font tersedia secara lokal.

## Jalankan

Gunakan Node.js 22.12 atau lebih baru. Dari direktori proyek jalankan:

```sh
corepack pnpm@10.34.3 install --frozen-lockfile
corepack pnpm@10.34.3 dev --hostname 127.0.0.1 --port 3227
```

Buka http://127.0.0.1:3227. Untuk memeriksa TypeScript jalankan `corepack pnpm@10.34.3 typecheck`. Untuk membangun ekspor statis jalankan `corepack pnpm@10.34.3 build`. Direktori out berisi versi siap disajikan melalui server berkas statis. Endpoint percakapan MangCek bersifat opsional; pada instalasi lokal panel menampilkan kontak bantuan resmi.
