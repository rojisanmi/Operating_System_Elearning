export interface SchedulingProcess {
  id: string; // 'A', 'B', etc.
  arrivalTime: number;
  serviceTime: number;
  finishTime: number;
  turnaroundTime: number;
  ntat: string; // exact formatted display string e.g. '1,4'
  ntatNumeric: number; // numeric value for flexible comparison
  ntatAltNumeric?: number; // e.g. if docx rounded 2,34 vs 2,33
  activeSlots: number[]; // list of time unit indices t (where t means [t, t+1]) that are colored
}

export interface RqCellAnswer {
  queueText: string; // e.g. 'B A' or ''
  highlighted: boolean; // whether this cell is selected/highlighted at time t
}

export interface SchedulingExercise {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  instruction: string;
  algorithmNote?: string;
  totalTimeSlots: number; // 16 (time 0..16)
  processes: SchedulingProcess[];
  meanNtat: string;
  meanNtatNumeric: number;
  hasRqTable?: boolean;
  rqRows?: {
    label: string; // 'RQ0', 'RQ1', 'RQ2', 'RQ3'
    cells: RqCellAnswer[]; // length = 16 (for t = 0..15)
  }[];
  rqNote?: string;
  steps: {
    title: string;
    explanation: string;
  }[];
}

export const schedulingExercises: SchedulingExercise[] = [
  // ── SOAL 1: FCFS ───────────────────────────────────────────
  {
    id: 'fcfs',
    tabLabel: 'Soal 1: FCFS',
    badge: 'Non-Preemptive • FCFS',
    title: 'Soal 1: First Come First Serve (FCFS)',
    subtitle: 'Eksekusi berurutan sesuai waktu kedatangan tanpa selaan',
    instruction:
      'Jumlah proses 4 (A, B, C, dan D). Menggunakan algoritma FCFS, warnai sel waktu eksekusi yang terjadi pada tabel timeline di bawah serta lengkapi Finish Time, Turnaround Time, NTAT, dan Mean NTAT!',
    totalTimeSlots: 16,
    processes: [
      {
        id: 'A',
        arrivalTime: 0,
        serviceTime: 4,
        finishTime: 4,
        turnaroundTime: 4,
        ntat: '1',
        ntatNumeric: 1,
        activeSlots: [0, 1, 2, 3],
      },
      {
        id: 'B',
        arrivalTime: 2,
        serviceTime: 5,
        finishTime: 9,
        turnaroundTime: 7,
        ntat: '1,4',
        ntatNumeric: 1.4,
        activeSlots: [4, 5, 6, 7, 8],
      },
      {
        id: 'C',
        arrivalTime: 4,
        serviceTime: 3,
        finishTime: 12,
        turnaroundTime: 8,
        ntat: '2,67',
        ntatNumeric: 2.67,
        ntatAltNumeric: 2.66,
        activeSlots: [9, 10, 11],
      },
      {
        id: 'D',
        arrivalTime: 5,
        serviceTime: 2,
        finishTime: 14,
        turnaroundTime: 9,
        ntat: '4,5',
        ntatNumeric: 4.5,
        activeSlots: [12, 13],
      },
    ],
    meanNtat: '2,39',
    meanNtatNumeric: 2.39,
    steps: [
      {
        title: 't = 0 s.d. 4: Eksekusi Proses A',
        explanation:
          'Proses A datang pertama pada t = 0 dengan Service Time = 4. Karena FCFS bersifat Non-Preemptive, A langsung dieksekusi penuh dari t = 0 sampai t = 4 (Finish Time A = 4).',
      },
      {
        title: 't = 4 s.d. 9: Eksekusi Proses B',
        explanation:
          'Proses B datang pada t = 2 (lebih dulu dari C=4 dan D=5). B mulai berjalan pada t = 4 selama 5 satuan waktu hingga selesai di t = 9 (Finish Time B = 9).',
      },
      {
        title: 't = 9 s.d. 12: Eksekusi Proses C',
        explanation:
          'Proses C datang pada t = 4. Setelah B selesai di t = 9, C berjalan selama 3 satuan waktu hingga t = 12 (Finish Time C = 12).',
      },
      {
        title: 't = 12 s.d. 14: Eksekusi Proses D & Hitung Metrik',
        explanation:
          'Proses D (AT=5, ST=2) berjalan dari t = 12 hingga t = 14 (Finish Time D = 14).\n• TAT = FT − AT: A=4, B=7, C=8, D=9\n• NTAT = TAT ÷ ST: A=1, B=1,4, C=2,67, D=4,5\n• Mean NTAT = (1 + 1,4 + 2,67 + 4,5) ÷ 4 = 2,39.',
      },
    ],
  },

  // ── SOAL 2: SPN ────────────────────────────────────────────
  {
    id: 'spn',
    tabLabel: 'Soal 2: SPN',
    badge: 'Non-Preemptive • SPN',
    title: 'Soal 2: Shortest Process Next (SPN)',
    subtitle: 'Memilih proses siap dengan waktu eksekusi terpendek (tanpa selaan)',
    instruction:
      'Jumlah proses 5 (A, B, C, D, dan E). Menggunakan algoritma SPN, warnai sel waktu eksekusi pada tabel timeline di bawah dan lengkapi tabel Finish Time, Turnaround Time, serta NTAT!',
    totalTimeSlots: 16,
    processes: [
      {
        id: 'A',
        arrivalTime: 0,
        serviceTime: 3,
        finishTime: 3,
        turnaroundTime: 3,
        ntat: '1',
        ntatNumeric: 1,
        activeSlots: [0, 1, 2],
      },
      {
        id: 'B',
        arrivalTime: 1,
        serviceTime: 2,
        finishTime: 5,
        turnaroundTime: 4,
        ntat: '2',
        ntatNumeric: 2,
        activeSlots: [3, 4],
      },
      {
        id: 'C',
        arrivalTime: 3,
        serviceTime: 4,
        finishTime: 9,
        turnaroundTime: 6,
        ntat: '1,5',
        ntatNumeric: 1.5,
        activeSlots: [5, 6, 7, 8],
      },
      {
        id: 'D',
        arrivalTime: 6,
        serviceTime: 3,
        finishTime: 13,
        turnaroundTime: 7,
        ntat: '2,34',
        ntatNumeric: 2.34,
        ntatAltNumeric: 2.33,
        activeSlots: [10, 11, 12],
      },
      {
        id: 'E',
        arrivalTime: 8,
        serviceTime: 1,
        finishTime: 10,
        turnaroundTime: 2,
        ntat: '2',
        ntatNumeric: 2,
        activeSlots: [9],
      },
    ],
    meanNtat: '1,77',
    meanNtatNumeric: 1.77,
    steps: [
      {
        title: 't = 0 s.d. 3: Eksekusi Proses A',
        explanation:
          'Pada t = 0 hanya ada A (ST=3). Karena SPN Non-Preemptive, A berjalan penuh [0..3] meski B datang di t = 1.',
      },
      {
        title: 't = 3 s.d. 5: Pilih B (ST=2) vs C (ST=4)',
        explanation:
          'Saat A selesai di t = 3, proses yang sudah tiba adalah B (ST=2) dan C (ST=4). Karena B lebih pendek (2 < 4), B dijalankan pada [3..5].',
      },
      {
        title: 't = 5 s.d. 9: Eksekusi Proses C',
        explanation:
          'Pada t = 5 baru C (ST=4) yang berada di antrian (D belum datang hingga t=6). Maka C dijalankan penuh pada [5..9].',
      },
      {
        title: 't = 9 s.d. 13: Pilih E (ST=1) lalu D (ST=3)',
        explanation:
          'Saat C selesai di t = 9, D (AT=6, ST=3) dan E (AT=8, ST=1) sudah tiba. E lebih pendek sehingga dijalankan dulu pada [9..10] (FT E = 10), baru kemudian D dijalankan pada [10..13] (FT D = 13).\n• Mean NTAT = (1 + 2 + 1,5 + 2,34 + 2) ÷ 5 = 1,77.',
      },
    ],
  },

  // ── SOAL 3: SRT ────────────────────────────────────────────
  {
    id: 'srt',
    tabLabel: 'Soal 3: SRT',
    badge: 'Preemptive • SRT',
    title: 'Soal 3: Shortest Remaining Time (SRT)',
    subtitle: 'Memilih proses dengan sisa waktu eksekusi paling sedikit (dapat menyela)',
    instruction:
      'Jumlah proses 5 (A, B, C, D, dan E). Menggunakan algoritma SRT, warnai sel waktu eksekusi pada tabel timeline di bawah dan lengkapi tabel Finish Time, Turnaround Time, serta NTAT!',
    totalTimeSlots: 16,
    processes: [
      {
        id: 'A',
        arrivalTime: 0,
        serviceTime: 5,
        finishTime: 5,
        turnaroundTime: 5,
        ntat: '1',
        ntatNumeric: 1,
        activeSlots: [0, 1, 2, 3, 4],
      },
      {
        id: 'B',
        arrivalTime: 3,
        serviceTime: 2,
        finishTime: 8,
        turnaroundTime: 5,
        ntat: '2,5',
        ntatNumeric: 2.5,
        activeSlots: [6, 7],
      },
      {
        id: 'C',
        arrivalTime: 4,
        serviceTime: 1,
        finishTime: 6,
        turnaroundTime: 2,
        ntat: '2',
        ntatNumeric: 2,
        activeSlots: [5],
      },
      {
        id: 'D',
        arrivalTime: 6,
        serviceTime: 4,
        finishTime: 14,
        turnaroundTime: 8,
        ntat: '2',
        ntatNumeric: 2,
        activeSlots: [10, 11, 12, 13],
      },
      {
        id: 'E',
        arrivalTime: 8,
        serviceTime: 2,
        finishTime: 10,
        turnaroundTime: 2,
        ntat: '1',
        ntatNumeric: 1,
        activeSlots: [8, 9],
      },
    ],
    meanNtat: '1,70',
    meanNtatNumeric: 1.7,
    steps: [
      {
        title: 't = 0 s.d. 5: Eksekusi Proses A hingga Selesai',
        explanation:
          'A mulai pada t = 0 (sisa=5).\n• Pada t = 3: sisa A = 2, sedangkan B datang (sisa=2). Karena nilainya sama (tidak lebih kecil), A tetap lanjut!\n• Pada t = 4: sisa A = 1, C datang (sisa=1). Sama lagi, sehingga A lanjut hingga selesai di t = 5.',
      },
      {
        title: 't = 5 s.d. 8: Pilih C (sisa=1) lalu B (sisa=2)',
        explanation:
          'Pada t = 5 tersedia B (sisa=2) dan C (sisa=1). C paling kecil sehingga berjalan [5..6] (FT C = 6).\nPada t = 6, D (ST=4) tiba. Sisa B=2 < D=4, sehingga B berjalan [6..8] (FT B = 8).',
      },
      {
        title: 't = 8 s.d. 14: Pilih E (sisa=2) lalu D (sisa=4)',
        explanation:
          'Pada t = 8, E tiba (ST=2) dibandingkan D (ST=4). E berjalan [8..10] (FT E = 10), lalu D berjalan penuh [10..14] (FT D = 14).\n• Mean NTAT = (1 + 2,5 + 2 + 2 + 1) ÷ 5 = 1,70.',
      },
    ],
  },

  // ── SOAL 4: HRRN ───────────────────────────────────────────
  {
    id: 'hrrn',
    tabLabel: 'Soal 4: HRRN',
    badge: 'Non-Preemptive • HRRN',
    title: 'Soal 4: Highest Response Ratio Next (HRRN)',
    subtitle: 'Memilih proses dengan Response Ratio (W + S) ÷ S paling besar',
    instruction:
      'Jumlah proses 5 (A, B, C, D, dan E). Menggunakan algoritma HRRN, warnai sel waktu eksekusi pada tabel timeline di bawah dan lengkapi tabel Finish Time, Turnaround Time, serta NTAT!',
    totalTimeSlots: 16,
    processes: [
      {
        id: 'A',
        arrivalTime: 0,
        serviceTime: 4,
        finishTime: 4,
        turnaroundTime: 4,
        ntat: '1',
        ntatNumeric: 1,
        activeSlots: [0, 1, 2, 3],
      },
      {
        id: 'B',
        arrivalTime: 2,
        serviceTime: 6,
        finishTime: 10,
        turnaroundTime: 8,
        ntat: '1,34',
        ntatNumeric: 1.34,
        ntatAltNumeric: 1.33,
        activeSlots: [4, 5, 6, 7, 8, 9],
      },
      {
        id: 'C',
        arrivalTime: 5,
        serviceTime: 2,
        finishTime: 12,
        turnaroundTime: 7,
        ntat: '3,5',
        ntatNumeric: 3.5,
        activeSlots: [10, 11],
      },
      {
        id: 'D',
        arrivalTime: 7,
        serviceTime: 3,
        finishTime: 16,
        turnaroundTime: 9,
        ntat: '3',
        ntatNumeric: 3,
        activeSlots: [13, 14, 15],
      },
      {
        id: 'E',
        arrivalTime: 8,
        serviceTime: 1,
        finishTime: 13,
        turnaroundTime: 5,
        ntat: '5',
        ntatNumeric: 5,
        activeSlots: [12],
      },
    ],
    meanNtat: '2,77',
    meanNtatNumeric: 2.77,
    steps: [
      {
        title: 't = 0 s.d. 10: A lalu B berjalan penuh (Non-Preemptive)',
        explanation:
          '• A tiba di t = 0 dan berjalan penuh [0..4] (FT A = 4).\n• Pada t = 4 hanya B yang sudah tiba (AT=2, ST=6), maka B langsung berjalan penuh [4..10] (FT B = 10).',
      },
      {
        title: 't = 10: Perhitungan Response Ratio C, D, dan E',
        explanation:
          'Rumus RR = (W + S) ÷ S (di mana W = t − AT):\n• C: W = 10 − 5 = 5, S = 2 → RR = (5+2)/2 = 3,5\n• D: W = 10 − 7 = 3, S = 3 → RR = (3+3)/3 = 2,0\n• E: W = 10 − 8 = 2, S = 1 → RR = (2+1)/1 = 3,0\nRR tertinggi dimiliki C (3,5), sehingga C berjalan pada [10..12] (FT C = 12).',
      },
      {
        title: 't = 12: Perhitungan Response Ratio D dan E',
        explanation:
          'Pada t = 12:\n• D: W = 12 − 7 = 5, S = 3 → RR = (5+3)/3 = 2,67\n• E: W = 12 − 8 = 4, S = 1 → RR = (4+1)/1 = 5,0\nRR E lebih besar (5,0 > 2,67), maka E berjalan pada [12..13] (FT E = 13), kemudian D berjalan pada [13..16] (FT D = 16).\n• Mean NTAT = (1 + 1,34 + 3,5 + 3 + 5) ÷ 5 = 2,77.',
      },
    ],
  },

  // ── SOAL 5: ROUND ROBIN q = 3 ──────────────────────────────
  {
    id: 'rr',
    tabLabel: 'Soal 5: Round Robin',
    badge: 'Preemptive • Round-Robin (q = 3)',
    title: 'Soal 5: Round Robin dengan Quantum = 3',
    subtitle: 'Setiap proses mendapat jatah maksimal 3 satuan waktu per giliran',
    instruction:
      'Jumlah proses 5 (A, B, C, D, dan E). Menggunakan algoritma Round Robin dengan quantum = 3, warnai sel waktu eksekusi pada tabel timeline di bawah dan lengkapi tabel Finish Time, Turnaround Time, serta NTAT!',
    totalTimeSlots: 16,
    processes: [
      {
        id: 'A',
        arrivalTime: 0,
        serviceTime: 4,
        finishTime: 7,
        turnaroundTime: 7,
        ntat: '1,75',
        ntatNumeric: 1.75,
        activeSlots: [0, 1, 2, 6],
      },
      {
        id: 'B',
        arrivalTime: 2,
        serviceTime: 6,
        finishTime: 12,
        turnaroundTime: 10,
        ntat: '1,67',
        ntatNumeric: 1.67,
        ntatAltNumeric: 1.66,
        activeSlots: [3, 4, 5, 9, 10, 11],
      },
      {
        id: 'C',
        arrivalTime: 5,
        serviceTime: 2,
        finishTime: 9,
        turnaroundTime: 4,
        ntat: '2',
        ntatNumeric: 2,
        activeSlots: [7, 8],
      },
      {
        id: 'D',
        arrivalTime: 7,
        serviceTime: 3,
        finishTime: 15,
        turnaroundTime: 8,
        ntat: '2,67',
        ntatNumeric: 2.67,
        ntatAltNumeric: 2.66,
        activeSlots: [12, 13, 14],
      },
      {
        id: 'E',
        arrivalTime: 8,
        serviceTime: 1,
        finishTime: 16,
        turnaroundTime: 8,
        ntat: '8',
        ntatNumeric: 8,
        activeSlots: [15],
      },
    ],
    meanNtat: '3,22',
    meanNtatNumeric: 3.22,
    steps: [
      {
        title: 't = 0 s.d. 3: Giliran A (q = 3)',
        explanation:
          'A berjalan 3 satuan waktu [0..3], sisa A = 1. Selama A berjalan, B datang di t = 2 sehingga antrian menjadi [B], lalu A masuk ke belakang: [B, A].',
      },
      {
        title: 't = 3 s.d. 6: Giliran B (q = 3)',
        explanation:
          'B berjalan [3..6], sisa B = 3. Saat t = 5, C tiba masuk antrian. Setelah t = 6, B masuk antrian belakang sehingga antrian: [A, C, B].',
      },
      {
        title: 't = 6 s.d. 9: Giliran A (selesai) lalu C (selesai)',
        explanation:
          '• A mendapat giliran [6..7] (sisa 1 habis, FT A = 7). Pada t = 7, D datang.\n• C berjalan penuh 2 satuan [7..9] (FT C = 9). Pada t = 8, E datang. Antrian kini: [B, D, E].',
      },
      {
        title: 't = 9 s.d. 16: Giliran B, D, dan E hingga Selesai',
        explanation:
          '• B menghabiskan sisa 3 satuan [9..12] (FT B = 12).\n• D berjalan 3 satuan [12..15] (FT D = 15).\n• E berjalan 1 satuan [15..16] (FT E = 16).\n• Mean NTAT = (1,75 + 1,67 + 2 + 2,67 + 8) ÷ 5 = 3,22.',
      },
    ],
  },

  // ── SOAL 6: FEEDBACK q = 1 ─────────────────────────────────
  {
    id: 'feedback_q1',
    tabLabel: 'Soal 6: Feedback (q=1)',
    badge: 'Preemptive • Feedback q = 1',
    title: 'Soal 6: Feedback Sederhana (q = 1)',
    subtitle: 'Multilevel Queue dengan tabel Request Queue (RQ) — eksekusi posisi teratas & terkanan',
    instruction:
      'Jumlah proses 4 (A, B, C, dan D). Menggunakan algoritma Feedback q = 1, warnai sel eksekusi pada timeline, lengkapi tabel Finish Time / TAT / NTAT, serta isi dan tandai posisi eksekusi pada tabel RQ di bawah!',
    algorithmNote:
      'Aturan Tabel RQ (Feedback q = 1): Setiap level antrian (RQ0..RQ3) memiliki quantum = 1. Proses baru masuk ke RQ0. Setelah dieksekusi 1 quantum dan belum selesai, proses turun ke level RQ di bawahnya (ditulis di sebelah kiri proses yang sudah ada). Pada tiap satuan waktu, eksekusi proses yang berada di baris RQ paling atas dan posisi paling kanan!',
    totalTimeSlots: 16,
    processes: [
      {
        id: 'A',
        arrivalTime: 0,
        serviceTime: 4,
        finishTime: 11,
        turnaroundTime: 11,
        ntat: '2,75',
        ntatNumeric: 2.75,
        activeSlots: [0, 2, 8, 10],
      },
      {
        id: 'B',
        arrivalTime: 1,
        serviceTime: 2,
        finishTime: 4,
        turnaroundTime: 3,
        ntat: '1,5',
        ntatNumeric: 1.5,
        activeSlots: [1, 3],
      },
      {
        id: 'C',
        arrivalTime: 4,
        serviceTime: 3,
        finishTime: 10,
        turnaroundTime: 6,
        ntat: '2',
        ntatNumeric: 2,
        activeSlots: [4, 6, 9],
      },
      {
        id: 'D',
        arrivalTime: 5,
        serviceTime: 2,
        finishTime: 8,
        turnaroundTime: 3,
        ntat: '1,5',
        ntatNumeric: 1.5,
        activeSlots: [5, 7],
      },
    ],
    meanNtat: '1,94',
    meanNtatNumeric: 1.94,
    hasRqTable: true,
    rqRows: [
      {
        label: 'RQ0',
        cells: [
          { queueText: 'A', highlighted: true },   // 0
          { queueText: 'B', highlighted: true },   // 1
          { queueText: '', highlighted: false },   // 2
          { queueText: '', highlighted: false },   // 3
          { queueText: 'C', highlighted: true },   // 4
          { queueText: 'D', highlighted: true },   // 5
          { queueText: '', highlighted: false },   // 6
          { queueText: '', highlighted: false },   // 7
          { queueText: '', highlighted: false },   // 8
          { queueText: '', highlighted: false },   // 9
          { queueText: '', highlighted: false },   // 10
          { queueText: '', highlighted: false },   // 11
          { queueText: '', highlighted: false },   // 12
          { queueText: '', highlighted: false },   // 13
          { queueText: '', highlighted: false },   // 14
          { queueText: '', highlighted: false },   // 15
        ],
      },
      {
        label: 'RQ1',
        cells: [
          { queueText: '', highlighted: false },  // 0
          { queueText: 'A', highlighted: false },  // 1
          { queueText: 'B A', highlighted: true }, // 2 (A paling kanan)
          { queueText: 'B', highlighted: true },   // 3
          { queueText: '', highlighted: false },   // 4
          { queueText: 'C', highlighted: false },  // 5
          { queueText: 'D C', highlighted: true }, // 6 (C paling kanan)
          { queueText: 'D', highlighted: true },   // 7
          { queueText: '', highlighted: false },   // 8
          { queueText: '', highlighted: false },   // 9
          { queueText: '', highlighted: false },   // 10
          { queueText: '', highlighted: false },   // 11
          { queueText: '', highlighted: false },   // 12
          { queueText: '', highlighted: false },   // 13
          { queueText: '', highlighted: false },   // 14
          { queueText: '', highlighted: false },   // 15
        ],
      },
      {
        label: 'RQ2',
        cells: [
          { queueText: '', highlighted: false },  // 0
          { queueText: '', highlighted: false },  // 1
          { queueText: '', highlighted: false },  // 2
          { queueText: 'A', highlighted: false },  // 3
          { queueText: 'A', highlighted: false },  // 4
          { queueText: 'A', highlighted: false },  // 5
          { queueText: 'A', highlighted: false },  // 6
          { queueText: 'C A', highlighted: false },// 7
          { queueText: 'C A', highlighted: true }, // 8 (A paling kanan)
          { queueText: 'C', highlighted: true },   // 9
          { queueText: '', highlighted: false },   // 10
          { queueText: '', highlighted: false },   // 11
          { queueText: '', highlighted: false },   // 12
          { queueText: '', highlighted: false },   // 13
          { queueText: '', highlighted: false },   // 14
          { queueText: '', highlighted: false },   // 15
        ],
      },
      {
        label: 'RQ3',
        cells: [
          { queueText: '', highlighted: false },  // 0
          { queueText: '', highlighted: false },  // 1
          { queueText: '', highlighted: false },  // 2
          { queueText: '', highlighted: false },  // 3
          { queueText: '', highlighted: false },  // 4
          { queueText: '', highlighted: false },  // 5
          { queueText: '', highlighted: false },  // 6
          { queueText: '', highlighted: false },  // 7
          { queueText: '', highlighted: false },  // 8
          { queueText: 'A', highlighted: false },  // 9
          { queueText: 'A', highlighted: true },   // 10
          { queueText: '', highlighted: false },   // 11
          { queueText: '', highlighted: false },   // 12
          { queueText: '', highlighted: false },   // 13
          { queueText: '', highlighted: false },   // 14
          { queueText: '', highlighted: false },   // 15
        ],
      },
    ],
    steps: [
      {
        title: 't = 0 s.d. 4: A dan B bergantian di RQ0 & RQ1',
        explanation:
          '• t=0: A di RQ0 dijalankan [0..1] → turun ke RQ1.\n• t=1: B datang di RQ0 (lebih atas dari A di RQ1) → B jalan [1..2] → B turun ke RQ1 di kiri A ("B A").\n• t=2: RQ0 kosong, ambil yang paling kanan di RQ1 ("B A") yaitu A → A jalan [2..3] → turun ke RQ2.\n• t=3: B di RQ1 dijalankan [3..4] hingga selesai (FT B = 4).',
      },
      {
        title: 't = 4 s.d. 8: Kedatangan C dan D di RQ0',
        explanation:
          '• t=4: C tiba di RQ0 (mengalahkan A di RQ2) → C jalan [4..5] → turun ke RQ1.\n• t=5: D tiba di RQ0 → D jalan [5..6] → turun ke RQ1 di kiri C ("D C").\n• t=6: RQ0 kosong, ambil yang paling kanan di RQ1 ("D C") yaitu C → C jalan [6..7] → turun ke RQ2 di kiri A ("C A").\n• t=7: D di RQ1 dijalankan [7..8] hingga selesai (FT D = 8).',
      },
      {
        title: 't = 8 s.d. 11: Penyelesaian A dan C di RQ2 & RQ3',
        explanation:
          '• t=8: Di RQ2 ada "C A", paling kanan adalah A → A jalan [8..9] → turun ke RQ3.\n• t=9: C di RQ2 (lebih atas dari RQ3) jalan [9..10] hingga selesai (FT C = 10).\n• t=10: A di RQ3 jalan [10..11] hingga selesai (FT A = 11).\n• Mean NTAT = (2,75 + 1,5 + 2 + 1,5) ÷ 4 = 1,94.',
      },
    ],
  },

  // ── SOAL 7: FEEDBACK q = 2^i ───────────────────────────────
  {
    id: 'feedback_q2i',
    tabLabel: 'Soal 7: Feedback (q=2^i)',
    badge: 'Preemptive • Feedback q = 2^i',
    title: 'Soal 7: Feedback Dinamis (q = 2^i)',
    subtitle: 'Quantum membesar tiap turun level: RQ0 = 1, RQ1 = 2, RQ2 = 4, RQ3 = 8',
    instruction:
      'Jumlah proses 5 (A, B, C, D, dan E). Menggunakan algoritma Feedback q = 2^i, warnai sel eksekusi pada timeline, lengkapi tabel Finish Time / TAT / NTAT, serta isi dan tandai posisi eksekusi pada tabel RQ di bawah!',
    algorithmNote:
      'Aturan Feedback q = 2^i: RQ0 memiliki q = 1, RQ1 memiliki q = 2, RQ2 memiliki q = 4, RQ3 memiliki q = 8. Saat suatu proses mulai dieksekusi dari RQ_i, ia menghabiskan jatah quantum level tersebut (atau hingga service time-nya habis) sebelum pemeriksaan antrian berikutnya. Untuk memilih antrian baru, pilih posisi yang paling atas dan paling kanan di tabel RQ.',
    totalTimeSlots: 16,
    processes: [
      {
        id: 'A',
        arrivalTime: 0,
        serviceTime: 4,
        finishTime: 13,
        turnaroundTime: 13,
        ntat: '3,25',
        ntatNumeric: 3.25,
        activeSlots: [0, 2, 3, 12],
      },
      {
        id: 'B',
        arrivalTime: 1,
        serviceTime: 2,
        finishTime: 7,
        turnaroundTime: 6,
        ntat: '3',
        ntatNumeric: 3,
        activeSlots: [1, 6],
      },
      {
        id: 'C',
        arrivalTime: 4,
        serviceTime: 3,
        finishTime: 9,
        turnaroundTime: 5,
        ntat: '1,67',
        ntatNumeric: 1.67,
        ntatAltNumeric: 1.66,
        activeSlots: [4, 7, 8],
      },
      {
        id: 'D',
        arrivalTime: 5,
        serviceTime: 2,
        finishTime: 11,
        turnaroundTime: 6,
        ntat: '3',
        ntatNumeric: 3,
        activeSlots: [5, 10],
      },
      {
        id: 'E',
        arrivalTime: 8,
        serviceTime: 2,
        finishTime: 12,
        turnaroundTime: 4,
        ntat: '2',
        ntatNumeric: 2,
        activeSlots: [9, 11],
      },
    ],
    meanNtat: '2,58',
    meanNtatNumeric: 2.58,
    hasRqTable: true,
    rqNote: 'RQ0 = 1   •   RQ1 = 2   •   RQ2 = 4',
    rqRows: [
      {
        label: 'RQ0',
        cells: [
          { queueText: 'A', highlighted: true },    // 0
          { queueText: 'B', highlighted: true },    // 1
          { queueText: '', highlighted: false },    // 2
          { queueText: '', highlighted: false },    // 3
          { queueText: 'C', highlighted: true },    // 4
          { queueText: 'D', highlighted: true },    // 5
          { queueText: '', highlighted: false },    // 6
          { queueText: '', highlighted: false },    // 7
          { queueText: 'E', highlighted: false },   // 8 (E baru datang saat C di RQ1 menjalankan quantum q=2)
          { queueText: 'E', highlighted: true },    // 9
          { queueText: '', highlighted: false },    // 10
          { queueText: '', highlighted: false },    // 11
          { queueText: '', highlighted: false },    // 12
          { queueText: '', highlighted: false },    // 13
          { queueText: '', highlighted: false },    // 14
          { queueText: '', highlighted: false },    // 15
        ],
      },
      {
        label: 'RQ1',
        cells: [
          { queueText: '', highlighted: false },   // 0
          { queueText: 'A', highlighted: false },   // 1
          { queueText: 'B A', highlighted: true },  // 2 (A jalan q=2: slot 2)
          { queueText: 'B A', highlighted: true },  // 3 (A jalan q=2: slot 3)
          { queueText: 'B', highlighted: false },   // 4
          { queueText: 'C B', highlighted: false }, // 5
          { queueText: 'DCB', highlighted: true },  // 6 (B paling kanan, selesai)
          { queueText: 'D C', highlighted: true },  // 7 (C jalan q=2: slot 7)
          { queueText: 'D C', highlighted: true },  // 8 (C selesai di slot 8)
          { queueText: 'D', highlighted: false },   // 9
          { queueText: 'E D', highlighted: true },  // 10 (D paling kanan, selesai)
          { queueText: 'E', highlighted: true },    // 11 (E selesai)
          { queueText: '', highlighted: false },    // 12
          { queueText: '', highlighted: false },    // 13
          { queueText: '', highlighted: false },    // 14
          { queueText: '', highlighted: false },    // 15
        ],
      },
      {
        label: 'RQ2',
        cells: [
          { queueText: '', highlighted: false },   // 0
          { queueText: '', highlighted: false },   // 1
          { queueText: '', highlighted: false },   // 2
          { queueText: '', highlighted: false },   // 3
          { queueText: 'A', highlighted: false },   // 4
          { queueText: 'A', highlighted: false },   // 5
          { queueText: 'A', highlighted: false },   // 6
          { queueText: 'A', highlighted: false },   // 7
          { queueText: 'A', highlighted: false },   // 8
          { queueText: 'A', highlighted: false },   // 9
          { queueText: 'A', highlighted: false },   // 10
          { queueText: 'A', highlighted: false },   // 11
          { queueText: 'A', highlighted: true },    // 12 (A selesai)
          { queueText: '', highlighted: false },    // 13
          { queueText: '', highlighted: false },    // 14
          { queueText: '', highlighted: false },    // 15
        ],
      },
      {
        label: 'RQ3',
        cells: [
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
          { queueText: '', highlighted: false },
        ],
      },
    ],
    steps: [
      {
        title: 't = 0 s.d. 4: A (q=1 di RQ0, lalu q=2 di RQ1) dan B (q=1 di RQ0)',
        explanation:
          '• t=0: A di RQ0 berjalan 1 satuan [0..1] (sisa 3) → turun ke RQ1.\n• t=1: B datang di RQ0 berjalan 1 satuan [1..2] (sisa 1) → turun ke RQ1 di kiri A ("B A").\n• t=2..4: A paling kanan di RQ1 mendapat quantum RQ1 (q=2), sehingga berjalan 2 satuan [2..4] (sisa 1) → turun ke RQ2.',
      },
      {
        title: 't = 4 s.d. 7: C & D di RQ0, lalu B di RQ1',
        explanation:
          '• t=4: C datang di RQ0 berjalan 1 satuan [4..5] (sisa 2) → turun ke RQ1 ("C B").\n• t=5: D datang di RQ0 berjalan 1 satuan [5..6] (sisa 1) → turun ke RQ1 ("DCB").\n• t=6: B (paling kanan di RQ1) berjalan 1 satuan [6..7] hingga selesai (FT B = 7).',
      },
      {
        title: 't = 7 s.d. 9: C menjalankan jatah q=2 di RQ1',
        explanation:
          'Pada t=7, C (paling kanan di RQ1 "D C") mendapat jatah q = 2 dan menyelesaikan sisa 2 satuannya penuh pada [7..9] (FT C = 9). Meskipun E tiba di t=8 pada RQ0, E menunggu di RQ0 hingga jatah eksekusi C di t=9 selesai.',
      },
      {
        title: 't = 9 s.d. 13: E, D, dan sisa A hingga Selesai',
        explanation:
          '• t=9: E di RQ0 berjalan 1 satuan [9..10] (sisa 1) → turun ke RQ1 ("E D").\n• t=10: D paling kanan di RQ1 berjalan 1 satuan [10..11] hingga selesai (FT D = 11).\n• t=11: E di RQ1 berjalan 1 satuan [11..12] hingga selesai (FT E = 12).\n• t=12: A di RQ2 menyelesaikan sisa 1 satuannya [12..13] (FT A = 13).\n• Mean NTAT = (3,25 + 3 + 1,67 + 3 + 2) ÷ 5 = 2,58.',
      },
    ],
  },
];
