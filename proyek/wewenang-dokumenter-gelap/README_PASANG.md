# Ketika Kita Punya Wewenang atas Orang Lain

9 scene, durasi ±1:12 (jeda panjang video asli sudah dipotong), gaya Dokumenter Gelap, video host + grafis kode, 27 SFX bawaan, subtitle aktif, hasil render 1280x720.
Video host ada di `public/host.mp4` (tanpa suara); suara dari `public/vo.mp3` (dipotong sama persis).

1. Unggah zip ke panel Explorer di GitHub Codespaces, di area kosong di bawah daftar file.
2. Pasang dan buka Studio (satu baris):
   ```
   rm -rf src public && unzip -o video_wewenang_leader.zip && rm video_wewenang_leader.zip && npm install && ls public && npm run srt && npx remotion studio src/index.ts --force-new
   ```
   Jika Studio sudah pernah dibuka lalu ditutup:
   ```
   npx remotion studio src/index.ts --force-new
   ```
   atau
   ```
   pkill -f remotion; npx remotion studio src/index.ts --force-new
   ```
3. Di Studio pilih "Main", klik di area video, tekan spasi untuk memutar.
4. Render (hentikan Studio dengan Ctrl+C dulu):
   ```
   npm run render
   ```
5. Simpan ke GitHub:
   ```
   git add . && git commit -m "video jadi" && git push
   ```
