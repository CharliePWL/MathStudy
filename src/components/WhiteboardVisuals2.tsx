import React from 'react';

export const WhiteboardQ30: React.FC = () => {
  const sorted = [3, 4, 5, 6, 8, 10];
  const diffs = [-3, -2, -1, 0, 2, 4];
  return (
    <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
        SORT FIRST → MIDDLE 2 GIVE MEDIAN (5.5) → SQUARE DISTANCES FROM MEAN (6):
      </text>
      {sorted.map((v, i) => {
        const x = 18 + i * 56;
        const isMid = i === 2 || i === 3;
        return (
          <g key={v}>
            <rect
              x={x}
              y="32"
              width="44"
              height="34"
              rx="7"
              fill={isMid ? '#fef3c7' : '#eff6ff'}
              stroke={isMid ? '#d97706' : '#3b82f6'}
              strokeWidth="1.6"
            />
            <text x={x + 22} y="54" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">
              {v}
            </text>
            <text x={x + 22} y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">
              {diffs[i] >= 0 ? `+${diffs[i]}` : diffs[i]}
            </text>
            <text x={x + 22} y="98" textAnchor="middle" fontSize="10" fill="#64748b">
              ²→{diffs[i] * diffs[i]}
            </text>
          </g>
        );
      })}
      {/* Sum box */}
      <rect x="360" y="32" width="164" height="68" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="442" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
        Sum of squares = 34
      </text>
      <text x="442" y="75" textAnchor="middle" fontSize="13" fontWeight="800" fill="#dc2626">
        ÷ (n − 1) = ÷ 5 !
      </text>
      <text x="442" y="93" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
        s² = 34/5 = 6.8
      </text>

      <rect x="18" y="114" width="506" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="271" y="137" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">
        Mean = 36/6 = 6  |  Median = (5+6)/2 = 5.5  |  Sample var = 6.8  |  NumPy: np.var(x, ddof=1)
      </text>
    </svg>
  );
};

