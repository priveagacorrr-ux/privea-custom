# percetakan-merchandise

Website landing page, katalog interaktif, dan galeri dokumentasi untuk studio percetakan & merchandise custom **privea custom**.

## Deploy via GitHub Pages

Proyek ini sudah dilengkapi workflow otomatis di `.github/workflows/priveadeploy.yml` dan dukungan base path dinamis di `vite.config.ts`.

### Langkah Deploy:
1. Buat repository baru di GitHub dan push seluruh file proyek ke branch `main` (atau `master`):
   ```bash
   git init
   git add .
   git commit -m "Initial commit percetakan-merchandise"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
2. Buka repository di GitHub, lalu masuk ke **Settings → Pages**.
3. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
4. Setiap push ke branch `main`/`master` (atau melalui menu **Actions → Deploy ke GitHub Pages → Run workflow**) akan otomatis membuild `dist/` dan menerbitkan website ke URL GitHub Pages Anda.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk build produksi lokal:

```bash
npm run build
npm run preview
```
