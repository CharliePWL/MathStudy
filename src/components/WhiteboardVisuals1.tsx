import React from 'react';

export const WhiteboardQ01: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
    <defs>
      <marker id="arr-b1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
      </marker>
      <marker id="arr-o1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
      </marker>
      <marker id="arr-g1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
      </marker>
    </defs>

    {/* Left side: 2^6 = 64 */}
    <text x="18" y="24" fontSize="11" fontWeight="700" fill="#64748b">GIVEN POWER:</text>
    <rect x="28" y="54" width="38" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
    <text x="47" y="83" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1d4ed8">2</text>
    <text x="47" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2563eb">BASE</text>

    <rect x="72" y="34" width="30" height="32" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
    <text x="87" y="56" textAnchor="middle" fontSize="17" fontWeight="800" fill="#b45309">6</text>
    <text x="112" y="30" fontSize="10" fontWeight="700" fill="#d97706">POWER</text>

    <text x="118" y="83" fontSize="22" fontWeight="700" fill="#334155">=</text>

    <rect x="144" y="54" width="46" height="44" rx="8" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
    <text x="167" y="83" textAnchor="middle" fontSize="21" fontWeight="800" fill="#047857">64</text>
    <text x="167" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">RESULT</text>

    {/* Swap Arrows */}
    <path d="M 102 44 Q 205 6 320 52" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arr-o1)" />
    <path d="M 47 98 Q 185 154 415 108" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arr-b1)" />
    <path d="M 167 98 Q 315 142 465 102" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arr-g1)" />

    {/* Right side: 6 = log_2(64) */}
    <text x="305" y="24" fontSize="11" fontWeight="700" fill="#64748b">LOGARITHMIC FORM:</text>
    <rect x="305" y="54" width="40" height="44" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
    <text x="325" y="83" textAnchor="middle" fontSize="22" fontWeight="800" fill="#b45309">6</text>

    <text x="368" y="83" textAnchor="middle" fontSize="20" fontWeight="700" fill="#334155">=</text>
    <text x="392" y="83" fontSize="22" fontWeight="700" fill="#0f172a">log</text>

    <rect x="424" y="76" width="24" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
    <text x="436" y="96" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1d4ed8">2</text>

    <text x="454" y="83" fontSize="22" fontWeight="700" fill="#334155">(</text>
    <rect x="462" y="54" width="46" height="44" rx="8" fill="#d1fae5" stroke="#059669" strokeWidth="2.2" />
    <text x="485" y="83" textAnchor="middle" fontSize="21" fontWeight="800" fill="#047857">64</text>
    <text x="514" y="83" fontSize="22" fontWeight="700" fill="#334155">)</text>
  </svg>
);

export const WhiteboardQ02: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
    {/* Mini Graph Focus */}
    <rect x="14" y="18" width="165" height="128" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
    <line x1="24" y1="74" x2="168" y2="74" stroke="#475569" strokeWidth="1.5" />
    <line x1="48" y1="28" x2="48" y2="136" stroke="#475569" strokeWidth="1.5" />
    <path d="M 42 134 Q 56 80 162 56" fill="none" stroke="#dc2626" strokeWidth="2.4" />
    <circle cx="116" cy="74" r="5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
    <rect x="92" y="82" width="52" height="20" rx="5" fill="#fee2e2" stroke="#dc2626" />
    <text x="118" y="96" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b91c1c">
      (4, 0)
    </text>
    <text x="96" y="138" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
      Crosses y=0 at x=4!
    </text>

    {/* Arrow 1 */}
    <path d="M 185 82 L 214 82" stroke="#2563eb" strokeWidth="2.5" />
    <polygon points="212,77 222,82 212,87" fill="#2563eb" />

    {/* Middle step: log(1) = 0 */}
    <rect x="226" y="24" width="144" height="116" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.8" />
    <text x="298" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      RULE: log(1) = 0
    </text>
    <text x="298" y="68" textAnchor="middle" fontSize="12" fill="#1e293b">
      Plug x = 4 inside:
    </text>
    <text x="298" y="94" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      (2·4 + 1) / □ = 1
    </text>
    <text x="298" y="118" textAnchor="middle" fontSize="14" fontWeight="800" fill="#2563eb">
      9 / □ = 1
    </text>

    {/* Arrow 2 */}
    <path d="M 376 82 L 405 82" stroke="#059669" strokeWidth="2.5" />
    <polygon points="403,77 413,82 403,87" fill="#059669" />

    {/* Final Answer Box */}
    <rect x="418" y="42" width="106" height="80" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="471" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">
      MISSING BOX
    </text>
    <text x="471" y="102" textAnchor="middle" fontSize="28" fontWeight="800" fill="#047857">
      □ = 9
    </text>
  </svg>
);

