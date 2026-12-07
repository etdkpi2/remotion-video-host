# Catatan percakapan (4 Desember 2026)

## 1. Alur yang dikerjakan
1. Video host "Coba 1" (2:00, 1280x720) + VO + SRT dibuat versi grafis dengan Remotion.
2. Jeda panjang di ekor tiap klip host (klip ±8 detik, jeda 2-4 detik) dipotong: 2:00 menjadi ±1:12. Kalimat yang terulang di 1:45 dibuang (rekaman identik dengan 1:29).
3. Versi pertama: gaya Dokumenter Gelap (meniru video Raymond Chin).
4. Koreksi pengguna atas versi pertama dan bedah ulang video acuan yang lebih detail.
5. Standar umum dirumuskan (berlaku untuk semua gaya) lalu dimasukkan ke plugin.
6. Bedah video kedua ("Uji Coba for host", gaya TLFE).
7. Versi kedua: gaya TLFE, dengan karakter bawaan plugin, 2 bab, punch-in halus.

## 2. Keputusan pengguna (jadikan aturan)
- Host SELALU berwarna asli; perubahan warna hanya penekanan sesaat.
- Saat host digeser, host ikut diperbesar: tidak boleh ada area kosong (terutama di area logo).
- Zoom dan punch-in harus halus (masuk 0,35-0,45 detik ease-out, kembali 0,6-0,8 detik); tidak boleh lompat seketika.
- Badge judul hanya tampil sebentar (pembuka dan awal bab), ukuran kecil.
- Setiap transisi dan setiap kemunculan elemen punya SFX.
- Teks proporsional terhadap wadahnya (kartu tidak boleh jauh lebih besar dari isinya).
- Video dibagi per bab; titik bab ditentukan dari script dan disetujui dulu.
- Bedah video harus memisahkan STANDAR UMUM dari EKSEKUSI KHAS video acuan. Eksekusi khas (pixel art, papan dart, kartu kertas, meja berkas) tidak boleh dipaksakan ke video lain.
- Plugin hanya diubah bila diminta.
- Ledakan komik bergerigi dipertahankan di video TLFE: dipakai khusus untuk momen penekanan (merah = negatif, biru = pertanyaan/ajakan).
- Karakter animasi memakai karakter bawaan plugin.

## 3. Standar visual umum (semua video)
1. Kamera tidak pernah statis, dan selalu halus.
2. Transisi berkarakter dan selalu bersuara.
3. Setiap kemunculan elemen bersuara (satu kelompok dalam 1 detik berbagi satu SFX).
4. Visual pendukung, bukan hanya teks.
5. Dokumen/bukti disorot bertahap mengikuti ucapan.
6. Dibagi per bab, dengan jeda khusus dan penanda bab yang desainnya mengikuti gaya.
7. Teks proporsional terhadap wadahnya.
8. Ritme: kejadian visual baru tiap ≤ 2 detik; selang-seling host, host + grafis, grafis penuh atau b-roll.

Khusus video host: warna asli; bingkai dinamis tanpa ruang kosong; punch-in 3-5 kali; latar boleh diganti bila host sudah dipisahkan dari latarnya; b-roll; teks di atas host butuh kontras lokal; jangan menutupi wajah.

## 4. Bedah video acuan 1: Raymond Chin (gaya dokumenter investigasi)
Standar yang diambil: host warna asli; punch-in + hitam putih sebagai penekanan; kamera selalu bergerak di grafis (geser, dorong, pindah fokus); transisi flash kamera "cekrek"; b-roll artikel dengan stabilo yang maju sinkron ucapan; latar disesuaikan topik dan teks di belakang host; gambar pendukung; bingkai host berganti kiri/tengah/kanan; teks keterangan dua baris dengan label kecil; video dibagi per bab.
Eksekusi khas (contoh saja): studio gelap hangat, kapital putih + label merah, stabilo kuning, kartu kertas mesin ketik untuk bab, ilustrasi pixel art, peta 3D, papan dart, tangkapan media sosial berbingkai putus-putus.

