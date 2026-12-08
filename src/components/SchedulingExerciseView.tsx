import React, { useState, useEffect } from 'react';
import { schedulingExercises } from '../data/schedulingExercisesData';
import type { RqCellAnswer } from '../data/schedulingExercisesData';

interface ExerciseAttemptState {
  // [processIndex][slotIndex (0..15)] -> boolean (colored or not)
  timeline: boolean[][];
  // [processIndex] -> string
  finishTimes: string[];
  tats: string[];
  ntats: string[];
  meanNtat: string;
  // [rqRowIndex (0..3)][slotIndex (0..15)] -> { queueText, highlighted }
  rqGrid: RqCellAnswer[][];
  checked: boolean;
  showSolution: boolean;
}

const createInitialAttempt = (numProcesses: number, hasRq?: boolean): ExerciseAttemptState => ({
  timeline: Array.from({ length: numProcesses }, () => Array(16).fill(false)),
  finishTimes: Array(numProcesses).fill(''),
  tats: Array(numProcesses).fill(''),
  ntats: Array(numProcesses).fill(''),
  meanNtat: '',
  rqGrid: hasRq
    ? Array.from({ length: 4 }, () =>
        Array.from({ length: 16 }, () => ({ queueText: '', highlighted: false }))
      )
    : [],
  checked: false,
  showSolution: false,
});

// Parse Indonesian/English decimal strings ('1,4' or '1.4')
const parseDecimal = (val: string): number | null => {
  const cleaned = val.trim().replace(',', '.').replace(/\s+/g, '');
  if (!cleaned) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
};

const isIntCorrect = (userVal: string, expected: number): boolean => {
  const cleaned = userVal.trim();
  if (!cleaned) return false;
  const num = Number(cleaned);
  return Number.isInteger(num) && num === expected;
};

const isDecimalCorrect = (
  userVal: string,
  expected: number,
  altExpected?: number
): boolean => {
  const num = parseDecimal(userVal);
  if (num === null) return false;
  if (Math.abs(num - expected) <= 0.021) return true;
  if (altExpected !== undefined && Math.abs(num - altExpected) <= 0.021) return true;
  return false;
};

const normalizeQueueText = (s: string): string =>
  s.trim().replace(/\s+/g, '').toUpperCase();