export const WhiteboardQ03: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="16" y="22" fontSize="11" fontWeight="800" fill="#475569">
      PEEL OFF FROM OUTSIDE IN (DO THE OPPOSITE AT EACH STEP):
    </text>
    {/* Equation chain */}
    <g fontSize="14" fontWeight="700" textAnchor="middle">
      <rect x="14" y="38" width="114" height="44" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="71" y="65" fill="#0f172a">√(x+4)/2 + 7 = 10</text>

      <path d="M 132 60 L 160 60" stroke="#dc2626" strokeWidth="2" />
      <text x="146" y="49" fontSize="11" fill="#dc2626">−7</text>

      <rect x="164" y="38" width="96" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
      <text x="212" y="65" fill="#1e40af">√(x+4)/2 = 3</text>

      <path d="M 264 60 L 292 60" stroke="#d97706" strokeWidth="2" />
      <text x="278" y="49" fontSize="11" fill="#b45309">×2</text>

      <rect x="296" y="38" width="84" height="44" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="338" y="65" fill="#92400e">√(x+4) = 6</text>

      <path d="M 384 60 L 412 60" stroke="#7c3aed" strokeWidth="2" />
      <text x="398" y="49" fontSize="11" fill="#7c3aed">( )²</text>

      <rect x="416" y="38" width="108" height="44" rx="8" fill="#f5f3ff" stroke="#8b5cf6" strokeWidth="1.5" />
      <text x="470" y="65" fill="#5b21b6">x + 4 = 36</text>
    </g>

    {/* Final drop down */}
    <path d="M 470 84 L 470 105" stroke="#059669" strokeWidth="2.2" />
    <polygon points="465,103 470,113 475,103" fill="#059669" />
    <text x="488" y="102" fontSize="11" fontWeight="800" fill="#059669">−4</text>

    <rect x="358" y="113" width="166" height="32" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="441" y="134" textAnchor="middle" fontSize="15" fontWeight="800" fill="#047857">
      x = 32  (check: √36/2+7=10)
    </text>
  </svg>
);

export const WhiteboardQ04: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#dc2626">
      RULE: NEVER DIVIDE BY ZERO! FIND WHAT MAKES EACH BOTTOM = 0:
    </text>

    {/* Three denominator cards */}
    <rect x="16" y="32" width="154" height="72" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
    <text x="93" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">7 / (x² − 9)</text>
    <text x="93" y="74" textAnchor="middle" fontSize="12" fill="#334155">x² = 9 → TWO values!</text>
    <text x="93" y="94" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1d4ed8">x = ±3</text>

    <rect x="192" y="32" width="154" height="72" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
    <text x="269" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">5 / (x − 4)</text>
    <text x="269" y="74" textAnchor="middle" fontSize="12" fill="#334155">x − 4 = 0 → ONE value</text>
    <text x="269" y="94" textAnchor="middle" fontSize="14" fontWeight="800" fill="#b45309">x = 4</text>

    <rect x="368" y="32" width="156" height="72" rx="10" fill="#f5f3ff" stroke="#8b5cf6" strokeWidth="1.6" />
    <text x="446" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6d28d9">−2 / (x² − 1)</text>
    <text x="446" y="74" textAnchor="middle" fontSize="12" fill="#334155">x² = 1 → TWO values!</text>
    <text x="446" y="94" textAnchor="middle" fontSize="14" fontWeight="800" fill="#6d28d9">x = ±1</text>

    {/* Bottom ascending bar */}
    <rect x="86" y="118" width="368" height="36" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="270" y="141" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065f46">
      Sort small → big for WiseFlow:   ±[ 1 ] ,  ±[ 3 ] ,  [ 4 ]
    </text>
  </svg>
);