## 5. Bedah video acuan 2: "Uji Coba for host" (gaya TLFE)
- Struktur: host narator (perpustakaan) + adegan live-action Barak & Nada + b-roll animasi 2D, dibagi bab dengan pembatas logo TLFE.
- Pengenalan karakter: adegan dibekukan, latar hitam putih, tokoh berwarna dengan garis stiker putih, lower-third kiri bawah (kartu logo, label kuning peran, bilah biru nama) masuk dengan sapuan bermotion blur.
- Pembatas bab TLFE: layar biru muda masuk lewat sobekan kertas, logo di tengah, keluar dengan glitch atau kamera mundur ke monitor set.
- Teks komik kuning bergaris gelap, muncul per kata; teks kinetik berwarna di samping host.
- Freeze + bingkai foto miring di atas latar hitam putih; transisi color bar TV; transisi di balik layar (jendela kamera REC, "Sutradara: Cut!", masuk ke monitor berisi pertanyaan refleksi); ceklis GROW yang bertambah per bab.
- Gaya animasi b-roll: kartun 2D datar bergaris tepi gelap, bayangan lembut, latar ilustrasi detail yang dikaburkan, karakter bicara dan bergestur, kamera mengikuti, teks di dalam dunia animasi (layar TV, papan, awan).
- Adegan live-action bisa dibuat animasi: karakter kode dengan rangka, mulut mengikuti suara asli per pembicara, gestur sesuai kalimat; hasilnya lebih sederhana dari ilustrasi acuan (belum dikerjakan; disarankan uji coba 10 detik dulu).

## 6. Perubahan plugin remotion-video (1.6.1 → 1.7.0)
Diubah:
- `.claude-plugin/plugin.json`: versi 1.7.0, deskripsi mode video host.
- `skills/remotion-video/SKILL.md`: cabang mode video host di langkah 0, pembagian bab di langkah 1b, tabel file baru.
- `references/aturan-umum.md`: bagian 2c "Standar visual umum"; SFX wajib di setiap transisi dan kemunculan; kamera wajib halus.
- `references/sfx-peta.md`: transisi selalu bersuara, hanya file yang ada; elemen satu kelompok berbagi satu efek.
- `styles/daftar-singkat.md`: gaya DG (Dokumenter Gelap), pedoman memilih untuk video host, selera pengguna.
- `templat/README.md`: dokumentasi `Kamera` dan `Host`.
Baru:
- `references/mode-video-host.md`: alur dan standar khusus video host.
- `scripts/potong_jeda.py`: potong jeda video + suara di titik yang sama, titik potong di pergantian klip, buang kalimat terulang, sisipkan jeda bab, petakan SRT.
- `styles/detail/gaya-DG.md`: gaya Dokumenter Gelap sebagai salah satu contoh eksekusi.
- `assets/gaya-dokumenter/`: komponen gaya DG (LatarGelap, KartuKertas, Fokus, Stabilo, TeksDekode, KilatCahaya, KotakIkon, PanahPutus, dll), font, palet.
- `templat/src/components/Host.tsx`: video host warna asli, bingkai dinamis, skala minimum otomatis, punch-in halus.
- `templat/src/components/Kamera.tsx`: kamera bertitik kunci (geser, dorong, putar, pindah fokus).

## 7. Komponen gaya TLFE (ada di proyek wewenang-tlfe, BELUM di plugin)
`src/components/Tlfe.tsx`: TeksKomik, LedakanKomik, KartuBab (sobekan kertas), SapuanCahaya, FotoBeku, PitaNama, Kalender, TumpukanKerja, Awan. `src/components/Tanda.tsx`: tanda di atas kepala (!, ?, sakit, hati) dan siluet kosong.

## 8. Catatan teknis
- Render 720p dari komposisi 1920x1080: `--scale=0.6666666666666666` (16 angka 6). `0.6666666667` gagal karena tinggi menjadi 720,000000036.
- `npm run srt` wajib dijalankan setelah memasang ulang proyek (menyelaraskan subtitle dan scene dengan Whisper).
- Font Google tidak bisa diunduh di ruang kerja Claude; gambar diam untuk pemeriksaan memakai font dari paket npm `@fontsource`.
- `sfx-peta.md` masih menyebut beberapa file SFX bernomor 30-46 yang tidak ada di `assets/sfx/` (hanya 01-29); hanya aturan transisi yang sudah disesuaikan.
