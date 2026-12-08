# Responsi Sisop: Interactive Study Board 🚀

Aplikasi web interaktif pembelajaran **Sistem Operasi** dengan antarmuka bergaya *infinite canvas* (Miro/FigJam), mencakup halaman pemilihan materi (*Landing Page*), **Mind Map Interaktif**, dan **Modul Latihan Soal** untuk 3 topik utama: **Deadlock**, **Manajemen Memori & Virtual Memori**, dan **Scheduling**.

---

## ✨ Fitur Utama

### 1. Halaman Pilihan Materi (*Index / Landing Page*)
- Navigasi langsung dari halaman utama untuk memilih salah satu dari 3 papan materi:
  - **Deadlock** (`Deadlock Board`)
  - **Manajemen Memori & Virtual Memori** (`Memori Board`)
  - **Scheduling** (`Scheduling Board`)
- Dilengkapi bilah navigasi (*Navbar Pill*) untuk berpindah antara tab **Mind Map** dan **Latihan Soal**, serta tombol kembali ke halaman utama.

### 2. Infinite Miro-Style Canvas
- Pan kanvas dengan klik-kiri pada area *dot grid* (mode **Pilih**) atau klik-kanan tarik (*drag*) dari mana saja, dengan menu konteks bawaan browser dinonaktifkan.
- Zoom halus dengan *scroll mouse* berpusat pada kursor serta widget kontrol on-screen (`+` / `−` / *Fit to Screen*).
- Latar belakang *dot grid* responsif.

### 3. Stabilo & Penghapus Interaktif (*Highlighter & Eraser*)
- **Mode Stabilo**: 5 pilihan warna pastel transparan dengan 3 ukuran kuas (*Kecil*, *Sedang*, *Tebal*).
- **Mode Penghapus**: Hapus sebagian coretan stabilo secara presisi dengan 3 pilihan ukuran penghapus (*Kecil*, *Sedang*, *Besar*).
- **World-Coordinate Rendering**: Seluruh area layar/kanvas (termasuk bagian kiri di setiap papan dan berbagai level zoom/pan) dapat dicoret dan dihapus tanpa terpotong.
- Tombol **Hapus Ink** untuk membersihkan seluruh coretan secara instan.

---

## 📚 Materi & Latihan Soal

### 1. 🔒 Deadlock
- **Mind Map**: Diagram RAG (*Resource Allocation Graph*), 4 Kondisi Deadlock (*Mutual Exclusion*, *Hold and Wait*, *No Preemption*, *Circular Wait*), serta 3 Metode Penanganan (*Prevention*, *Avoidance / Banker's Algorithm*, *Detection*), lengkap dengan *tooltip* interaktif.
- **Latihan Soal**: Soal Avoidance 1 & Avoidance 2 bertahap ($t_0 / t_1 / t_2$), Detection 1 & Detection 2, serta Dining Philosopher, lengkap dengan validasi matriks, *Kotretan* langkah penyelesaian, tombol *Reset*, dan *Kunci Jawaban*.

### 2. 🧠 Manajemen Memori & Virtual Memori
- **Mind Map**: Menampilkan dua papan mind map berdampingan — **Manajemen Memori** (*Paging Sederhana* & *Segmentasi Sederhana*) dan **Virtual Memori** (*Fetch*, *Placement*, *Replacement Policy*: Optimal, LRU, FIFO, Clock Policy 1-Bit, serta ilustrasi tabel Page Frame & daftar istilah).
- **Latihan Soal**:
  - **Soal 1 & 2**: Paging Sederhana & Pemetaan Alamat Fisik melalui Page Table.
  - **Soal 3**: Segmentasi Sederhana (pengecekan *Limit Check* dan perhitungan alamat fisik).
  - **Soal 4**: Simulasi *Page Replacement* interaktif (Optimal, LRU, FIFO, dan Clock Policy 1-Bit lengkap dengan kolom pointer `->`, baris Page Address Stream & Fault di luar kotak tabel frame, serta input *Fault Ratio* dan *Hit Ratio*).

### 3. ⏱️ Scheduling
- **Mind Map**: Parameter Scheduling (*Service Time*, *Arrival Time*, *Finish Time*, *TAT*, *NTAT*), klasifikasi **Non Preemptive** (*FCFS*, *SPN*, *HRRN* beserta rumus `(W+S) ÷ S`), dan **Preemptive** (*SRT*, *Round-Robin*, *Feedback* varian Sederhana `q = 1` & Dinamis `q = 2^i`).
- **Latihan Soal**:
  - **7 Studi Kasus**: FCFS, SPN, SRT, HRRN, Round Robin (`quantum = 3`), Feedback (`q = 1`), dan Feedback (`q = 2^i`).
  - **Tabel Timeline Eksekusi Interaktif**: Klik atau seret (*click-and-drag*) sel waktu untuk mewarnai proses yang sedang berjalan.
  - **Tabel Metrik**: Pengisian *Finish Time*, *Turnaround Time*, *NTAT*, dan *Mean NTAT* (mendukung tanda koma maupun titik).
  - **Tabel Request Queue (RQ) Khusus Feedback**: Pengisian daftar antrian per level (`RQ0`–`RQ3`) dan penandaan sel (*highlight*) eksekusi posisi teratas & terkanan.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Linter**: Oxlint
- **Deployment**: Vercel ready (`vercel.json`)

---

## 🚀 Menjalankan Secara Lokal

```bash
# Install dependencies
npm install

# Jalankan server development
npm run dev

# Cek lint
npm run lint

# Build untuk produksi
npm run build

# Preview hasil build produksi
npm run preview
```
