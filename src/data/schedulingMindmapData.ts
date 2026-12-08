export const schedulingNodeDescriptions: Record<string, string[]> = {
  scheduling: [
    'CPU Scheduling menentukan proses mana yang berada di Ready Queue yang akan dialokasikan ke CPU.',
    'Dilakukan agar penggunaan CPU terjadi secara optimal (maksimal utilisasi, minimal waktu tunggu/response).',
  ],
  param_scheduling: [
    'Parameter yang digunakan untuk mengukur dan membandingkan performa algoritma penjadwalan CPU.',
  ],
  service_time: [
    'Waktu eksekusi proses (Burst Time): total lama waktu CPU yang dibutuhkan proses untuk selesai.',
  ],
  arrival_time: [
    'Waktu kedatangan: titik waktu saat proses pertama kali masuk ke dalam sistem / Ready Queue.',
  ],
  finish_time: [
    'Waktu selesai: titik waktu saat proses benar-benar selesai dieksekusi sepenuhnya oleh CPU.',
  ],
  tat: [
    'Turnaround Time (TAT): total waktu yang dihabiskan suatu proses di sistem sejak datang hingga selesai.',
    'Rumus: TAT = Finish Time − Arrival Time',
  ],
  ntat: [
    'Normalized Turnaround Time (NTAT): rasio delay eksekusi proses terhadap waktu layanannya.',
    'Rumus: NTAT = TAT ÷ Service Time',
    'Semakin kecil nilainya (mendekati 1.00), maka semakin baik responsnya.',
  ],
  non_preemptive: [
    'Non-Preemptive: proses yang sedang dieksekusi CPU tidak boleh disela/dihentikan paksa sampai proses tersebut selesai.',
  ],
  preemptive: [
    'Preemptive: proses yang sedang berjalan di CPU boleh disela/dihentikan sementara jika ada proses lain yang prioritasnya lebih tinggi atau jatah waktunya (quantum) habis.',
  ],
  fcfs: [
    'First Come First Serve (FCFS): proses dieksekusi berurutan sesuai waktu kedatangannya (FIFO).',
    'Sederhana, namun proses pendek bisa menunggu lama di belakang proses panjang (convoy effect).',
  ],
  spn: [
    'Shortest Process Next (SPN): memilih proses siap (ready) dengan Service Time paling pendek.',
    'Bersifat Non-Preemptive sehingga proses yang sudah jalan diselesaikan hingga tuntas.',
  ],
  hrrn: [
    'Highest Response Ratio Next (HRRN): memilih proses dengan Response Ratio terbesar saat CPU bebas.',
    'Rumus: Response Ratio = (W + S) ÷ S, di mana W = Waiting Time dan S = Service Time.',
    'Memperhitungkan waktu tunggu sehingga mencegah starvation pada proses yang lama.',
  ],
  srt: [
    'Shortest Remaining Time (SRT): versi preemptive dari SPN.',
    'Selalu memilih proses dengan sisa waktu eksekusi paling sedikit; dapat menyela proses yang sedang berjalan ketika ada proses baru datang dengan sisa waktu lebih kecil.',
  ],
  round_robin: [
    'Round-Robin: setiap proses mendapat jatah waktu eksekusi tetap (quantum).',
    'Jika jatah quantum habis tetapi proses belum selesai, proses dihentikan sementara dan masuk ke bagian belakang antrian (Ready Queue), lalu bergantian dengan proses lain.',
  ],
  feedback: [
    'Feedback (Multilevel Feedback Queue): cara kerjanya mirip Round-Robin dengan beberapa tingkat antrian prioritas (RQ0, RQ1, RQ2, ...).',
    'Perbedaan utama: menggunakan tabel Request Queue (RQ) dan mengeksekusi proses pada posisi yang lebih atas dan lebih kanan di tabel RQ.',
    'Terdapat 2 varian quantum: Sederhana (q = 1) dan Dinamis (q = 2^i).',
  ],
};