export const SchedulingExerciseView: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [attempts, setAttempts] = useState<Record<string, ExerciseAttemptState>>(() => {
    const initial: Record<string, ExerciseAttemptState> = {};
    schedulingExercises.forEach((ex) => {
      initial[ex.id] = createInitialAttempt(ex.processes.length, ex.hasRqTable);
    });
    return initial;
  });

  // Drag-painting state for timeline cells
  const [dragPaintMode, setDragPaintMode] = useState<boolean | null>(null);

  useEffect(() => {
    const handlePointerUp = () => setDragPaintMode(null);
    window.addEventListener('pointerup', handlePointerUp);
    return () => window.removeEventListener('pointerup', handlePointerUp);
  }, []);

  const activeEx = schedulingExercises[selectedIdx];
  const activeAttempt = attempts[activeEx.id];

  const updateActiveAttempt = (updater: (prev: ExerciseAttemptState) => ExerciseAttemptState) => {
    setAttempts((prev) => ({
      ...prev,
      [activeEx.id]: updater(prev[activeEx.id]),
    }));
  };

  // Timeline drag/click handlers
  const handleTimelinePointerDown = (procIdx: number, slotIdx: number) => {
    const current = activeAttempt.timeline[procIdx][slotIdx];
    const nextVal = !current;
    setDragPaintMode(nextVal);
    updateActiveAttempt((prev) => {
      const newTimeline = prev.timeline.map((row, r) =>
        r === procIdx ? row.map((v, c) => (c === slotIdx ? nextVal : v)) : row
      );
      return { ...prev, timeline: newTimeline };
    });
  };

  const handleTimelinePointerEnter = (procIdx: number, slotIdx: number) => {
    if (dragPaintMode === null) return;
    updateActiveAttempt((prev) => {
      if (prev.timeline[procIdx][slotIdx] === dragPaintMode) return prev;
      const newTimeline = prev.timeline.map((row, r) =>
        r === procIdx ? row.map((v, c) => (c === slotIdx ? dragPaintMode : v)) : row
      );
      return { ...prev, timeline: newTimeline };
    });
  };

  // Metrics handlers
  const handleMetricChange = (
    field: 'finishTimes' | 'tats' | 'ntats',
    procIdx: number,
    value: string
  ) => {
    updateActiveAttempt((prev) => {
      const updated = prev[field].map((v, idx) => (idx === procIdx ? value : v));
      return { ...prev, [field]: updated };
    });
  };

  // RQ table handlers
  const handleRqTextChange = (rowIdx: number, slotIdx: number, text: string) => {
    updateActiveAttempt((prev) => {
      const newRq = prev.rqGrid.map((row, r) =>
        r === rowIdx
          ? row.map((cell, c) => (c === slotIdx ? { ...cell, queueText: text } : cell))
          : row
      );
      return { ...prev, rqGrid: newRq };
    });
  };

  const handleRqHighlightToggle = (rowIdx: number, slotIdx: number) => {
    updateActiveAttempt((prev) => {
      const newRq = prev.rqGrid.map((row, r) =>
        r === rowIdx
          ? row.map((cell, c) =>
              c === slotIdx ? { ...cell, highlighted: !cell.highlighted } : cell
            )
          : row
      );
      return { ...prev, rqGrid: newRq };
    });
  };

  // Row & Overall validation helpers
  const isTimelineRowCorrect = (procIdx: number): boolean => {
    const expectedSlots = new Set(activeEx.processes[procIdx].activeSlots);
    for (let s = 0; s < activeEx.totalTimeSlots; s++) {
      const isColored = activeAttempt.timeline[procIdx][s];
      if (isColored !== expectedSlots.has(s)) return false;
    }
    return true;
  };

  const isAllTimelineCorrect = (): boolean =>
    activeEx.processes.every((_, idx) => isTimelineRowCorrect(idx));

  const isAllMetricsCorrect = (): boolean => {
    for (let i = 0; i < activeEx.processes.length; i++) {
      const p = activeEx.processes[i];
      if (!isIntCorrect(activeAttempt.finishTimes[i], p.finishTime)) return false;
      if (!isIntCorrect(activeAttempt.tats[i], p.turnaroundTime)) return false;
      if (!isDecimalCorrect(activeAttempt.ntats[i], p.ntatNumeric, p.ntatAltNumeric)) return false;
    }
    if (!isDecimalCorrect(activeAttempt.meanNtat, activeEx.meanNtatNumeric)) return false;
    return true;
  };

  const isRqCellCorrect = (rowIdx: number, slotIdx: number): boolean => {
    if (!activeEx.hasRqTable || !activeEx.rqRows) return true;
    const expected = activeEx.rqRows[rowIdx].cells[slotIdx];
    const actual = activeAttempt.rqGrid[rowIdx]?.[slotIdx] || {
      queueText: '',
      highlighted: false,
    };
    const textMatches =
      normalizeQueueText(actual.queueText) === normalizeQueueText(expected.queueText);
    const hlMatches = actual.highlighted === expected.highlighted;
    return textMatches && hlMatches;
  };

  const isAllRqCorrect = (): boolean => {
    if (!activeEx.hasRqTable || !activeEx.rqRows) return true;
    for (let r = 0; r < activeEx.rqRows.length; r++) {
      for (let c = 0; c < activeEx.totalTimeSlots; c++) {
        if (!isRqCellCorrect(r, c)) return false;
      }
    }
    return true;
  };

  const isEverythingCorrect = (): boolean =>
    isAllTimelineCorrect() && isAllMetricsCorrect() && isAllRqCorrect();

  return (
    <div className="min-w-[960px] max-w-[1260px] mx-auto py-24 px-8 select-none">
      {/* Title & Subtitle */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight flex items-center justify-center gap-2">
          <span>⏱️</span> Modul Latihan Soal CPU Scheduling
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Warnai sel waktu eksekusi proses pada timeline Gantt, lengkapi tabel metrik (FT, TAT, NTAT), dan simulasikan tabel Ready Queue (RQ) untuk algoritma Feedback.
        </p>
      </div>

      {/* Exercise Tab Switcher */}
      <div className="flex gap-2 mb-8 justify-center flex-wrap">
        {schedulingExercises.map((ex, idx) => (
          <button
            key={ex.id}
            onClick={() => setSelectedIdx(idx)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              selectedIdx === idx
                ? 'bg-gray-900 text-white shadow-md scale-105'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {ex.tabLabel}
          </button>
        ))}
      </div>

      {/* Main Exercise Card */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200/90 shadow-xl space-y-6">
        {/* Header */}
        <div className="border-b border-gray-100 pb-4">
          <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-extrabold text-xs uppercase tracking-wider">
            {activeEx.badge}
          </span>
          <h3 className="text-xl font-black text-gray-900 mt-2">{activeEx.title}</h3>
          <p className="text-sm font-bold text-purple-700">{activeEx.subtitle}</p>
          <div className="mt-3 p-4 bg-purple-50/60 rounded-2xl border border-purple-200 text-xs text-purple-950 font-medium leading-relaxed">
            <b>Soal:</b> {activeEx.instruction}
          </div>
          {activeEx.algorithmNote && (
            <div className="mt-2.5 p-3.5 bg-amber-50/70 rounded-2xl border border-amber-200 text-[11px] text-amber-950 leading-relaxed">
              <b>💡 Cara Kerja:</b> {activeEx.algorithmNote}
            </div>
          )}
        </div>

        {/* Given Process Table */}
        <div>
          <div className="text-xs font-bold text-gray-700 mb-2">
            Keterangan Proses yang Diberikan:
          </div>
          <div className="overflow-x-auto">
            <table className="border-collapse border border-gray-300 text-xs w-full max-w-xl text-center font-mono">
              <thead>
                <tr className="bg-slate-100 font-bold text-gray-800">
                  <th className="py-2 px-4 border border-gray-300">Proses</th>
                  <th className="py-2 px-4 border border-gray-300">Waktu Kedatangan (AT)</th>
                  <th className="py-2 px-4 border border-gray-300">Waktu Dieksekusi / Dilayani (ST)</th>
                </tr>
              </thead>
              <tbody>
                {activeEx.processes.map((proc) => (
                  <tr key={proc.id} className="hover:bg-slate-50">
                    <td className="py-1.5 px-4 border border-gray-300 font-black text-gray-900">
                      {proc.id}
                    </td>
                    <td className="py-1.5 px-4 border border-gray-300 text-gray-700 font-bold">
                      {proc.arrivalTime}
                    </td>
                    <td className="py-1.5 px-4 border border-gray-300 text-gray-700 font-bold">
                      {proc.serviceTime}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── 1. INTERACTIVE CELL-COLORING EXECUTION TABLE ── */}
        <div>
          <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
            <div className="text-xs font-bold text-gray-700 flex items-center gap-2">
              <span>1. Tabel Eksekusi Proses (Klik atau seret sel untuk mewarnai):</span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-gray-500 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-4 h-4 rounded bg-orange-400 border border-orange-500"></span>
                Sedang Dieksekusi
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-4 h-4 rounded bg-white border border-gray-300"></span>
                Kosong / Menunggu
              </span>
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="inline-block min-w-full">
              <table className="border-collapse border border-gray-400 text-xs font-mono w-full">
                <tbody>
                  {activeEx.processes.map((proc, pIdx) => {
                    const rowCorrect = activeAttempt.checked && isTimelineRowCorrect(pIdx);
                    const rowWrong = activeAttempt.checked && !isTimelineRowCorrect(pIdx);
                    const expectedSet = new Set(proc.activeSlots);

                    return (
                      <tr key={proc.id}>
                        <td
                          className={`py-2 px-3 border border-gray-400 font-black text-center w-20 whitespace-nowrap ${
                            rowCorrect
                              ? 'bg-emerald-50 text-emerald-800'
                              : rowWrong
                              ? 'bg-rose-50 text-rose-800'
                              : 'bg-slate-100 text-gray-900'
                          }`}
                        >
                          <div className="flex items-center justify-center gap-1">
                            <span>{proc.id}</span>
                            {rowCorrect && <span className="text-emerald-600 text-[10px]">✓</span>}
                            {rowWrong && <span className="text-rose-600 text-[10px]">✗</span>}
                          </div>
                        </td>
                        {Array.from({ length: activeEx.totalTimeSlots }).map((_, slotIdx) => {
                          const isColored = activeAttempt.timeline[pIdx][slotIdx];
                          const isWronglyColored =
                            activeAttempt.checked && isColored && !expectedSet.has(slotIdx);
                          const isRightlyColored =
                            activeAttempt.checked && isColored && expectedSet.has(slotIdx);

                          return (
                            <td
                              key={slotIdx}
                              onPointerDown={() => handleTimelinePointerDown(pIdx, slotIdx)}
                              onPointerEnter={() => handleTimelinePointerEnter(pIdx, slotIdx)}
                              title={`Proses ${proc.id}: waktu [${slotIdx} - ${slotIdx + 1}]`}
                              className={`border border-gray-400 h-9 min-w-[38px] cursor-pointer transition-colors relative ${
                                isWronglyColored
                                  ? 'bg-rose-400 hover:bg-rose-500'
                                  : isRightlyColored
                                  ? 'bg-emerald-400 hover:bg-emerald-500'
                                  : isColored
                                  ? 'bg-orange-400 hover:bg-orange-500'
                                  : 'bg-white hover:bg-orange-50'
                              }`}
                            >
                              {isWronglyColored && (
                                <span className="absolute inset-0 flex items-center justify-center text-white font-black text-xs pointer-events-none">
                                  ✗
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}

                  {/* Time Axis Tick Numbers (0..16 aligned on vertical column boundaries) */}
                  <tr>
                    <td className="py-1.5 px-3 border border-gray-400 bg-slate-50 text-[10px] font-bold text-gray-500 text-center">
                      Waktu (t)
                    </td>
                    {Array.from({ length: activeEx.totalTimeSlots }).map((_, slotIdx) => (
                      <td
                        key={slotIdx}
                        className="border border-gray-300 bg-slate-50 h-7 relative text-[11px] font-bold text-gray-700"
                      >
                        {/* Left tick number (0..15) */}
                        <span className="absolute left-0 -translate-x-1/2 top-1 bg-slate-50 px-0.5 leading-none z-10">
                          {slotIdx}
                        </span>
                        {/* Last tick number (16) on right border of final column */}
                        {slotIdx === activeEx.totalTimeSlots - 1 && (
                          <span className="absolute right-0 translate-x-1/2 top-1 bg-slate-50 px-0.5 leading-none z-10">
                            {activeEx.totalTimeSlots}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── 2. METRICS TABLE (Finish Time, Turnaround Time, NTAT, Mean NTAT) ── */}
        <div>
          <div className="text-xs font-bold text-gray-700 mb-2">
            2. Tabel Perhitungan Finish Time, Turnaround Time, dan NTAT:
          </div>
          <div className="overflow-x-auto">
            <table className="border-collapse border border-gray-300 text-xs w-full text-center font-mono">
              <thead>
                <tr className="bg-slate-100 font-bold text-gray-800">
                  <th className="py-2 px-3 border border-gray-300 text-left w-44">
                    Keterangan / Proses
                  </th>
                  {activeEx.processes.map((proc) => (
                    <th key={proc.id} className="py-2 px-3 border border-gray-300 font-black">
                      {proc.id}
                    </th>
                  ))}
                  <th className="py-2 px-3 border border-gray-300 bg-purple-50/70 text-purple-900 font-black">
                    Mean untuk NTAT
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Service Time (Given) */}
                <tr>
                  <td className="py-2 px-3 border border-gray-300 text-left font-bold text-gray-700 bg-gray-50">
                    Service Time
                  </td>
                  {activeEx.processes.map((proc) => (
                    <td
                      key={proc.id}
                      className="py-2 px-3 border border-gray-300 font-bold text-gray-700 bg-gray-50/60"
                    >
                      {proc.serviceTime}
                    </td>
                  ))}
                  <td className="border border-gray-300 bg-gray-100/60" />
                </tr>

                {/* Arrival Time (Given) */}
                <tr>
                  <td className="py-2 px-3 border border-gray-300 text-left font-bold text-gray-700 bg-gray-50">
                    Arrival Time
                  </td>
                  {activeEx.processes.map((proc) => (
                    <td
                      key={proc.id}
                      className="py-2 px-3 border border-gray-300 font-bold text-gray-700 bg-gray-50/60"
                    >
                      {proc.arrivalTime}
                    </td>
                  ))}
                  <td className="border border-gray-300 bg-gray-100/60" />
                </tr>

                {/* Finish Time (Editable) */}
                <tr>
                  <td className="py-2 px-3 border border-gray-300 text-left font-bold text-gray-800">
                    Finish Time
                  </td>
                  {activeEx.processes.map((proc, idx) => {
                    const val = activeAttempt.finishTimes[idx];
                    const correct = activeAttempt.checked && isIntCorrect(val, proc.finishTime);
                    const wrong = activeAttempt.checked && !isIntCorrect(val, proc.finishTime);
                    return (
                      <td key={proc.id} className="p-1.5 border border-gray-300">
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => handleMetricChange('finishTimes', idx, e.target.value)}
                          placeholder="0"
                          className={`w-16 h-8 text-center font-mono font-bold text-xs rounded-lg border focus:outline-none focus:ring-2 ${
                            correct
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-300'
                              : wrong
                              ? 'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-300'
                              : 'bg-white border-gray-300 text-gray-900 focus:ring-purple-500'
                          }`}
                        />
                      </td>
                    );
                  })}
                  <td className="border border-gray-300 bg-gray-100/60" />
                </tr>

                {/* Turnaround Time (Editable) */}
                <tr>
                  <td className="py-2 px-3 border border-gray-300 text-left font-bold text-gray-800">
                    Turnaround Time
                  </td>
                  {activeEx.processes.map((proc, idx) => {
                    const val = activeAttempt.tats[idx];
                    const correct =
                      activeAttempt.checked && isIntCorrect(val, proc.turnaroundTime);
                    const wrong =
                      activeAttempt.checked && !isIntCorrect(val, proc.turnaroundTime);
                    return (
                      <td key={proc.id} className="p-1.5 border border-gray-300">
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => handleMetricChange('tats', idx, e.target.value)}
                          placeholder="0"
                          className={`w-16 h-8 text-center font-mono font-bold text-xs rounded-lg border focus:outline-none focus:ring-2 ${
                            correct
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-300'
                              : wrong
                              ? 'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-300'
                              : 'bg-white border-gray-300 text-gray-900 focus:ring-purple-500'
                          }`}
                        />
                      </td>
                    );
                  })}
                  <td className="border border-gray-300 bg-gray-100/60" />
                </tr>

                {/* NTAT + Mean NTAT (Editable) */}
                <tr>
                  <td className="py-2 px-3 border border-gray-300 text-left font-bold text-gray-800">
                    NTAT
                  </td>
                  {activeEx.processes.map((proc, idx) => {
                    const val = activeAttempt.ntats[idx];
                    const correct =
                      activeAttempt.checked &&
                      isDecimalCorrect(val, proc.ntatNumeric, proc.ntatAltNumeric);
                    const wrong =
                      activeAttempt.checked &&
                      !isDecimalCorrect(val, proc.ntatNumeric, proc.ntatAltNumeric);
                    return (
                      <td key={proc.id} className="p-1.5 border border-gray-300">
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => handleMetricChange('ntats', idx, e.target.value)}
                          placeholder="0,00"
                          className={`w-16 h-8 text-center font-mono font-bold text-xs rounded-lg border focus:outline-none focus:ring-2 ${
                            correct
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-300'
                              : wrong
                              ? 'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-300'
                              : 'bg-white border-gray-300 text-gray-900 focus:ring-purple-500'
                          }`}
                        />
                      </td>
                    );
                  })}
                  <td className="p-1.5 border border-gray-300 bg-purple-50/40">
                    <input
                      type="text"
                      value={activeAttempt.meanNtat}
                      onChange={(e) =>
                        updateActiveAttempt((prev) => ({ ...prev, meanNtat: e.target.value }))
                      }
                      placeholder="0,00"
                      className={`w-20 h-8 text-center font-mono font-black text-xs rounded-lg border focus:outline-none focus:ring-2 ${
                        activeAttempt.checked &&
                        isDecimalCorrect(activeAttempt.meanNtat, activeEx.meanNtatNumeric)
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-300'
                          : activeAttempt.checked &&
                            !isDecimalCorrect(activeAttempt.meanNtat, activeEx.meanNtatNumeric)
                          ? 'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-300'
                          : 'bg-white border-purple-300 text-gray-900 focus:ring-purple-500'
                      }`}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-2 text-[10.5px] text-gray-500 flex flex-wrap gap-x-5 gap-y-1">
            <span>• <b>Turnaround Time (TAT)</b> = Finish Time − Arrival Time</span>
            <span>• <b>NTAT</b> = Turnaround Time ÷ Service Time</span>
            <span>• <b>Mean NTAT</b> = Rata-rata NTAT seluruh proses (boleh pakai koma maupun titik)</span>
          </div>
        </div>

        {/* ── 3. READY QUEUE (RQ) TABLE FOR FEEDBACK ALGORITHMS ── */}
        {activeEx.hasRqTable && activeEx.rqRows && (
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
              <div className="text-xs font-bold text-gray-700">
                3. Tabel Request Queue (RQ) — Khusus Feedback:
              </div>
              <div className="flex items-center gap-3 text-[11px] text-gray-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-4 h-4 rounded bg-orange-300 border border-orange-500"></span>
                  Klik ikon 🖍️ di pojok sel untuk menandai antrian yang dieksekusi
                </span>
              </div>
            </div>

            <div className="mb-2.5 p-3 bg-purple-50/60 border border-purple-200 rounded-xl text-[11px] text-purple-950 space-y-0.5">
              <div>
                • Ketik daftar proses dalam antrian tiap level RQ pada satuan waktu tersebut (contoh penulisan bila ada dua proses: <b>B A</b>, dengan proses paling lama di sebelah kanan). Jika kosong pada level RQ tertentu, biarkan kosong.
              </div>
              <div>
                • Klik ikon <b>🖍️</b> pada pojok kanan atas sel untuk mewarnai oranye sel RQ yang berada di <b>posisi paling atas & paling kanan</b> (yang terpilih dieksekusi).
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <table className="border-collapse border border-gray-400 text-xs font-mono w-full">
                <tbody>
                  {activeEx.rqRows.map((rqRow, rIdx) => (
                    <tr key={rqRow.label}>
                      <td className="py-2 px-3 border border-gray-400 font-black text-center bg-slate-100 text-gray-900 w-20 whitespace-nowrap">
                        {rqRow.label}
                      </td>
                      {Array.from({ length: activeEx.totalTimeSlots }).map((_, slotIdx) => {
                        const cellState = activeAttempt.rqGrid[rIdx]?.[slotIdx] || {
                          queueText: '',
                          highlighted: false,
                        };
                        const expectedCell = rqRow.cells[slotIdx];
                        const cellOk = activeAttempt.checked && isRqCellCorrect(rIdx, slotIdx);
                        const cellErr = activeAttempt.checked && !isRqCellCorrect(rIdx, slotIdx);

                        // Avoid spoiling untouched empty cells in RQ: only highlight errors if user touched or cell was wrong when expected non-empty?
                        // Actually for RQ grid, let's color wrongly edited/highlighted cells rose and correct filled cells emerald!
                        const hasUserInput =
                          cellState.queueText.trim() !== '' || cellState.highlighted;
                        const showEmerald =
                          cellOk && (hasUserInput || expectedCell.queueText !== '');
                        const showRose = cellErr;

                        return (
                          <td
                            key={slotIdx}
                            className={`border border-gray-400 p-1 min-w-[44px] h-11 relative transition-colors ${
                              showRose
                                ? 'bg-rose-100'
                                : cellState.highlighted
                                ? showEmerald
                                  ? 'bg-emerald-200'
                                  : 'bg-orange-300'
                                : showEmerald
                                ? 'bg-emerald-50'
                                : 'bg-white'
                            }`}
                          >
                            <div className="flex flex-col items-center justify-center h-full gap-0.5">
                              <input
                                type="text"
                                value={cellState.queueText}
                                onChange={(e) =>
                                  handleRqTextChange(rIdx, slotIdx, e.target.value)
                                }
                                title={`${rqRow.label} pada t=[${slotIdx}-${slotIdx + 1}]`}
                                className={`w-full text-center font-mono font-bold text-[11px] bg-transparent border-b focus:outline-none ${
                                  showRose
                                    ? 'border-rose-400 text-rose-950'
                                    : 'border-gray-300/70 focus:border-purple-600 text-gray-900'
                                }`}
                              />
                              <button
                                type="button"
                                onClick={() => handleRqHighlightToggle(rIdx, slotIdx)}
                                title="Tandai / Warnai sel RQ yang dieksekusi"
                                className={`text-[9px] leading-none px-1 py-0.5 rounded cursor-pointer transition-all ${
                                  cellState.highlighted
                                    ? 'bg-orange-600 text-white font-bold shadow-xs'
                                    : 'bg-gray-100 text-gray-400 hover:bg-orange-100 hover:text-orange-700'
                                }`}
                              >
                                🖍️
                              </button>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* Time Axis */}
                  <tr>
                    <td className="py-1.5 px-3 border border-gray-400 bg-slate-50 text-[10px] font-bold text-gray-500 text-center">
                      Waktu (t)
                    </td>
                    {Array.from({ length: activeEx.totalTimeSlots }).map((_, slotIdx) => (
                      <td
                        key={slotIdx}
                        className="border border-gray-300 bg-slate-50 h-7 relative text-[11px] font-bold text-gray-700"
                      >
                        <span className="absolute left-0 -translate-x-1/2 top-1 bg-slate-50 px-0.5 leading-none z-10">
                          {slotIdx}
                        </span>
                        {slotIdx === activeEx.totalTimeSlots - 1 && (
                          <span className="absolute right-0 translate-x-1/2 top-1 bg-slate-50 px-0.5 leading-none z-10">
                            {activeEx.totalTimeSlots}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {activeEx.rqNote && (
              <div className="mt-2 text-xs font-mono font-bold text-purple-800 bg-purple-50/70 inline-block px-3 py-1.5 rounded-xl border border-purple-200">
                {activeEx.rqNote}
              </div>
            )}
          </div>
        )}

        {/* Validation Feedback Banner */}
        {activeAttempt.checked && (
          <div
            className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-2 border ${
              isEverythingCorrect()
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-rose-50 border-rose-300 text-rose-900'
            }`}
          >
            {isEverythingCorrect() ? (
              <>
                <span>🎉</span>
                <span>
                  Luar biasa! Pewarnaan sel timeline eksekusi, perhitungan metrik
                  {activeEx.hasRqTable ? ', dan tabel RQ' : ''} sudah 100% tepat!
                </span>
              </>
            ) : (
              <>
                <span>⚠️</span>
                <span>
                  Masih ada bagian yang belum tepat (periksa baris bertanda ✗ atau kolom berwarna merah). Silakan tinjau kembali!
                </span>
              </>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 flex-wrap items-center pt-4 border-t border-gray-100">
          <button
            onClick={() => updateActiveAttempt((prev) => ({ ...prev, checked: true }))}
            className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-sm shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
          >
            ✓ Periksa Jawaban
          </button>
          <button
            onClick={() =>
              updateActiveAttempt(() =>
                createInitialAttempt(activeEx.processes.length, activeEx.hasRqTable)
              )
            }
            className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold text-sm transition-colors cursor-pointer"
          >
            ↺ Reset Soal
          </button>
          <button
            onClick={() => {
              const filledTimeline = activeEx.processes.map((proc) => {
                const slotSet = new Set(proc.activeSlots);
                return Array.from({ length: activeEx.totalTimeSlots }, (_, s) => slotSet.has(s));
              });
              const filledRq =
                activeEx.hasRqTable && activeEx.rqRows
                  ? activeEx.rqRows.map((row) =>
                      row.cells.map((c) => ({
                        queueText: c.queueText,
                        highlighted: c.highlighted,
                      }))
                    )
                  : [];

              updateActiveAttempt(() => ({
                timeline: filledTimeline,
                finishTimes: activeEx.processes.map((p) => String(p.finishTime)),
                tats: activeEx.processes.map((p) => String(p.turnaroundTime)),
                ntats: activeEx.processes.map((p) => p.ntat),
                meanNtat: activeEx.meanNtat,
                rqGrid: filledRq,
                checked: true,
                showSolution: true,
              }));
            }}
            className="px-5 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-xl font-semibold text-sm transition-colors cursor-pointer"
          >
            ★ Tampilkan Kunci Jawaban
          </button>
          {activeAttempt.checked && (
            <button
              onClick={() =>
                updateActiveAttempt((prev) => ({
                  ...prev,
                  showSolution: !prev.showSolution,
                }))
              }
              className="px-5 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-xl font-bold text-sm transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {activeAttempt.showSolution
                ? '▲ Sembunyikan Kotretan'
                : '▼ Lihat Kotretan Langkah Penyelesaian'}
            </button>
          )}
        </div>

        {/* Solution Steps Panel (Kotretan) */}
        {activeAttempt.checked && activeAttempt.showSolution && (
          <div className="mt-6 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-300 rounded-3xl p-6 shadow-sm">
            <h4 className="text-base font-bold text-amber-900 mb-4 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-amber-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              Langkah Penyelesaian Lengkap (Kotretan)
            </h4>
            <div className="space-y-4">
              {activeEx.steps.map((s, idx) => (
                <div
                  key={idx}
                  className="bg-white/85 p-4 rounded-2xl border border-amber-200"
                >
                  <div className="font-extrabold text-xs text-amber-950 mb-1 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-black">
                      {idx + 1}
                    </span>
                    {s.title}
                  </div>
                  <p className="text-xs text-gray-800 whitespace-pre-line leading-relaxed font-sans ml-7">
                    {s.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SchedulingExerciseView;
