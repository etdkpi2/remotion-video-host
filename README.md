# Remotion video: plugin dan proyek video host

Isi repository ini berasal dari satu percakapan pengembangan (4 Desember 2026): pembaruan plugin `remotion-video` (mode video host dan standar visual umum) dan dua proyek video "Ketika Kita Punya Wewenang atas Orang Lain".

## Isi
| Folder | Isi |
|---|---|
| `plugin/remotion-video/` | Sumber plugin `remotion-video` versi 1.7.0 (skill, templat, aset, skrip). Untuk dipasang sebagai plugin, zip isi folder ini menjadi `remotion-video.plugin`. |
| `proyek/wewenang-tlfe/` | Proyek Remotion versi TERAKHIR: gaya TLFE, host berwarna asli, teks komik, animasi karakter bawaan plugin, 2 bab, punch-in halus, 48 SFX. |
| `proyek/wewenang-dokumenter-gelap/` | Proyek versi PERTAMA (gaya Dokumenter Gelap). Disimpan sebagai riwayat; host masih diberi filter gelap dan digeser tanpa diperbesar (sudah dikoreksi di versi TLFE dan di plugin). |
| `CATATAN_PERCAKAPAN.md` | Ringkasan keputusan, hasil bedah dua video acuan, standar umum, dan daftar perubahan plugin. |

## Yang TIDAK disertakan
- Video asli (`Coba_1_grafis.mp4`, 123 MB) karena melebihi batas 100 MB GitHub. Versi yang sudah dipotong ada di `proyek/*/public/host.mp4` (±7 MB).
- Video acuan (Raymond Chin, Uji Coba for host) karena ukurannya besar dan bukan bahan proyek.
- `node_modules` dan hasil render (`out/`).

## Memasang dan merender satu proyek (GitHub Codespaces)
```
cd proyek/wewenang-tlfe && npm install && npm run srt && npx remotion studio src/index.ts --force-new
```
Render (hentikan Studio dulu dengan Ctrl+C):
```
npm run render
```
Hasil: `out/video.mp4`, 1280x720.

## Push pertama ke repository baru
```
git init && git add . && git commit -m "plugin remotion-video 1.7.0 dan proyek video host" && git branch -M main && git remote add origin https://github.com/<akun>/<nama-repo>.git && git push -u origin main
```