export const WhiteboardQ05: React.FC = () => {
  const bits = ['1', '0', '1', '0', '1', '0', '1', '1', '0'];
  const pows = ['2⁸', '2⁷', '2⁶', '2⁵', '2⁴', '2³', '2²', '2¹', '2⁰'];
  const vals = ['256', '128', '64', '32', '16', '8', '4', '2', '1'];
  const isBox = [false, true, false, false, true, false, false, true, true];
  const isSkipped = [false, false, false, true, false, true, false, false, false];
  return (
    <svg viewBox="0 0 540 145" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
        COUNT POWERS FROM 2⁰ ON THE FAR RIGHT (GRAY = SKIPPED IN PROMPT):
      </text>
      {bits.map((bit, i) => {
        const x = 18 + i * 56;
        return (
          <g key={i}>
            <text x={x + 22} y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4338ca">
              {pows[i]}
            </text>
            <text x={x + 22} y="59" textAnchor="middle" fontSize="10" fill="#64748b">
              ({vals[i]})
            </text>
            <rect
              x={x + 4}
              y="66"
              width="36"
              height="36"
              rx="8"
              fill={isBox[i] ? '#ecfdf5' : isSkipped[i] ? '#f1f5f9' : '#eff6ff'}
              stroke={isBox[i] ? '#059669' : isSkipped[i] ? '#cbd5e1' : '#93c5fd'}
              strokeWidth={isBox[i] ? '2.2' : '1.4'}
            />
            <text
              x={x + 22}
              y="90"
              textAnchor="middle"
              fontSize="18"
              fontWeight="800"
              fill={isBox[i] ? '#047857' : isSkipped[i] ? '#94a3b8' : '#1e3a8a'}
            >
              {bit}
            </text>
            <text
              x={x + 22}
              y="120"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={isBox[i] ? '#059669' : isSkipped[i] ? '#94a3b8' : '#64748b'}
            >
              {isBox[i] ? 'BOX' : isSkipped[i] ? 'skip' : 'given'}
            </text>
          </g>
        );
      })}
      <text x="270" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">
        Boxes left-to-right: 0, 1, 1, 0  (256 + 64 + 16 + 4 + 2 = 342)
      </text>
    </svg>
  );
};

export const WhiteboardQ06: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#dc2626">
      WATCH OUT! PROMPT SCRAMBLED THE POWERS — MATCH EACH COLORED PAIR:
    </text>

    {/* Top normal order 1 6 8 7 */}
    {[
      { d: '1', p: '16³', col: '#64748b', bg: '#f1f5f9', x: 65 },
      { d: '6', p: '16²', col: '#059669', bg: '#ecfdf5', x: 185 },
      { d: '8', p: '16¹', col: '#2563eb', bg: '#eff6ff', x: 305 },
      { d: '7', p: '16⁰', col: '#d97706', bg: '#fffbeb', x: 425 },
    ].map((item) => (
      <g key={item.d}>
        <rect x={item.x} y="32" width="68" height="44" rx="8" fill={item.bg} stroke={item.col} strokeWidth="2" />
        <text x={item.x + 34} y="53" textAnchor="middle" fontSize="18" fontWeight="800" fill={item.col}>
          {item.d}
        </text>
        <text x={item.x + 34} y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
          goes w/ {item.p}
        </text>
      </g>
    ))}

    {/* Bottom scrambled row */}
    <rect x="26" y="108" width="112" height="42" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
    <text x="82" y="134" textAnchor="middle" fontSize="14" fontWeight="800" fill="#b45309">
      7 × 16^[ 0 ]
    </text>

    <rect x="152" y="108" width="112" height="42" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
    <text x="208" y="134" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1d4ed8">
      [ 8 ] × 16¹
    </text>

    <rect x="278" y="108" width="110" height="42" rx="8" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
    <text x="333" y="134" textAnchor="middle" fontSize="14" fontWeight="700" fill="#475569">
      1 × 16³ (given)
    </text>

    <rect x="402" y="108" width="112" height="42" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="458" y="134" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
      [ 6 ] × 16²
    </text>

    {/* Crossing lines connecting matching colors */}
    <path d="M 459 78 L 94 106" stroke="#d97706" strokeWidth="1.8" strokeDasharray="4 3" />
    <path d="M 339 78 L 208 106" stroke="#2563eb" strokeWidth="1.8" strokeDasharray="4 3" />
    <path d="M 219 78 L 448 106" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 3" />
  </svg>
);