export const WhiteboardQ31: React.FC = () => {
  const lower = [120, 135, 140, 150, 155];
  const upper = [160, 170, 180, 190, 390];
  return (
    <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
        SORT ALL 10 → SPLIT IN HALF (5 + 5) → PICK EACH HALF&apos;S MIDDLE:
      </text>

      {/* Lower 5 */}
      <rect x="14" y="32" width="246" height="58" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
      <text x="137" y="48" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">LOWER HALF (5 items)</text>
      {lower.map((n, i) => (
        <g key={n}>
          {i === 2 && <circle cx={42 + i * 47} cy="69" r="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />}
          <text
            x={42 + i * 47}
            y="74"
            textAnchor="middle"
            fontSize="12"
            fontWeight={i === 2 ? '800' : '600'}
            fill={i === 2 ? '#1d4ed8' : '#334155'}
          >
            {n}
          </text>
        </g>
      ))}
      <text x="136" y="106" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">Q₁ = 140</text>

      {/* Upper 5 */}
      <rect x="272" y="32" width="252" height="58" rx="9" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
      <text x="398" y="48" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">UPPER HALF (5 items)</text>
      {upper.map((n, i) => (
        <g key={n}>
          {i === 2 && <circle cx={302 + i * 48} cy="69" r="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />}
          <text
            x={302 + i * 48}
            y="74"
            textAnchor="middle"
            fontSize="12"
            fontWeight={i === 2 || i === 4 ? '800' : '600'}
            fill={i === 4 ? '#dc2626' : i === 2 ? '#b45309' : '#334155'}
          >
            {n}
          </text>
        </g>
      ))}
      <text x="398" y="106" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">Q₃ = 180</text>

      {/* Fence summary */}
      <rect x="14" y="118" width="510" height="36" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="269" y="141" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">
        IQR = 180 − 140 = 40  →  Upper Fence = 180 + 1.5(40) = 240  →  390 &gt; 240 (1 Outlier!)
      </text>
    </svg>
  );
};

export const WhiteboardQ32: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <rect x="16" y="24" width="234" height="78" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="133" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      SERVICE B: 60, 40, 60, 40, 50
    </text>
    <text x="133" y="66" textAnchor="middle" fontSize="12" fill="#334155">
      Mean = 50 • Diffs: ±10, ±10, 0
    </text>
    <text x="133" y="88" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1d4ed8">
      s_B = √(400 / 4) = 10 ms
    </text>

    <rect x="266" y="24" width="256" height="78" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <text x="394" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
      RELATIVE SPREAD: CV = (s / mean) × 100%
    </text>
    <text x="394" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      CV_A = 30 / 200 = 15%
    </text>
    <text x="394" y="89" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">
      CV_B = 10 / 50 = 20%
    </text>

    <rect x="16" y="112" width="506" height="32" rx="8" fill="#fef2f2" stroke="#fca5a5" />
    <text x="269" y="133" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b91c1c">
      Python Trap: np.std(b) divides by n=5 (√(400/5)=8.94 → 17.9%) instead of n−1=4!
    </text>
  </svg>
);

export const WhiteboardQ19: React.FC = () => {
  const rows = [
    { n: '1', clue: 'v₂ = −3 × v₁ (copycat multiple!)', res: 'Dependent', col: '#d97706', bg: '#fffbeb' },
    { n: '2', clue: '3 vectors of height 2 (3 > 2)', res: 'Dependent', col: '#d97706', bg: '#fffbeb' },
    { n: '3', clue: 'Standard axes [1,0,0], [0,1,0], [0,0,1]', res: 'Independent', col: '#059669', bg: '#ecfdf5' },
    { n: '4', clue: 'Contains [0, 0, 0] zero vector!', res: 'Dependent', col: '#d97706', bg: '#fffbeb' },
    { n: '5', clue: '3×3 row-reduces to 3 pivots (2, 7, -54)', res: 'Independent', col: '#059669', bg: '#ecfdf5' },
    { n: '6', clue: '6 vectors of height 2 (6 > 2)', res: 'Dependent', col: '#d97706', bg: '#fffbeb' },
  ];
  return (
    <svg viewBox="0 0 540 185" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="18" fontSize="11" fontWeight="800" fill="#475569">
        VISUAL INSTANT-SPOTTER FOR ALL 6 SETS:
      </text>
      {rows.map((r, i) => {
        const y = 26 + i * 26;
        return (
          <g key={r.n}>
            <rect x="14" y={y} width="512" height="22" rx="6" fill={r.bg} stroke="#e2e8f0" />
            <text x="30" y={y + 15} fontSize="11" fontWeight="800" fill="#334155">#{r.n}</text>
            <text x="58" y={y + 15} fontSize="11" fill="#1e293b">{r.clue}</text>
            <text x="514" y={y + 15} textAnchor="end" fontSize="11" fontWeight="800" fill={r.col}>
              {r.res}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const WhiteboardQ20: React.FC = () => (
  <svg viewBox="0 0 540 190" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="18" fontSize="11" fontWeight="800" fill="#475569">
      DRAW THE STAIRCASE OVER EACH MATRIX (ORANGE = EXTRA NUMBER ABOVE PIVOT, RED = BROKEN RULE):
    </text>

    {/* Row 1: A, B, C */}
    {/* A */}
    <rect x="14" y="28" width="164" height="72" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
    <text x="26" y="45" fontSize="11" fontWeight="800" fill="#1d4ed8">A → Echelon</text>
    <text x="42" y="64" fontSize="11" fontFamily="monospace" fill="#0f172a">1  3 -2</text>
    <rect x="59" y="53" width="12" height="14" rx="2" fill="#fed7aa" />
    <text x="65" y="64" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="800" fill="#c2410c">3</text>
    <text x="42" y="78" fontSize="11" fontFamily="monospace" fill="#0f172a">0  1  5</text>
    <text x="42" y="92" fontSize="11" fontFamily="monospace" fill="#64748b">0  0  0</text>
    <text x="114" y="76" fontSize="10" fill="#b45309">3 above</text>
    <text x="114" y="88" fontSize="10" fill="#b45309">pivot 1!</text>

    {/* B */}
    <rect x="188" y="28" width="164" height="72" rx="8" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.6" />
    <text x="200" y="45" fontSize="11" fontWeight="800" fill="#b91c1c">B → Neither</text>
    <text x="214" y="64" fontSize="11" fontFamily="monospace" fill="#0f172a">0  1 -2</text>
    <text x="214" y="78" fontSize="11" fontFamily="monospace" fill="#0f172a">0  0  5</text>
    <rect x="210" y="81" width="13" height="13" rx="2" fill="#fecaca" />
    <text x="214" y="92" fontSize="11" fontFamily="monospace" fontWeight="800" fill="#b91c1c">1  0  3</text>
    <text x="282" y="74" fontSize="10" fill="#b91c1c">Steps LEFT</text>
    <text x="282" y="86" fontSize="10" fill="#b91c1c">to Col 1!</text>

    {/* C */}
    <rect x="362" y="28" width="164" height="72" rx="8" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
    <text x="374" y="45" fontSize="11" fontWeight="800" fill="#047857">C → Reduced</text>
    <text x="386" y="64" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#065f46">1  0  0 | 7</text>
    <text x="386" y="78" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#065f46">0  1  0 |-2</text>
    <text x="386" y="92" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#065f46">0  0  1 | 3</text>

    {/* Row 2: D, E, F */}
    {/* D */}
    <rect x="14" y="110" width="164" height="74" rx="8" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.6" />
    <text x="26" y="126" fontSize="11" fontWeight="800" fill="#b91c1c">D → Neither</text>
    <text x="42" y="142" fontSize="10.5" fontFamily="monospace" fill="#0f172a">1  0  3</text>
    <text x="42" y="154" fontSize="10.5" fontFamily="monospace" fill="#0f172a">0  1 -4</text>
    <text x="42" y="166" fontSize="10.5" fontFamily="monospace" fontWeight="800" fill="#b91c1c">0  0  0  ← above 7!</text>
    <text x="42" y="178" fontSize="10.5" fontFamily="monospace" fontWeight="800" fill="#b91c1c">0  0  7</text>

    {/* E */}
    <rect x="188" y="110" width="164" height="74" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
    <text x="200" y="126" fontSize="11" fontWeight="800" fill="#1d4ed8">E → Echelon</text>
    <text x="204" y="146" fontSize="11" fontFamily="monospace" fill="#0f172a">0  1 -3  2</text>
    <rect x="234" y="135" width="16" height="13" rx="2" fill="#fed7aa" />
    <text x="242" y="146" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="800" fill="#c2410c">-3</text>
    <text x="204" y="161" fontSize="11" fontFamily="monospace" fill="#0f172a">0  0  1  4</text>
    <text x="204" y="176" fontSize="11" fontFamily="monospace" fill="#64748b">0  0  0  0</text>
    <text x="292" y="164" fontSize="10" fill="#b45309">-3 above</text>
    <text x="292" y="175" fontSize="10" fill="#b45309">pivot 1!</text>

    {/* F */}
    <rect x="362" y="110" width="164" height="74" rx="8" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
    <text x="374" y="126" fontSize="11" fontWeight="800" fill="#047857">F → Reduced</text>
    <text x="378" y="146" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#065f46">1  0  5  0</text>
    <text x="378" y="161" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#065f46">0  1 -2  0</text>
    <text x="378" y="176" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#065f46">0  0  0  1</text>
    <text x="458" y="156" fontSize="9.5" fill="#047857">Col 3 has</text>
    <text x="458" y="168" fontSize="9.5" fill="#047857">no pivot=OK!</text>
  </svg>
);

export const WhiteboardQ28: React.FC = () => (
  <svg viewBox="0 0 540 145" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="24" width="142" height="96" rx="9" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
    <text x="85" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="#475569">START [A | b]</text>
    <text x="85" y="64" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#0f172a">1  0  2 | 4</text>
    <text x="85" y="84" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#0f172a">0  1 -3 | 0</text>
    <text x="85" y="104" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#dc2626">0  2 -5 | 2</text>

    <path d="M 162 72 L 194 72" stroke="#2563eb" strokeWidth="2.2" />
    <text x="178" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2563eb">r3−2r2</text>

    <rect x="198" y="24" width="142" height="96" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
    <text x="269" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">GET PIVOT IN R3</text>
    <text x="269" y="64" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#0f172a">1  0  2 | 4</text>
    <text x="269" y="84" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#0f172a">0  1 -3 | 0</text>
    <text x="269" y="104" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="800" fill="#059669">0  0  1 | 2</text>

    <path d="M 346 72 L 382 72" stroke="#059669" strokeWidth="2.2" />
    <text x="364" y="49" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">clean</text>
    <text x="364" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">upward!</text>

    <rect x="386" y="24" width="140" height="96" rx="9" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="456" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="#047857">RREF → READ!</text>
    <text x="456" y="64" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="800" fill="#0f172a">x₁ = 0</text>
    <text x="456" y="84" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="800" fill="#0f172a">x₂ = 6</text>
    <text x="456" y="104" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="800" fill="#0f172a">x₃ = 2</text>
  </svg>
);

export const WhiteboardQ29: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="24" width="154" height="82" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
    <text x="91" y="44" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1d4ed8">1. REDUCE TO RREF</text>
    <text x="91" y="68" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="700" fill="#0f172a">1  0  3 | 1</text>
    <text x="91" y="90" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="700" fill="#0f172a">0  1 -1 | 2</text>

    <path d="M 174 65 L 200 65" stroke="#2563eb" strokeWidth="2.2" />

    <rect x="204" y="24" width="152" height="82" rx="9" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
    <text x="280" y="43" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#b45309">2. MOVE x₃ RIGHT</text>
    <text x="280" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">x₁ = 1 − 3x₃</text>
    <text x="280" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">x₂ = 2 + 1x₃</text>
    <text x="280" y="97" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6d28d9">x₃ = 0 + 1x₃</text>

    <path d="M 362 65 L 388 65" stroke="#059669" strokeWidth="2.2" />

    <rect x="392" y="24" width="134" height="82" rx="9" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="459" y="43" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857">3. SPLIT VECTORS</text>
    <text x="459" y="68" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">p = [1, 2, 0]ᵀ</text>
    <text x="459" y="90" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">d = [−3, 1, 1]ᵀ</text>

    <rect x="14" y="118" width="512" height="28" rx="7" fill="#fef2f2" stroke="#fca5a5" />
    <text x="270" y="136" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b91c1c">
      Note pre-printed minus on [-v₁]! Type positive v₁ = 3  →  (1, 2, 0, 3, 1, 1)
    </text>
  </svg>
);

export const WhiteboardQ26: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      FLIP B INTO Bᵀ, THEN CROSS EACH ROW OF A WITH EACH COL OF Bᵀ:
    </text>
    <rect x="16" y="32" width="150" height="84" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
    <text x="91" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">Matrix A (2×3)</text>
    <text x="91" y="74" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="700" fill="#d97706">R1: [1  2  0]</text>
    <text x="91" y="98" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="700" fill="#7c3aed">R2: [3 -1  2]</text>

    <text x="178" y="80" fontSize="18" fontWeight="800" fill="#475569">×</text>

    <rect x="194" y="32" width="142" height="96" rx="9" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
    <text x="265" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">Bᵀ (flipped 3×2)</text>
    <text x="265" y="72" textAnchor="middle" fontSize="12.5" fontFamily="monospace" fontWeight="700" fill="#0f172a">2   0</text>
    <text x="265" y="91" textAnchor="middle" fontSize="12.5" fontFamily="monospace" fontWeight="700" fill="#0f172a">1   1</text>
    <text x="265" y="110" textAnchor="middle" fontSize="12.5" fontFamily="monospace" fontWeight="700" fill="#0f172a">1   3</text>

    <text x="348" y="80" fontSize="18" fontWeight="800" fill="#475569">=</text>

    <rect x="366" y="32" width="160" height="96" rx="9" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
    <text x="446" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">Product C = ABᵀ</text>
    <text x="446" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">c₁₁=2+2+0=4 | c₁₂=2</text>
    <text x="446" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">c₂₁=6−1+2=7 | c₂₂=5</text>
  </svg>
);

export const WhiteboardQ27: React.FC = () => (
  <svg viewBox="0 0 540 150" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="24" width="212" height="104" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="120" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      (a) SINGULAR WHEN det = ad − bc = 0
    </text>
    <text x="120" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      k(4) − 6(2) = 0
    </text>
    <text x="120" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">4k = 12</text>
    <text x="120" y="117" textAnchor="middle" fontSize="15" fontWeight="800" fill="#b45309">k = 3</text>

    <rect x="242" y="24" width="282" height="104" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="383" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">
      (b) FOR k = 5: SWAP 5↔4 &amp; NEGATE 6, 2
    </text>
    <text x="383" y="71" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      p = det = 5(4) − 6(2) = 8
    </text>
    <text x="383" y="95" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">
      A⁻¹ = (1/8) [ 4  -6 ; -2  5 ]
    </text>
    <text x="383" y="117" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065f46">
      Boxes: p=8, q=4, r=6, s=2, t=5
    </text>
  </svg>
);

export const WhiteboardQ33: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="18" fontSize="11" fontWeight="800" fill="#475569">
      0-INDEXED NUMPY GRID MAP (START AT ROW 0, COL 0!):
    </text>
    {/* Column headers */}
    <text x="108" y="40" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2563eb">C0 (sum=11)</text>
    <text x="168" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">C1</text>
    <text x="218" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">C2</text>

    {/* Col 0 blue highlight */}
    <rect x="88" y="46" width="40" height="90" rx="6" fill="#eff6ff" stroke="#3b82f6" />

    {/* Row labels & cells */}
    {[
      { r: 'R0', vals: ['2', '7', '1'], y: 66 },
      { r: 'R1', vals: ['5', '3', '8'], y: 96 },
      { r: 'R2', vals: ['4', '6', '9'], y: 126 },
    ].map((row) => (
      <g key={row.r}>
        <text x="44" y={row.y} fontSize="11" fontWeight="800" fill="#475569">{row.r}</text>
        <text x="108" y={row.y} textAnchor="middle" fontSize="15" fontWeight="800" fill="#1d4ed8">{row.vals[0]}</text>
        <text x="168" y={row.y} textAnchor="middle" fontSize="15" fontWeight="600" fill="#0f172a">{row.vals[1]}</text>
        <text x="218" y={row.y} textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">{row.vals[2]}</text>
      </g>
    ))}

    {/* Highlight M[1,2]=8 and M[2,0]=4 */}
    <circle cx="218" cy="91" r="14" fill="rgba(236,72,153,0.18)" stroke="#db2777" strokeWidth="2" />
    <circle cx="108" cy="121" r="14" fill="rgba(16,185,129,0.2)" stroke="#059669" strokeWidth="2" />

    {/* Results card */}
    <rect x="262" y="34" width="262" height="114" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <text x="278" y="57" fontSize="12" fontWeight="700" fill="#be185d">a = M[1, 2] (R1, C2) = 8</text>
    <text x="278" y="79" fontSize="12" fontWeight="700" fill="#1d4ed8">b = sum(C0) = 2+5+4 = 11</text>
    <text x="278" y="101" fontSize="12" fontWeight="700" fill="#047857">c = M.T[0, 2] = M[2, 0] = 4</text>
    <text x="278" y="125" fontSize="12" fontWeight="700" fill="#b45309">y[1] = 5(1) + 3(0) + 8(1) = 13</text>
  </svg>
);

export const WhiteboardQ21a: React.FC = () => (
  <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
    <rect x="18" y="24" width="236" height="86" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="136" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      POWER RULE: BRING DOWN &amp; −1
    </text>
    <text x="136" y="71" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      x⁻² → −2x⁻³   |   3x → +3
    </text>
    <text x="136" y="95" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">
      f&apos;(x) = −2x⁻³ + 3
    </text>

    <path d="M 262 66 L 296 66" stroke="#059669" strokeWidth="2.5" />
    <polygon points="294,61 304,66 294,71" fill="#059669" />
    <text x="278" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">x=1</text>

    <rect x="310" y="24" width="212" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="416" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      −2(1)⁻³ + 3 = −2 + 3
    </text>
    <text x="416" y="90" textAnchor="middle" fontSize="24" fontWeight="800" fill="#047857">
      f&apos;(1) = 1
    </text>
  </svg>
);

export const WhiteboardQ21b: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="20" width="206" height="60" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
    <text x="117" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">TOP u = x³  →  u&apos; = 3x²</text>
    <text x="117" y="64" textAnchor="middle" fontSize="12" fill="#1e3a8a">At x=2: u = 8, u&apos; = 12</text>

    <rect x="14" y="88" width="206" height="54" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
    <text x="117" y="109" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">BOT v = 2x−1 → v&apos; = 2</text>
    <text x="117" y="130" textAnchor="middle" fontSize="12" fill="#92400e">At x=2: v = 3, v&apos; = 2</text>

    <path d="M 228 82 L 254 82" stroke="#059669" strokeWidth="2.5" />
    <polygon points="252,77 262,82 252,87" fill="#059669" />

    <rect x="268" y="20" width="256" height="122" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="396" y="44" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">
      QUOTIENT RULE: (u&apos;v − uv&apos;) / v²
    </text>
    <text x="396" y="72" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      Top = (12)(3) − (8)(2)
    </text>
    <text x="396" y="96" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
      = 36 − 16 = 20
    </text>
    <text x="396" y="124" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065f46">
      20 / 3² = 20 / 9  →  Box: 20
    </text>
  </svg>
);

export const WhiteboardQ23a: React.FC = () => (
  <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
    <rect x="18" y="24" width="246" height="86" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="141" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      (e^inside)&apos; = e^inside × (inside)&apos;
    </text>
    <text x="141" y="74" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
      e^(2x) × (2x)&apos; = 2e^(2x)
    </text>
    <text x="141" y="98" textAnchor="middle" fontSize="11" fill="#64748b">Notice e^(2x) stays intact!</text>

    <path d="M 272 66 L 306 66" stroke="#059669" strokeWidth="2.5" />
    <polygon points="304,61 314,66 304,71" fill="#059669" />
    <text x="289" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">x=0</text>

    <rect x="320" y="24" width="204" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="422" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      2 · e⁰ = 2 · 1
    </text>
    <text x="422" y="90" textAnchor="middle" fontSize="24" fontWeight="800" fill="#047857">
      f&apos;(0) = 2
    </text>
  </svg>
);

export const WhiteboardQ23b: React.FC = () => (
  <svg viewBox="0 0 540 150" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="22" width="186" height="106" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="107" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      ∂f/∂x (FREEZE y!)
    </text>
    <text x="107" y="64" textAnchor="middle" fontSize="12" fill="#0f172a">3x² + 4xy − y²</text>
    <text x="107" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">→ 6x + 4y − 0</text>
    <text x="107" y="108" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
      @(1,2): 6 + 8 = 14
    </text>

    <rect x="212" y="22" width="186" height="106" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="305" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      ∂f/∂y (FREEZE x!)
    </text>
    <text x="305" y="64" textAnchor="middle" fontSize="12" fill="#0f172a">3x² + 4xy − y²</text>
    <text x="305" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">→ 0 + 4x − 2y</text>
    <text x="305" y="108" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
      @(1,2): 4 − 4 = 0
    </text>

    <rect x="410" y="34" width="116" height="82" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="468" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">GRADIENT</text>
    <text x="468" y="92" textAnchor="middle" fontSize="20" fontWeight="800" fill="#047857">(14, 0)</text>
  </svg>
);

export const WhiteboardQ24: React.FC = () => (
  <svg viewBox="0 0 540 150" className="w-full max-w-xl mx-auto block select-none">
    <rect x="16" y="24" width="218" height="102" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="125" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      (a) GRADIENT AT (2, 1):
    </text>
    <text x="125" y="68" textAnchor="middle" fontSize="12" fill="#0f172a">
      ∂L/∂w₁ = 2w₁ → 2(2) = 4
    </text>
    <text x="125" y="88" textAnchor="middle" fontSize="12" fill="#0f172a">
      ∂L/∂w₂ = 4w₂ → 4(1) = 4
    </text>
    <text x="125" y="112" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1d4ed8">
      ∇L(2, 1) = (4, 4)
    </text>

    <path d="M 242 74 L 272 74" stroke="#059669" strokeWidth="2.5" />
    <polygon points="270,69 280,74 270,79" fill="#059669" />

    <rect x="286" y="24" width="238" height="102" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="405" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">
      (b) WALK DOWNHILL: w − 0.1·∇L
    </text>
    <text x="405" y="68" textAnchor="middle" fontSize="12" fill="#0f172a">
      Step size: 0.1 × (4, 4) = (0.4, 0.4)
    </text>
    <text x="405" y="89" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
      (2 − 0.4, 1 − 0.4)
    </text>
    <text x="405" y="112" textAnchor="middle" fontSize="16" fontWeight="800" fill="#047857">
      New = (1.6, 0.6)
    </text>
  </svg>
);

export const WhiteboardS12Checklist: React.FC = () => (
  <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="18" fontSize="11" fontWeight="800" fill="#dc2626">
      THE 4 WISEFLOW BOX TRAPS AT A GLANCE:
    </text>
    {[
      { title: 'Pre-printed − or ±', box: '± [ 3 ]', note: 'Type positive only!', bg: '#fef2f2', st: '#ef4444', col: '#b91c1c', x: 14 },
      { title: 'Pre-printed 0. or 0,0', box: '0.[ 79 ]', note: 'Skip the 0. part!', bg: '#fffbeb', st: '#f59e0b', col: '#b45309', x: 146 },
      { title: 'Decimal Separator', box: '0.25 ✓', note: 'Dot (.) never comma!', bg: '#eff6ff', st: '#3b82f6', col: '#1d4ed8', x: 278 },
      { title: 'Round Only At End', box: '≥ 5 digits', note: 'Keep full precision', bg: '#ecfdf5', st: '#10b981', col: '#047857', x: 410 },
    ].map((c) => (
      <g key={c.title}>
        <rect x={c.x} y="28" width="118" height="90" rx="9" fill={c.bg} stroke={c.st} strokeWidth="1.6" />
        <text x={c.x + 59} y="47" textAnchor="middle" fontSize="10" fontWeight="800" fill={c.col}>{c.title}</text>
        <text x={c.x + 59} y="76" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="monospace" fill="#0f172a">{c.box}</text>
        <text x={c.x + 59} y="102" textAnchor="middle" fontSize="10" fill="#475569">{c.note}</text>
      </g>
    ))}
  </svg>
);
