import React, { useState } from 'react';
import { schedulingNodeDescriptions } from '../data/schedulingMindmapData';

interface TooltipNodeProps {
  id: string;
  title: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

const MindMapInteractiveNode: React.FC<TooltipNodeProps> = ({
  id,
  title,
  children,
  style,
  className = '',
}) => {
  const [hovered, setHovered] = useState(false);
  const desc = schedulingNodeDescriptions[id];

  return (
    <div
      style={style}
      className={`absolute z-10 ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
      {hovered && desc && (
        <div
          className="absolute z-50 bg-gray-950 text-white text-xs rounded-2xl px-4 py-3 shadow-2xl border border-gray-700 pointer-events-none"
          style={{
            left: '50%',
            bottom: 'calc(100% + 10px)',
            transform: 'translateX(-50%)',
            minWidth: 270,
            maxWidth: 340,
          }}
        >
          <div className="font-bold text-amber-300 mb-1 flex items-center gap-1.5">
            <span>💡</span> {title}
          </div>
          {desc.map((line, i) => (
            <p key={i} className={i > 0 ? 'mt-1 text-gray-300 leading-relaxed' : 'text-gray-300 leading-relaxed'}>
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export const SchedulingMindMapView: React.FC = () => {
  const canvasWidth = 2320;
  const canvasHeight = 1420;

  return (
    <div className="relative select-none" style={{ width: canvasWidth, height: canvasHeight }}>
      {/* SVG Connectors & Arrows */}
      <svg
        className="absolute inset-0 pointer-events-none"
        width={canvasWidth}
        height={canvasHeight}
        style={{ overflow: 'visible' }}
      >
        <defs>
          <marker id="sch-arr-purple" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7" fill="#7c3aed" />
          </marker>
          <marker id="sch-arr-red" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7" fill="#dc2626" />
          </marker>
          <marker id="sch-arr-green" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7" fill="#16a34a" />
          </marker>
          <marker id="sch-arr-blue" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7" fill="#2563eb" />
          </marker>
          <marker id="sch-arr-coral" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7" fill="#fb7185" />
          </marker>
          <marker id="sch-arr-yellow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7" fill="#eab308" />
          </marker>
          <marker id="sch-arr-orange" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7" fill="#f97316" />
          </marker>
        </defs>

        {/* ── TOP: Scheduling -> Parameter Scheduling ── */}
        <line
          x1="1150"
          y1="570"
          x2="1150"
          y2="318"
          stroke="#7c3aed"
          strokeWidth={2}
          strokeDasharray="6,5"
          markerEnd="url(#sch-arr-purple)"
        />

        {/* Scheduling -> Left definition text */}
        <line
          x1="900"
          y1="600"
          x2="1020"
          y2="600"
          stroke="#334155"
          strokeWidth={1.8}
          strokeDasharray="5,5"
        />

        {/* ── Parameter Scheduling -> 5 Parameters ── */}
        {/* 1. Service Time */}
        <path
          d="M 1270 277 C 1340 277, 1340 84, 1403 84"
          fill="none"
          stroke="#dc2626"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-red)"
        />
        <line x1="1670" y1="84" x2="1735" y2="84" stroke="#dc2626" strokeWidth={1.8} strokeDasharray="5,5" />

        {/* 2. Arrival Time */}
        <path
          d="M 1270 277 C 1340 277, 1340 164, 1403 164"
          fill="none"
          stroke="#16a34a"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-green)"
        />
        <line x1="1670" y1="164" x2="1735" y2="164" stroke="#16a34a" strokeWidth={1.8} strokeDasharray="5,5" />

        {/* 3. Finish Time */}
        <path
          d="M 1270 277 C 1340 277, 1340 244, 1403 244"
          fill="none"
          stroke="#2563eb"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-blue)"
        />
        <line x1="1670" y1="244" x2="1735" y2="244" stroke="#2563eb" strokeWidth={1.8} strokeDasharray="5,5" />

        {/* 4. Turnaround Time (TAT) */}
        <path
          d="M 1270 277 C 1340 277, 1340 324, 1403 324"
          fill="none"
          stroke="#fb7185"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-coral)"
        />
        <line x1="1670" y1="324" x2="1735" y2="324" stroke="#fb7185" strokeWidth={1.8} strokeDasharray="5,5" />
        <line
          x1="1930"
          y1="324"
          x2="2015"
          y2="324"
          stroke="#fb7185"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-coral)"
        />

        {/* 5. NTAT */}
        <path
          d="M 1270 277 C 1340 277, 1340 410, 1403 410"
          fill="none"
          stroke="#eab308"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-yellow)"
        />
        <line x1="1670" y1="410" x2="1735" y2="410" stroke="#eab308" strokeWidth={1.8} strokeDasharray="5,5" />
        <line
          x1="1965"
          y1="410"
          x2="2025"
          y2="410"
          stroke="#eab308"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-yellow)"
        />
        {/* NTAT down note arrow */}
        <line
          x1="1850"
          y1="428"
          x2="1850"
          y2="478"
          stroke="#eab308"
          strokeWidth={1.8}
          strokeDasharray="4,4"
          markerEnd="url(#sch-arr-yellow)"
        />

        {/* ── MAIN BRANCHES: Scheduling -> Non Preemptive & Preemptive ── */}
        <path
          d="M 1150 630 C 1150 755, 760 763, 667 763"
          fill="none"
          stroke="#16a34a"
          strokeWidth={2}
          strokeDasharray="6,5"
          markerEnd="url(#sch-arr-green)"
        />
        <line x1="408" y1="763" x2="480" y2="763" stroke="#16a34a" strokeWidth={1.8} strokeDasharray="5,5" />

        <path
          d="M 1150 630 C 1150 755, 1520 763, 1613 763"
          fill="none"
          stroke="#dc2626"
          strokeWidth={2}
          strokeDasharray="6,5"
          markerEnd="url(#sch-arr-red)"
        />
        <line x1="1800" y1="763" x2="1875" y2="763" stroke="#60a5fa" strokeWidth={1.8} strokeDasharray="5,5" />

        {/* ── Non Preemptive -> FCFS, SPN, HRRN ── */}
        <path
          d="M 570 786 C 570 845, 195 830, 195 893"
          fill="none"
          stroke="#dc2626"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-red)"
        />
        <path
          d="M 570 786 C 570 840, 535 840, 535 893"
          fill="none"
          stroke="#2563eb"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-blue)"
        />
        <path
          d="M 570 786 C 570 845, 875 830, 875 893"
          fill="none"
          stroke="#f97316"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-orange)"
        />

        {/* Under FCFS */}
        <line
          x1="195"
          y1="962"
          x2="195"
          y2="1020"
          stroke="#dc2626"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-red)"
        />

        {/* Under SPN */}
        <line
          x1="535"
          y1="962"
          x2="535"
          y2="1020"
          stroke="#2563eb"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-blue)"
        />

        {/* Under HRRN */}
        <line
          x1="875"
          y1="962"
          x2="875"
          y2="1020"
          stroke="#f97316"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-orange)"
        />
        <line
          x1="875"
          y1="1080"
          x2="875"
          y2="1125"
          stroke="#f97316"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-orange)"
        />
        <line
          x1="875"
          y1="1205"
          x2="875"
          y2="1245"
          stroke="#f97316"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-orange)"
        />

        {/* ── Preemptive -> SRT, Round-Robin, Feedback ── */}
        <path
          d="M 1710 786 C 1710 845, 1235 830, 1235 893"
          fill="none"
          stroke="#16a34a"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-green)"
        />
        <path
          d="M 1710 786 C 1710 840, 1595 840, 1595 893"
          fill="none"
          stroke="#fb7185"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-coral)"
        />
        <path
          d="M 1710 786 C 1710 845, 1995 830, 1995 893"
          fill="none"
          stroke="#7c3aed"
          strokeWidth={2}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-purple)"
        />

        {/* Under SRT */}
        <line
          x1="1235"
          y1="962"
          x2="1235"
          y2="1020"
          stroke="#16a34a"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-green)"
        />

        {/* Under Round-Robin */}
        <line
          x1="1595"
          y1="962"
          x2="1595"
          y2="1020"
          stroke="#fb7185"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-coral)"
        />
        <line
          x1="1595"
          y1="1080"
          x2="1595"
          y2="1125"
          stroke="#fb7185"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-coral)"
        />
        <line
          x1="1595"
          y1="1185"
          x2="1595"
          y2="1235"
          stroke="#fb7185"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-coral)"
        />

        {/* Under Feedback: split to Sederhana & Dinamis, then converge */}
        <path
          d="M 1995 962 C 1995 1000, 1900 995, 1900 1028"
          fill="none"
          stroke="#7c3aed"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-purple)"
        />
        <path
          d="M 1995 962 C 1995 1000, 2090 995, 2090 1028"
          fill="none"
          stroke="#7c3aed"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-purple)"
        />
        <path
          d="M 1900 1097 C 1900 1135, 1995 1130, 1995 1160"
          fill="none"
          stroke="#7c3aed"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-purple)"
        />
        <path
          d="M 2090 1097 C 2090 1135, 1995 1130, 1995 1160"
          fill="none"
          stroke="#7c3aed"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-purple)"
        />
        <line
          x1="1995"
          y1="1215"
          x2="1995"
          y2="1255"
          stroke="#7c3aed"
          strokeWidth={1.8}
          strokeDasharray="5,5"
          markerEnd="url(#sch-arr-purple)"
        />
      </svg>

      {/* ══════════════════════════════════════════════════════════
          NODES & LABELS
          ══════════════════════════════════════════════════════════ */}

      {/* Central Oval: Scheduling */}
      <MindMapInteractiveNode
        id="scheduling"
        title="Scheduling"
        style={{ left: 1020, top: 570, width: 260, height: 60 }}
      >
        <div className="w-full h-full rounded-full border-2 border-gray-900 bg-white flex items-center justify-center font-extrabold text-xl text-gray-900 shadow-sm cursor-pointer hover:scale-[1.02] transition-transform">
          Scheduling
        </div>
      </MindMapInteractiveNode>

      {/* Left of Scheduling */}
      <div
        className="absolute text-sm text-gray-700 font-medium text-center leading-snug"
        style={{ left: 655, top: 580, width: 240 }}
      >
        Dilakukan agar penggunaan CPU
        <br />
        terjadi secara optimal
      </div>

      {/* Parameter Scheduling */}
      <MindMapInteractiveNode
        id="param_scheduling"
        title="Parameter Scheduling"
        style={{ left: 1030, top: 245, width: 240, height: 65 }}
      >
        <div className="w-full h-full rounded-xl border-2 border-gray-800 bg-white flex items-center justify-center text-center font-extrabold text-base text-gray-900 leading-tight shadow-sm cursor-pointer hover:scale-[1.02] transition-transform">
          Parameter
          <br />
          Scheduling
        </div>
      </MindMapInteractiveNode>

      {/* 5 Parameter Boxes + Descriptions */}
      {/* 1. Service Time */}
      <MindMapInteractiveNode
        id="service_time"
        title="Service Time"
        style={{ left: 1410, top: 60, width: 260, height: 48 }}
      >
        <div className="w-full h-full border-2 border-red-600 bg-white flex items-center justify-center font-bold text-xs text-gray-900 shadow-xs cursor-pointer">
          Service Time
        </div>
      </MindMapInteractiveNode>
      <div className="absolute text-xs font-medium text-gray-800" style={{ left: 1745, top: 75 }}>
        Waktu eksekusi proses
      </div>

      {/* 2. Arrival Time */}
      <MindMapInteractiveNode
        id="arrival_time"
        title="Arrival Time"
        style={{ left: 1410, top: 140, width: 260, height: 48 }}
      >
        <div className="w-full h-full border-2 border-green-600 bg-white flex items-center justify-center font-bold text-xs text-gray-900 shadow-xs cursor-pointer">
          Arrival Time
        </div>
      </MindMapInteractiveNode>
      <div className="absolute text-xs font-medium text-gray-800" style={{ left: 1745, top: 155 }}>
        Waktu saat proses masuk
      </div>

      {/* 3. Finish Time */}
      <MindMapInteractiveNode
        id="finish_time"
        title="Finish Time"
        style={{ left: 1410, top: 220, width: 260, height: 48 }}
      >
        <div className="w-full h-full border-2 border-blue-600 bg-white flex items-center justify-center font-bold text-xs text-gray-900 shadow-xs cursor-pointer">
          Finish Time
        </div>
      </MindMapInteractiveNode>
      <div className="absolute text-xs font-medium text-gray-800" style={{ left: 1745, top: 235 }}>
        Waktu saat proses selesai
      </div>

      {/* 4. Turnaround Time (TAT) */}
      <MindMapInteractiveNode
        id="tat"
        title="Turnaround Time (TAT)"
        style={{ left: 1410, top: 300, width: 260, height: 48 }}
      >
        <div className="w-full h-full border-2 border-rose-400 bg-white flex items-center justify-center font-bold text-xs text-gray-900 shadow-xs cursor-pointer">
          Turnaround Time (TAT)
        </div>
      </MindMapInteractiveNode>
      <div className="absolute text-xs font-medium text-gray-800" style={{ left: 1745, top: 315 }}>
        Total waktu suatu proses
      </div>
      <div className="absolute text-xs font-semibold text-gray-900" style={{ left: 2025, top: 315 }}>
        Finish Time - Arrival Time
      </div>

      {/* 5. Normalized Turnaround Time (NTAT) */}
      <MindMapInteractiveNode
        id="ntat"
        title="Normalized Turnaround Time (NTAT)"
        style={{ left: 1410, top: 380, width: 260, height: 60 }}
      >
        <div className="w-full h-full border-2 border-yellow-400 bg-white flex items-center justify-center text-center font-bold text-xs text-gray-900 leading-snug shadow-xs cursor-pointer px-3">
          Normalized Turnaround
          <br />
          Time (NTAT)
        </div>
      </MindMapInteractiveNode>
      <div className="absolute text-xs font-medium text-gray-800" style={{ left: 1745, top: 401 }}>
        Nilai delay eksekusi suatu proses
      </div>
      <div className="absolute text-xs font-semibold text-gray-900" style={{ left: 2035, top: 401 }}>
        TAT ÷ Service Time
      </div>
      <div
        className="absolute text-xs font-medium text-gray-700 text-center leading-snug"
        style={{ left: 1735, top: 486, width: 230 }}
      >
        Semakin kecil nilainya,
        <br />
        maka semakin baik
        <br />
        <span className="font-bold text-gray-900">(1.00)</span>
      </div>

      {/* ── NON PREEMPTIVE BRANCH ── */}
      <MindMapInteractiveNode
        id="non_preemptive"
        title="Non Preemptive"
        style={{ left: 480, top: 740, width: 180, height: 46 }}
      >
        <div className="w-full h-full border-2 border-green-700 bg-white flex items-center justify-center font-bold text-sm text-gray-900 shadow-xs cursor-pointer">
          Non Preemptive
        </div>
      </MindMapInteractiveNode>
      <div className="absolute text-xs font-medium text-gray-700" style={{ left: 290, top: 754 }}>
        Tidak boleh disela
      </div>

      {/* 1. FCFS */}
      <MindMapInteractiveNode
        id="fcfs"
        title="FCFS (First Come First Serve)"
        style={{ left: 90, top: 900, width: 210, height: 62 }}
      >
        <div className="w-full h-full border-2 border-red-600 bg-white flex flex-col items-center justify-center text-center shadow-xs cursor-pointer">
          <div className="font-bold text-xs text-gray-900">FCFS</div>
          <div className="text-[11px] text-gray-600">First Come First Serve</div>
        </div>
      </MindMapInteractiveNode>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 85, top: 1028, width: 220 }}
      >
        Eksekusi proses sesuai
        <br />
        <span className="font-bold text-gray-900">urutan datang</span>
      </div>

      {/* 2. SPN */}
      <MindMapInteractiveNode
        id="spn"
        title="SPN (Shortest Process Next)"
        style={{ left: 430, top: 900, width: 210, height: 62 }}
      >
        <div className="w-full h-full border-2 border-blue-600 bg-white flex flex-col items-center justify-center text-center shadow-xs cursor-pointer">
          <div className="font-bold text-xs text-gray-900">SPN</div>
          <div className="text-[11px] text-gray-600">Shortest Process Next</div>
        </div>
      </MindMapInteractiveNode>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 410, top: 1028, width: 250 }}
      >
        Eksekusi proses sesuai
        <br />
        <span className="font-bold text-gray-900">
          waktu eksekusi yang lebih
          <br />
          pendek
        </span>
      </div>

      {/* 3. HRRN */}
      <MindMapInteractiveNode
        id="hrrn"
        title="HRRN (Highest Response Ratio Next)"
        style={{ left: 770, top: 900, width: 210, height: 62 }}
      >
        <div className="w-full h-full border-2 border-orange-400 bg-white flex flex-col items-center justify-center text-center shadow-xs cursor-pointer">
          <div className="font-bold text-xs text-gray-900">HRRN</div>
          <div className="text-[11px] text-gray-600">Highest Response Ratio Next</div>
        </div>
      </MindMapInteractiveNode>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 750, top: 1028, width: 250 }}
      >
        Eksekusi proses sesuai
        <br />
        <span className="font-bold text-gray-900">response ratio yg lebih besar</span>
      </div>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 775, top: 1134, width: 200 }}
      >
        <div className="font-bold text-gray-900">Istilah:</div>
        <div>W = Waiting Time</div>
        <div>S = Service Time</div>
      </div>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 775, top: 1252, width: 200 }}
      >
        <div className="font-bold text-gray-900">Rumus:</div>
        <div className="font-semibold text-gray-900">(W+S) ÷ S</div>
      </div>

      {/* ── PREEMPTIVE BRANCH ── */}
      <MindMapInteractiveNode
        id="preemptive"
        title="Preemptive"
        style={{ left: 1620, top: 740, width: 180, height: 46 }}
      >
        <div className="w-full h-full border-2 border-red-600 bg-white flex items-center justify-center font-bold text-sm text-gray-900 shadow-xs cursor-pointer">
          Preemptive
        </div>
      </MindMapInteractiveNode>
      <div className="absolute text-xs font-medium text-gray-700" style={{ left: 1885, top: 754 }}>
        Boleh disela
      </div>

      {/* 1. SRT */}
      <MindMapInteractiveNode
        id="srt"
        title="SRT (Shortest Remaining Time)"
        style={{ left: 1130, top: 900, width: 210, height: 62 }}
      >
        <div className="w-full h-full border-2 border-green-700 bg-white flex flex-col items-center justify-center text-center shadow-xs cursor-pointer">
          <div className="font-bold text-xs text-gray-900">SRT</div>
          <div className="text-[11px] text-gray-600">Shortest Remaining Time</div>
        </div>
      </MindMapInteractiveNode>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 1110, top: 1028, width: 250 }}
      >
        Eksekusi proses sesuai{' '}
        <span className="font-bold text-gray-900">
          sisa
          <br />
          waktu eksekusi yang lebih
          <br />
          sedikit
        </span>
      </div>

      {/* 2. Round-Robin */}
      <MindMapInteractiveNode
        id="round_robin"
        title="Round-Robin"
        style={{ left: 1490, top: 900, width: 210, height: 62 }}
      >
        <div className="w-full h-full border-2 border-rose-400 bg-white flex items-center justify-center text-center shadow-xs cursor-pointer">
          <div className="font-bold text-xs text-gray-900">Round-Robin</div>
        </div>
      </MindMapInteractiveNode>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 1475, top: 1028, width: 240 }}
      >
        Eksekusi setiap proses
        <br />
        <span className="font-bold text-gray-900">diberi jatah (quantum)</span>
      </div>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 1475, top: 1134, width: 240 }}
      >
        Ketika jatah habis,{' '}
        <span className="font-bold text-gray-900">
          gantian
          <br />
          eksekusi proses lain dulu
        </span>
      </div>
      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 1465, top: 1244, width: 260 }}
      >
        Kalau masih ada yg harus
        <br />
        dieksekusi tapi jatahnya
        <br />
        udah habis?{' '}
        <span className="font-bold text-gray-900">
          Masuk ke
          <br />
          antrian
        </span>
      </div>

      {/* 3. Feedback */}
      <MindMapInteractiveNode
        id="feedback"
        title="Feedback (Multilevel Feedback Queue)"
        style={{ left: 1890, top: 900, width: 210, height: 62 }}
      >
        <div className="w-full h-full border-2 border-purple-600 bg-white flex items-center justify-center text-center shadow-xs cursor-pointer">
          <div className="font-bold text-xs text-gray-900">Feedback</div>
        </div>
      </MindMapInteractiveNode>

      {/* Sederhana q = 1 */}
      <div
        className="absolute border-2 border-purple-600 bg-white flex flex-col items-center justify-center text-center shadow-xs"
        style={{ left: 1830, top: 1035, width: 140, height: 62 }}
      >
        <div className="font-bold text-xs text-gray-900">Sederhana</div>
        <div className="text-xs text-gray-700 font-mono mt-0.5">q = 1</div>
      </div>

      {/* Dinamis q = 2^i */}
      <div
        className="absolute border-2 border-purple-600 bg-white flex flex-col items-center justify-center text-center shadow-xs"
        style={{ left: 2020, top: 1035, width: 140, height: 62 }}
      >
        <div className="font-bold text-xs text-gray-900">Dinamis</div>
        <div className="text-xs text-gray-700 font-mono mt-0.5">
          q = 2<sup>i</sup>
        </div>
      </div>

      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 1875, top: 1168, width: 240 }}
      >
        Cara kerjanya mirip dengan
        <br />
        <span className="font-bold text-gray-900">Round-Robin</span>
      </div>

      <div
        className="absolute text-xs text-gray-700 text-center leading-snug"
        style={{ left: 1840, top: 1262, width: 310 }}
      >
        <div className="font-bold text-gray-900 mb-0.5">Perbedaan:</div>
        <div>
          Ada tabel request;
          <br />
          Eksekusi proses di posisi yg lebih
          <br />
          atas dan lebih kanan tabelnya
        </div>
      </div>
    </div>
  );
};

export default SchedulingMindMapView;