export const WhiteboardQ07And08a: React.FC<{ variant: 'q07' | 'q08a' }> = ({ variant }) =>
  variant === 'q07' ? (
    <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
      <rect x="18" y="24" width="190" height="86" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
      <text x="113" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
        BINARY: 110₂ (4 | 2 | 1)
      </text>
      <text x="113" y="72" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1e293b">
        1(4) + 1(2) + 0(1)
      </text>
      <text x="113" y="96" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1d4ed8">
        = 6
      </text>

      <text x="226" y="74" fontSize="22" fontWeight="800" fill="#475569">×</text>

      <rect x="248" y="24" width="150" height="86" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
      <text x="323" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
        HEX: A₁₆
      </text>
      <text x="323" y="72" textAnchor="middle" fontSize="13" fill="#334155">
        First letter after 9
      </text>
      <text x="323" y="96" textAnchor="middle" fontSize="18" fontWeight="800" fill="#b45309">
        = 10
      </text>

      <text x="412" y="74" fontSize="22" fontWeight="800" fill="#475569">=</text>

      <rect x="434" y="34" width="88" height="66" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <text x="478" y="76" textAnchor="middle" fontSize="24" fontWeight="800" fill="#047857">
        60
      </text>
    </svg>
  ) : (
    <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
      <rect x="16" y="24" width="194" height="86" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
      <text x="113" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
        1101₂ (8 | 4 | 2 | 1)
      </text>
      <text x="113" y="72" textAnchor="middle" fontSize="14" fontWeight="600" fill="#1e293b">
        8 + 4 + 0 + 1
      </text>
      <text x="113" y="96" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1d4ed8">
        = 13
      </text>

      <text x="224" y="74" fontSize="22" fontWeight="800" fill="#475569">×</text>

      <rect x="242" y="24" width="154" height="86" rx="10" fill="#f5f3ff" stroke="#8b5cf6" strokeWidth="1.8" />
      <text x="319" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6d28d9">
        111₂ (4 | 2 | 1)
      </text>
      <text x="319" y="72" textAnchor="middle" fontSize="14" fontWeight="600" fill="#1e293b">
        4 + 2 + 1
      </text>
      <text x="319" y="96" textAnchor="middle" fontSize="18" fontWeight="800" fill="#6d28d9">
        = 7
      </text>

      <text x="410" y="74" fontSize="22" fontWeight="800" fill="#475569">=</text>

      <rect x="430" y="34" width="92" height="66" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <text x="476" y="76" textAnchor="middle" fontSize="24" fontWeight="800" fill="#047857">
        91
      </text>
    </svg>
  );

