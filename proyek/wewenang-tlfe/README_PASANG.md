# Ketika Kita Punya Wewenang atas Orang Lain (versi gaya TLFE)

9 scene, ±1:18 (jeda panjang dipotong, 2 jeda bab disisipkan), video host berwarna asli + teks komik + animasi kartun 2D, 48 SFX bawaan, subtitle aktif, hasil render 1280x720.

1. Unggah zip ke panel Explorer di GitHub Codespaces.
2. Pasang dan buka Studio (satu baris):
   ```
   rm -rf src public && unzip -o video_wewenang_tlfe.zip && rm video_wewenang_tlfe.zip && npm install && ls public && npm run srt && npx remotion studio src/index.ts --force-new
   ```
   Buka Studio lagi: `npx remotion studio src/index.ts --force-new` atau `pkill -f remotion; npx remotion studio src/index.ts --force-new`
3. Render (hentikan Studio dulu dengan Ctrl+C): `npm run render`
4. Simpan: `git add . && git commit -m "video wewenang tlfe" && git push`