export const WhiteboardQ08b: React.FC = () => {
  const chunks = [
    { bits: '1101', sum: '8+4+1 = 13', hex: 'D', bg: '#eff6ff', stroke: '#3b82f6', txt: '#1d4ed8' },
    { bits: '1011', sum: '8+2+1 = 11', hex: 'B', bg: '#f5f3ff', stroke: '#8b5cf6', txt: '#6d28d9' },
    { bits: '1111', sum: '8+4+2+1 = 15', hex: 'F', bg: '#fffbeb', stroke: '#f59e0b', txt: '#b45309' },
    { bits: '0101', sum: '4+1 = 5', hex: '5', bg: '#ecfdf5', stroke: '#059669', txt: '#047857' },
  ];
  return (
    <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
        CHOP INTO 4-BIT CHUNKS (WEIGHTS 8-4-2-1) → SWAP 10..15 FOR A..F:
      </text>
      {chunks.map((c, idx) => {
        const x = 18 + idx * 129;
        return (
          <g key={c.bits}>
            <rect x={x} y="32" width="118" height="106" rx="10" fill={c.bg} stroke={c.stroke} strokeWidth="1.8" />
            <text x={x + 59} y="60" textAnchor="middle" fontSize="20" fontWeight="800" fontFamily="monospace" fill="#0f172a">
              {c.bits}
            </text>
            <text x={x + 59} y="80" textAnchor="middle" fontSize="11" fill="#475569">
              {c.sum}
            </text>
            <line x1={x + 24} y1="90" x2={x + 94} y2="90" stroke={c.stroke} strokeOpacity="0.4" />
            <text x={x + 59} y="124" textAnchor="middle" fontSize="28" fontWeight="800" fill={c.txt}>
              {c.hex}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const WhiteboardQ09: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      READ LAST COLUMN TOP-TO-BOTTOM → ALIGN UNDER POWERS OF 2:
    </text>
    {/* Row list highlighted */}
    <rect x="16" y="34" width="218" height="106" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <text x="125" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
      Rows 1..4 (all 0) • Row 5 (1) • Row 6 (0) • Row 7 (1) • Row 8 (0)
    </text>
    <rect x="30" y="68" width="190" height="36" rx="8" fill="#eff6ff" stroke="#3b82f6" />
    <text x="125" y="92" textAnchor="middle" fontSize="18" fontWeight="800" fontFamily="monospace" fill="#1d4ed8">
      0 0 0 0 1 0 1 0
    </text>
    <text x="125" y="124" textAnchor="middle" fontSize="11" fill="#64748b">
      Only A=1, C=0 rows survive!
    </text>

    <path d="M 242 86 L 272 86" stroke="#059669" strokeWidth="2.5" />
    <polygon points="270,81 280,86 270,91" fill="#059669" />

    <rect x="286" y="34" width="236" height="106" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="404" y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
      Binary 1010₂ → Decimal:
    </text>
    <text x="404" y="84" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">
      1(8) + 0(4) + 1(2) + 0(1)
    </text>
    <text x="404" y="120" textAnchor="middle" fontSize="26" fontWeight="800" fill="#047857">
      = 10
    </text>
  </svg>
);

export const WhiteboardQ11: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      A ∪ B = ANY CELL WITH AT LEAST ONE "YES" (ONLY 132 IS OUTSIDE!):
    </text>
    {/* Mini 2x2 highlighted cells */}
    <rect x="24" y="36" width="96" height="44" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
    <text x="72" y="54" textAnchor="middle" fontSize="10" fill="#065f46">Both Yes</text>
    <text x="72" y="72" textAnchor="middle" fontSize="16" fontWeight="800" fill="#047857">156 ✓</text>

    <rect x="128" y="36" width="96" height="44" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
    <text x="176" y="54" textAnchor="middle" fontSize="10" fill="#065f46">DNA Yes</text>
    <text x="176" y="72" textAnchor="middle" fontSize="16" fontWeight="800" fill="#047857">7 ✓</text>

    <rect x="24" y="88" width="96" height="44" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
    <text x="72" y="106" textAnchor="middle" fontSize="10" fill="#065f46">Toxin Yes</text>
    <text x="72" y="124" textAnchor="middle" fontSize="16" fontWeight="800" fill="#047857">5 ✓</text>

    <rect x="128" y="88" width="96" height="44" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeDasharray="3 2" />
    <text x="176" y="106" textAnchor="middle" fontSize="10" fill="#94a3b8">Neither</text>
    <text x="176" y="124" textAnchor="middle" fontSize="15" fontWeight="700" fill="#94a3b8">132 ✗</text>

    <path d="M 234 86 L 266 86" stroke="#059669" strokeWidth="2.5" />
    <polygon points="264,81 274,86 264,91" fill="#059669" />

    <rect x="280" y="36" width="242" height="98" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="401" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">
      300 − 132 = 168
    </text>
    <text x="401" y="80" textAnchor="middle" fontSize="12" fill="#334155">
      or 156 + 7 + 5 = 168
    </text>
    <text x="401" y="116" textAnchor="middle" fontSize="26" fontWeight="800" fill="#047857">
      |A ∪ B| = 168
    </text>
  </svg>
);

export const WhiteboardQ12: React.FC = () => (
  <svg viewBox="0 0 540 145" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="22" width="160" height="102" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="94" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">
      Size of A (includes B!)
    </text>
    <text x="94" y="68" textAnchor="middle" fontSize="12" fill="#334155">4 inside B + 10 ring</text>
    <text x="94" y="102" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1d4ed8">
      |A| = 14
    </text>

    <text x="190" y="80" fontSize="22" fontWeight="800" fill="#475569">×</text>

    <rect x="210" y="22" width="170" height="102" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="295" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">
      Size of (B ∪ C)
    </text>
    <text x="295" y="68" textAnchor="middle" fontSize="12" fill="#334155">4 in B + 3 in C</text>
    <text x="295" y="102" textAnchor="middle" fontSize="22" fontWeight="800" fill="#b45309">
      |B ∪ C| = 7
    </text>

    <text x="394" y="80" fontSize="22" fontWeight="800" fill="#475569">=</text>

    <rect x="414" y="34" width="110" height="78" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="469" y="84" textAnchor="middle" fontSize="26" fontWeight="800" fill="#047857">
      98
    </text>
  </svg>
);

export const WhiteboardQ13: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      TAKE CIRCLES A + B, THEN ERASE EVERYTHING TOUCHING C:
    </text>
    <g transform="translate(26, 22)">
      <circle cx="70" cy="48" r="36" fill="rgba(16,185,129,0.25)" stroke="#059669" strokeWidth="2" />
      <circle cx="116" cy="48" r="36" fill="rgba(16,185,129,0.25)" stroke="#059669" strokeWidth="2" />
      <circle cx="93" cy="84" r="36" fill="rgba(239,68,68,0.22)" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 2" />
      <text x="50" y="45" fontSize="12" fontWeight="800" fill="#047857">a, e</text>
      <text x="89" y="42" fontSize="12" fontWeight="800" fill="#047857">b</text>
      <text x="122" y="45" fontSize="12" fontWeight="800" fill="#047857">c,d,f</text>
      <text x="93" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b91c1c">C erased!</text>
    </g>

    <path d="M 218 84 L 250 84" stroke="#059669" strokeWidth="2.5" />
    <polygon points="248,79 258,84 248,89" fill="#059669" />

    <rect x="266" y="34" width="256" height="98" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="394" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
      Letters remaining outside circle C:
    </text>
    <text x="394" y="84" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">
      {`{ a, e, b, c, d, f }`}
    </text>
    <text x="394" y="114" textAnchor="middle" fontSize="18" fontWeight="800" fill="#047857">
      Count = 6 letters
    </text>
  </svg>
);

export const WhiteboardQ14a: React.FC = () => (
  <svg viewBox="0 0 540 130" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      5 SLOTS, REPEATS ALLOWED (DIGITS 0–9 = 10 CHOICES EACH):
    </text>
    {[1, 2, 3, 4, 5].map((slot, i) => {
      const x = 16 + i * 74;
      return (
        <g key={slot}>
          <rect x={x} y="36" width="54" height="54" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <text x={x + 27} y="66" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1d4ed8">10</text>
          <text x={x + 27} y="106" textAnchor="middle" fontSize="10" fill="#64748b">Slot {slot}</text>
          {i < 4 && (
            <text x={x + 64} y="68" textAnchor="middle" fontSize="16" fontWeight="800" fill="#64748b">×</text>
          )}
        </g>
      );
    })}
    <text x="382" y="68" fontSize="18" fontWeight="800" fill="#475569">=</text>
    <rect x="400" y="34" width="124" height="58" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="462" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">10⁵ =</text>
    <text x="462" y="82" textAnchor="middle" fontSize="19" fontWeight="800" fill="#047857">100,000</text>
  </svg>
);

export const WhiteboardQ16: React.FC = () => {
  const gates = [
    { name: 'Validation 1', fail: '0.2 × 0.3 = 0.06', pass: '0.94', x: 16 },
    { name: 'Validation 2', fail: '0.1 × 0.05 = 0.005', pass: '0.995', x: 190 },
    { name: 'Validation 3', fail: '0.45 × 0.35 = 0.1575', pass: '0.8425', x: 364 },
  ];
  return (
    <svg viewBox="0 0 540 160" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
        1 MINUS BOTH FAIL INSIDE EACH GATE → THEN MULTIPLY ALL 3 GATES:
      </text>
      {gates.map((g, i) => (
        <g key={g.name}>
          <rect x={g.x} y="32" width="156" height="74" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
          <text x={g.x + 78} y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">{g.name}</text>
          <text x={g.x + 78} y="68" textAnchor="middle" fontSize="10" fill="#b91c1c">Both fail: {g.fail}</text>
          <text x={g.x + 78} y="92" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
            Pass = {g.pass}
          </text>
          {i < 2 && <text x={g.x + 165} y="74" textAnchor="middle" fontSize="16" fontWeight="800" fill="#475569">×</text>}
        </g>
      ))}
      <rect x="76" y="116" width="388" height="34" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="270" y="138" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">
        0.94 × 0.995 × 0.8425 = 0.78799... ≈ 0.79  →  Type 79
      </text>
    </svg>
  );
};

export const WhiteboardQ14b: React.FC = () => (
  <svg viewBox="0 0 540 150" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      PICTURE 100 STUDENTS SPLIT BY PRO1:
    </text>
    {/* Two horizontal split bars */}
    <rect x="18" y="34" width="144" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
    <text x="90" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">30 got 12 in PRO1</text>
    <text x="90" y="76" textAnchor="middle" fontSize="11" fill="#1e3a8a">40% of 30 = 12 in MSE</text>

    <rect x="172" y="34" width="218" height="58" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
    <text x="281" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      70 did NOT get 12 in PRO1
    </text>
    <text x="281" y="76" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">
      30 − 12 = 18 in MSE!
    </text>

    <path d="M 396 64 L 418 64" stroke="#059669" strokeWidth="2.5" />
    <polygon points="416,59 426,64 416,69" fill="#059669" />

    <rect x="430" y="32" width="96" height="66" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="478" y="58" textAnchor="middle" fontSize="15" fontWeight="800" fill="#047857">18 / 70</text>
    <text x="478" y="80" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065f46">≈ 0.26 (26)</text>

    <text x="270" y="122" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
      Notice 12 + 18 = 30 total MSE-12 students, and 18 sit inside the 70 group!
    </text>
  </svg>
);

export const WhiteboardQ15: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#dc2626">
      FLIP "NO ISSUES" → "HAS ISSUES" BEFORE MULTIPLYING!
    </text>
    <rect x="16" y="36" width="232" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
    <text x="132" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      70% Doctor (25% no issues → 75% YES)
    </text>
    <text x="132" y="76" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
      0.70 × 0.75 = 0.525
    </text>

    <rect x="16" y="96" width="232" height="50" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
    <text x="132" y="116" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      30% Other (5% no issues → 95% YES)
    </text>
    <text x="132" y="136" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
      0.30 × 0.95 = 0.285
    </text>

    <path d="M 254 62 L 310 84" stroke="#059669" strokeWidth="2.2" />
    <path d="M 254 120 L 310 96" stroke="#059669" strokeWidth="2.2" />

    <rect x="316" y="48" width="206" height="84" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="419" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
      Add both branches:
    </text>
    <text x="419" y="94" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      0.525 + 0.285 = 0.81
    </text>
    <text x="419" y="118" textAnchor="middle" fontSize="15" fontWeight="800" fill="#047857">
      WiseFlow box: 81
    </text>
  </svg>
);

export const WhiteboardQ18: React.FC = () => (
  <svg viewBox="0 0 540 140" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      "GIVEN NO DNA DEFECTS" → ZOOM ONLY INTO ROW 2 (CROSS OUT ROW 1!):
    </text>
    <rect x="18" y="34" width="276" height="36" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeDasharray="3 2" />
    <text x="156" y="57" textAnchor="middle" fontSize="12" fill="#94a3b8">
      Row 1 (DNA Yes): 156 | 7 | 163  ← IGNORE
    </text>

    <rect x="18" y="78" width="276" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.2" />
    <text x="86" y="105" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">Row 2 (No DNA):</text>
    <circle cx="152" cy="100" r="14" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
    <text x="152" y="105" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">5</text>
    <text x="200" y="105" textAnchor="middle" fontSize="13" fill="#64748b">132</text>
    <circle cx="258" cy="100" r="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
    <text x="258" y="105" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">137</text>

    <path d="M 302 98 L 332 98" stroke="#059669" strokeWidth="2.5" />
    <polygon points="330,93 340,98 330,103" fill="#059669" />

    <rect x="346" y="42" width="178" height="82" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="435" y="66" textAnchor="middle" fontSize="15" fontWeight="800" fill="#047857">
      5 / 137 ≈ 0.0365
    </text>
    <text x="435" y="90" textAnchor="middle" fontSize="12" fill="#334155">3 decimals → 0.036</text>
    <text x="435" y="112" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065f46">
      After 0,0 type: 36
    </text>
  </svg>
);
