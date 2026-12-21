import React from 'react';

export const WhiteboardP36Q04: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      CHECK BOTH MACHINES IN h(g(x)): INNER g(x) FIRST, THEN OUTER h(g(x))!
    </text>

    {/* Checkpoint 1: Inner g */}
    <rect x="14" y="32" width="166" height="82" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="97" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      1. INNER g(x) = x/(x − 4)
    </text>
    <text x="97" y="75" textAnchor="middle" fontSize="12" fill="#334155">Bottom ≠ 0:</text>
    <text x="97" y="99" textAnchor="middle" fontSize="15" fontWeight="800" fill="#dc2626">x ≠ 4</text>

    {/* Checkpoint 2: Outer h(g(x)) */}
    <rect x="192" y="32" width="204" height="82" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="294" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      2. OUTER h = 1/(g(x) + 5)
    </text>
    <text x="294" y="73" textAnchor="middle" fontSize="11.5" fill="#0f172a">
      x/(x−4) + 5 = 0 → x + 5x − 20 = 0
    </text>
    <text x="294" y="99" textAnchor="middle" fontSize="14" fontWeight="800" fill="#b45309">
      6x = 20 → x ≠ 10/3
    </text>

    {/* Final Answer */}
    <rect x="408" y="32" width="118" height="82" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="467" y="55" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      DOMAIN SKIPS:
    </text>
    <text x="467" y="81" textAnchor="middle" fontSize="15" fontWeight="800" fill="#047857">
      {'{ 10/3, 4 }'}
    </text>
    <text x="467" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
      Boxes: 10, 3, 4
    </text>

    <rect x="14" y="124" width="512" height="30" rx="7" fill="#fef2f2" stroke="#fca5a5" />
    <text x="270" y="143" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">
      Watch Out: Don&apos;t simplify h(g(x)) and lose x ≠ 4 — inner g(4) breaks before reaching h!
    </text>
  </svg>
);

export const WhiteboardP36Q09: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      MIXED-ROLE COMMITTEE: NAMED ROLES (ORDER MATTERS) × REMAINING SEATS (NO ORDER):
    </text>

    <rect x="14" y="34" width="210" height="76" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="119" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      3 NAMED TITLES (Chair, Vice, Sec)
    </text>
    <text x="119" y="77" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      15 × 14 × 13
    </text>
    <text x="119" y="99" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">
      = 2,730 ways
    </text>

    <text x="236" y="78" fontSize="20" fontWeight="800" fill="#475569">×</text>

    <rect x="252" y="34" width="150" height="76" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="327" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      2 IDENTICAL SEATS
    </text>
    <text x="327" y="76" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      C(12, 2) = (12×11)/2
    </text>
    <text x="327" y="99" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">
      = 66 ways
    </text>

    <text x="412" y="78" fontSize="20" fontWeight="800" fill="#475569">=</text>

    <rect x="428" y="34" width="98" height="76" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="477" y="58" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      TOTAL
    </text>
    <text x="477" y="88" textAnchor="middle" fontSize="17" fontWeight="800" fill="#047857">
      180,180
    </text>

    <text x="270" y="136" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
      3 titles picked → 15 − 3 = 12 candidates remain for C(12, 2). Divide by 2! only for identical seats!
    </text>
  </svg>
);

export const WhiteboardP36Q15: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      BAYES TABLE-OF-1,000 TRICK: ZOOM ONLY INTO EMAILS CONTAINING &quot;FREE&quot;!
    </text>

    <rect x="14" y="32" width="212" height="48" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="120" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      750 Valid (75%) × 4% &quot;free&quot;
    </text>
    <text x="120" y="70" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">
      = 30 valid &quot;free&quot; emails
    </text>

    <rect x="14" y="90" width="212" height="48" rx="9" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="120" y="110" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      250 Spam (25%) × 50% &quot;free&quot;
    </text>
    <text x="120" y="128" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
      = 125 spam &quot;free&quot; emails
    </text>

    <path d="M 234 56 L 272 80" stroke="#2563eb" strokeWidth="2.2" />
    <path d="M 234 114 L 272 92" stroke="#d97706" strokeWidth="2.2" />

    <rect x="278" y="34" width="248" height="104" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="402" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
      Total &quot;free&quot; emails = 30 + 125 = 155
    </text>
    <text x="402" y="85" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">
      P(Valid | &quot;free&quot;) = 30 / 155 = 6 / 31
    </text>
    <text x="402" y="112" textAnchor="middle" fontSize="16" fontWeight="800" fill="#047857">
      ≈ 0.1935 → Type 19
    </text>
  </svg>
);

export const WhiteboardP36Q16: React.FC = () => (
  <svg viewBox="0 0 540 160" className="w-full max-w-xl mx-auto block select-none">
    {/* Mini Graph Focus */}
    <rect x="14" y="16" width="160" height="128" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
    <line x1="24" y1="74" x2="164" y2="74" stroke="#475569" strokeWidth="1.5" />
    <line x1="58" y1="26" x2="58" y2="132" stroke="#475569" strokeWidth="1.5" />
    <path d="M 48 130 Q 62 78 158 50" fill="none" stroke="#be123c" strokeWidth="2.4" />
    <circle cx="102" cy="74" r="5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
    <rect x="78" y="83" width="50" height="20" rx="5" fill="#fee2e2" stroke="#dc2626" />
    <text x="103" y="97" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b91c1c">
      (2, 0)
    </text>
    <text x="94" y="136" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
      Crosses y = 0 at x = 2!
    </text>

    <path d="M 180 80 L 208 80" stroke="#2563eb" strokeWidth="2.5" />
    <polygon points="206,75 216,80 206,85" fill="#2563eb" />

    <rect x="220" y="22" width="160" height="116" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="300" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      RULE: log(1) = 0
    </text>
    <text x="300" y="67" textAnchor="middle" fontSize="12" fill="#1e293b">
      Plug x = 2 inside:
    </text>
    <text x="300" y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      (3·2 + 2) / □ = 1
    </text>
    <text x="300" y="116" textAnchor="middle" fontSize="14" fontWeight="800" fill="#2563eb">
      8 / □ = 1
    </text>

    <path d="M 386 80 L 414 80" stroke="#059669" strokeWidth="2.5" />
    <polygon points="412,75 422,80 412,85" fill="#059669" />

    <rect x="426" y="40" width="100" height="80" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="476" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">
      MISSING BOX
    </text>
    <text x="476" y="100" textAnchor="middle" fontSize="28" fontWeight="800" fill="#047857">
      □ = 8
    </text>
  </svg>
);

export const WhiteboardP36Q20: React.FC = () => (
  <svg viewBox="0 0 540 145" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      COMMON DENOMINATOR = (a − b)(a + b) = a² − b², THEN CANCEL +b AND −b:
    </text>

    <rect x="14" y="34" width="184" height="88" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="106" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      1. SCALE BOTH FRACTIONS
    </text>
    <text x="106" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      (a + b)/(a²−b²) + (a − b)/(a²−b²)
    </text>
    <text x="106" y="104" textAnchor="middle" fontSize="11" fill="#334155">
      Same bottom: a² − b²
    </text>

    <path d="M 204 78 L 226 78" stroke="#d97706" strokeWidth="2.2" />

    <rect x="230" y="34" width="146" height="88" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="303" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      2. ADD TOPS
    </text>
    <text x="303" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      a + b + a − b = 2a
    </text>
    <text x="303" y="104" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">
      = 2a / (a² − b²)
    </text>

    <path d="M 382 78 L 404 78" stroke="#059669" strokeWidth="2.2" />

    <rect x="408" y="34" width="118" height="88" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="467" y="56" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      MATCH TEMPLATE:
    </text>
    <text x="467" y="79" textAnchor="middle" fontSize="12" fill="#0f172a">
      [a/(a²−b²)] · □
    </text>
    <text x="467" y="107" textAnchor="middle" fontSize="22" fontWeight="800" fill="#047857">
      □ = 2
    </text>
  </svg>
);

export const WhiteboardP36Q21: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      MIXED-BASE ADDITION: CONVERT BOTH TO DECIMAL FIRST → ADD → CONVERT BACK TO BINARY!
    </text>

    <rect x="14" y="32" width="154" height="62" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="91" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">2A₁₆ (A = 10)</text>
    <text x="91" y="78" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
      2(16) + 10 = 42
    </text>

    <text x="179" y="70" fontSize="20" fontWeight="800" fill="#475569">+</text>

    <rect x="194" y="32" width="166" height="62" rx="9" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="277" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">11010₂ (16|8|4|2|1)</text>
    <text x="277" y="78" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
      16 + 8 + 2 = 26
    </text>

    <text x="371" y="70" fontSize="20" fontWeight="800" fill="#475569">=</text>

    <rect x="386" y="32" width="140" height="62" rx="9" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <text x="456" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">DECIMAL SUM</text>
    <text x="456" y="79" textAnchor="middle" fontSize="17" fontWeight="800" fill="#047857">
      42 + 26 = 68
    </text>

    <rect x="14" y="106" width="512" height="46" rx="9" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="270" y="125" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">
      68 = 64 + 4 (weights 64 | 32 | 16 | 8 | 4 | 2 | 1)
    </text>
    <text x="270" y="144" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="monospace" fill="#047857">
      1 0 0 0 1 0 0₂  →  1000100
    </text>
  </svg>
);

export const WhiteboardP36Q23: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#dc2626">
      HEX ADDITION CARRY RULE: CARRY +1 WHENEVER A COLUMN REACHES 16 (NOT 10)!
    </text>

    <rect x="14" y="32" width="196" height="108" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="112" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      ALIGN BY PLACE VALUE:
    </text>
    <text x="112" y="70" textAnchor="middle" fontSize="11" fontWeight="800" fill="#d97706">
      carry:    +1
    </text>
    <text x="112" y="90" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="800" fill="#0f172a">
      {'  1   2   A'}
    </text>
    <text x="112" y="110" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="800" fill="#0f172a">
      {'+ 0   3   7'}
    </text>
    <line x1="42" y1="117" x2="182" y2="117" stroke="#475569" strokeWidth="1.5" />
    <text x="112" y="133" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="800" fill="#047857">
      {'  1   6   1'}
    </text>

    <rect x="224" y="32" width="184" height="108" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="316" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      COLUMN BY COLUMN:
    </text>
    <text x="236" y="74" fontSize="11.5" fontWeight="700" fill="#0f172a">
      1s: A+7 = 10+7 = 17 = 16+1
    </text>
    <text x="236" y="92" fontSize="11.5" fontWeight="800" fill="#b45309">
      → write 1, carry +1!
    </text>
    <text x="236" y="112" fontSize="11.5" fontWeight="700" fill="#0f172a">
      16s: 2 + 3 + 1(carry) = 6
    </text>
    <text x="236" y="130" fontSize="11.5" fontWeight="700" fill="#0f172a">
      256s: 1 + 0 = 1
    </text>

    <rect x="420" y="42" width="106" height="88" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="473" y="68" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      HEX SUM
    </text>
    <text x="473" y="102" textAnchor="middle" fontSize="24" fontWeight="800" fill="#047857">
      161₁₆
    </text>
  </svg>
);

export const WhiteboardP36Q28: React.FC = () => {
  const lower = [120, 150, 180, 200, 220];
  const upper = [280, 300, 350, 400, 1200];
  return (
    <svg viewBox="0 0 540 175" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="19" fontSize="11" fontWeight="800" fill="#475569">
        ODD n = 11: EXCLUDE MIDDLE #6 (250) BEFORE SPLITTING INTO 5 + 5!
      </text>

      {/* Lower 5 */}
      <rect x="14" y="30" width="212" height="58" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.6" />
      <text x="120" y="46" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">LOWER 5</text>
      {lower.map((n, i) => (
        <g key={n}>
          {i === 2 && <circle cx={38 + i * 41} cy="67" r="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />}
          <text
            x={38 + i * 41}
            y="72"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight={i === 2 ? '800' : '600'}
            fill={i === 2 ? '#1d4ed8' : '#334155'}
          >
            {n}
          </text>
        </g>
      ))}
      <text x="120" y="103" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">Q₁ = 180</text>

      {/* Excluded median 250 */}
      <rect x="234" y="36" width="54" height="46" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x="261" y="54" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#b45309">SKIP</text>
      <text x="261" y="71" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">250</text>

      {/* Upper 5 */}
      <rect x="296" y="30" width="230" height="58" rx="9" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
      <text x="411" y="46" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">UPPER 5</text>
      {upper.map((n, i) => (
        <g key={n}>
          {i === 2 && <circle cx={321 + i * 44} cy="67" r="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />}
          <text
            x={321 + i * 44}
            y="72"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight={i === 2 || i === 4 ? '800' : '600'}
            fill={i === 4 ? '#dc2626' : i === 2 ? '#b45309' : '#334155'}
          >
            {n}
          </text>
        </g>
      ))}
      <text x="411" y="103" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">Q₃ = 350</text>

      {/* Fences */}
      <rect x="14" y="114" width="512" height="50" rx="9" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="270" y="133" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">
        IQR = 350 − 180 = 170  |  Mild: 350 + 1.5(170) = 605  |  Extreme: 350 + 3(170) = 860
      </text>
      <text x="270" y="153" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#dc2626">
        1200 &gt; 860  →  EXTREME OUTLIER!
      </text>
    </svg>
  );
};

export const WhiteboardP36Q29: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      SYMPY MATH INDEXING STARTS AT 1 (c₂₁ = ROW 2, COL 1 — NOT 0-INDEXED!):
    </text>

    <rect x="14" y="32" width="166" height="96" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="97" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      (a) SIZE OF C = A·B
    </text>
    <text x="97" y="76" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      (3 × 3) · (3 × 2)
    </text>
    <text x="97" y="99" textAnchor="middle" fontSize="10.5" fill="#475569">Inner 3s match!</text>
    <text x="97" y="118" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
      Outer = 3 × 2
    </text>

    <rect x="192" y="32" width="194" height="96" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="289" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      (b) ROW 2 OF A · COL 1 OF B
    </text>
    <text x="289" y="75" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      Row 2 (A): [2, 0, 1]
    </text>
    <text x="289" y="95" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      Col 1 (B): [2, 0, 2]ᵀ
    </text>
    <text x="289" y="118" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">
      2(2) + 0(0) + 1(2)
    </text>

    <rect x="398" y="32" width="128" height="96" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="462" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
      1-INDEXED c₂₁
    </text>
    <text x="462" y="88" textAnchor="middle" fontSize="26" fontWeight="800" fill="#047857">
      c₂₁ = 6
    </text>
    <text x="462" y="112" textAnchor="middle" fontSize="10.5" fill="#065f46">
      (4 + 0 + 2 = 6)
    </text>
  </svg>
);

export const WhiteboardP64Q03: React.FC = () => (
  <svg viewBox="0 0 540 150" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      RANGE = POSSIBLE OUTPUTS y (DON&apos;T MIX UP WITH DOMAIN x ≠ 3!):
    </text>

    <rect x="14" y="32" width="184" height="86" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="106" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      1. LOOK AT FRACTION PART
    </text>
    <text x="106" y="78" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      3 / (−2x + 6)
    </text>
    <text x="106" y="102" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
      Top is 3 → NEVER = 0!
    </text>

    <path d="M 204 75 L 228 75" stroke="#d97706" strokeWidth="2.2" />

    <rect x="232" y="32" width="166" height="86" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="315" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      2. ADD +4 SHIFT
    </text>
    <text x="315" y="78" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
      (never 0) + 4 ≠ 4
    </text>
    <text x="315" y="102" textAnchor="middle" fontSize="11" fill="#334155">
      Horizontal asymptote y = 4
    </text>

    <path d="M 404 75 L 424 75" stroke="#059669" strokeWidth="2.2" />

    <rect x="428" y="32" width="98" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="477" y="54" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      RANGE
    </text>
    <text x="477" y="81" textAnchor="middle" fontSize="15" fontWeight="800" fill="#047857">
      ℝ \ {'{ 4 }'}
    </text>
    <text x="477" y="104" textAnchor="middle" fontSize="12" fontWeight="800" fill="#047857">
      Box: 4
    </text>
  </svg>
);

export const WhiteboardP64Q08a: React.FC = () => {
  const chunks = [
    { bits: '0101', note: 'pad 0 left!', sum: '4+1 = 5', hex: '5', bg: '#fffbeb', stroke: '#f59e0b', txt: '#b45309' },
    { bits: '0101', note: '8-4-2-1', sum: '4+1 = 5', hex: '5', bg: '#eff6ff', stroke: '#3b82f6', txt: '#1d4ed8' },
    { bits: '1101', note: '8-4-2-1', sum: '8+4+1 = 13', hex: 'D', bg: '#f5f3ff', stroke: '#8b5cf6', txt: '#6d28d9' },
    { bits: '0100', note: '8-4-2-1', sum: '4 = 4', hex: '4', bg: '#ecfdf5', stroke: '#059669', txt: '#047857' },
  ];
  return (
    <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="19" fontSize="11" fontWeight="800" fill="#dc2626">
        15 BITS! CHOP 4 FROM RIGHT → PAD 1 LEADING 0 ON THE LEFT (101 → 0101):
      </text>
      {chunks.map((c, idx) => {
        const x = 18 + idx * 129;
        return (
          <g key={idx}>
            <rect x={x} y="30" width="118" height="106" rx="10" fill={c.bg} stroke={c.stroke} strokeWidth="1.8" />
            <text x={x + 59} y="46" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={c.txt}>
              {c.note}
            </text>
            <text x={x + 59} y="68" textAnchor="middle" fontSize="19" fontWeight="800" fontFamily="monospace" fill="#0f172a">
              {c.bits}
            </text>
            <text x={x + 59} y="86" textAnchor="middle" fontSize="11" fill="#475569">
              {c.sum}
            </text>
            <line x1={x + 24} y1="94" x2={x + 94} y2="94" stroke={c.stroke} strokeOpacity="0.4" />
            <text x={x + 59} y="125" textAnchor="middle" fontSize="26" fontWeight="800" fill={c.txt}>
              {c.hex}
            </text>
          </g>
        );
      })}
      <text x="270" y="156" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">
        Hex Answer: 55D4₁₆ (type 55D4)
      </text>
    </svg>
  );
};

export const WhiteboardP64Q13: React.FC = () => (
  <svg viewBox="0 0 540 190" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="18" fontSize="11" fontWeight="800" fill="#475569">
      SOLVE THE 3×3 TABLE LIKE SUDOKU, THEN CHECK P(Grades | Rural) vs P(Grades):
    </text>

    {/* Mini 3x3 grid */}
    <rect x="14" y="28" width="268" height="114" rx="9" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.7" />
    <text x="92" y="45" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">Rural</text>
    <text x="144" y="45" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">Sub</text>
    <text x="196" y="45" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">Urban</text>
    <text x="250" y="45" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">Total</text>

    {[
      { label: 'Grades', vals: ['57', '87', '103', '247'], y: 66 },
      { label: 'Learn', vals: ['50', '42', '49', '141'], y: 88 },
      { label: 'Social', vals: ['42', '22', '26', '90'], y: 110 },
      { label: 'Total', vals: ['149', '151', '178', '478'], y: 132 },
    ].map((row, rIdx) => (
      <g key={row.label}>
        <text x="24" y={row.y} fontSize="10.5" fontWeight="800" fill={rIdx === 3 ? '#0f172a' : '#334155'}>
          {row.label}
        </text>
        <text x="92" y={row.y} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{row.vals[0]}</text>
        <text
          x="144"
          y={row.y}
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fill={rIdx === 2 ? '#047857' : '#0f172a'}
        >
          {row.vals[1]}
        </text>
        <text x="196" y={row.y} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{row.vals[2]}</text>
        <text x="250" y={row.y} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">{row.vals[3]}</text>
      </g>
    ))}

    {/* Right calculation boxes */}
    <rect x="294" y="28" width="232" height="114" rx="9" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <text x="410" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
      THE 3 PROBABILITIES (CELL 22):
    </text>
    <text x="308" y="71" fontSize="11.5" fontWeight="700" fill="#0f172a">
      (b) P(Sub ∩ Soc) = 22 / 478 ≈ 0.05
    </text>
    <text x="308" y="94" fontSize="11.5" fontWeight="700" fill="#0f172a">
      (c) P(Sub | Soc) = 22 / 90 ≈ 0.24
    </text>
    <text x="308" y="117" fontSize="11.5" fontWeight="700" fill="#0f172a">
      (d) P(Soc | Sub) = 22 / 151 ≈ 0.15
    </text>

    {/* Independence bar */}
    <rect x="14" y="150" width="512" height="30" rx="7" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
    <text x="270" y="170" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b45309">
      (e) P(Grades | Rural) = 57/149 ≈ 38.3% ≠ P(Grades) = 247/478 ≈ 51.7% → NOT Independent (Option A)
    </text>
  </svg>
);

export const WhiteboardP64Q20: React.FC = () => (
  <svg viewBox="0 0 540 160" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="19" fontSize="11" fontWeight="800" fill="#dc2626">
      PRECEDENCE TRAP: DO ∩ BEFORE ∪!  [(A ∪ B) ∩ C] ∪ [(A ∪ B̄) ∩ C]
    </text>

    <rect x="14" y="30" width="246" height="72" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="137" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      WHY IT COLLAPSES TO JUST C:
    </text>
    <text x="137" y="72" textAnchor="middle" fontSize="11.5" fill="#0f172a">
      Either B = 1 (left A∪B is 1) OR B̄ = 1 (right A∪B̄ is 1)!
    </text>
    <text x="137" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">
      Both require ∩ C → Output = C!
    </text>

    <rect x="272" y="30" width="254" height="72" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="399" y="51" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      COLUMN C TOP-TO-BOTTOM (8 ROWS):
    </text>
    <text x="399" y="76" textAnchor="middle" fontSize="18" fontFamily="monospace" fontWeight="800" fill="#0f172a">
      0 1 0 1 0 1 0 1
    </text>
    <text x="399" y="95" textAnchor="middle" fontSize="10.5" fill="#92400e">
      (rows 000, 001, 010, 011, 100, 101, 110, 111)
    </text>

    <rect x="14" y="112" width="512" height="36" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="270" y="135" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
      Binary 01010101₂ = 64 + 16 + 4 + 1 = 85
    </text>
  </svg>
);

export const WhiteboardP64Q27a: React.FC = () => (
  <svg viewBox="0 0 540 150" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
      BIGGEST DENOMINATOR = SMALLEST FRACTION OUTPUT! CHECK AT (0, 0) AND AT THE EDGE:
    </text>

    <rect x="14" y="32" width="186" height="86" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="107" y="53" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      1. MAX DENOM AT (0, 0)
    </text>
    <text x="107" y="75" textAnchor="middle" fontSize="12" fill="#0f172a">
      x² + 9y² ≥ 0 → smallest = 0
    </text>
    <text x="107" y="99" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#1d4ed8">
      Max √(81 − 0) = 9
    </text>

    <rect x="212" y="32" width="180" height="86" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="302" y="53" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      2. NEAR ELLIPSE EDGE
    </text>
    <text x="302" y="75" textAnchor="middle" fontSize="12" fill="#0f172a">
      81 − x² − 9y² → 0⁺
    </text>
    <text x="302" y="99" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">
      18 / (tiny⁺) → +∞
    </text>

    <rect x="404" y="32" width="122" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="465" y="53" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      MIN OUTPUT:
    </text>
    <text x="465" y="77" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
      18 / 9 = 2
    </text>
    <text x="465" y="102" textAnchor="middle" fontSize="15" fontWeight="800" fill="#047857">
      [ 2, ∞ )
    </text>
  </svg>
);

export const WhiteboardP64Q27b: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="20" fontSize="11" fontWeight="800" fill="#d97706">
      DON&apos;T SOLVE FOR X! USE THE DETERMINANT PRODUCT LAW: det(A)·det(X) = det(B)·det(C)
    </text>

    {[
      { name: 'det(A)', mat: '[2  0 ; 1  3]', calc: '2(3) − 0 = 6', x: 14, bg: '#eff6ff', st: '#3b82f6', col: '#1d4ed8' },
      { name: 'det(B)', mat: '[4  1 ; 0  2]', calc: '4(2) − 0 = 8', x: 146, bg: '#eff6ff', st: '#3b82f6', col: '#1d4ed8' },
      { name: 'det(C)', mat: '[3  0 ; 2  1]', calc: '3(1) − 0 = 3', x: 278, bg: '#fffbeb', st: '#f59e0b', col: '#b45309' },
    ].map((d) => (
      <g key={d.name}>
        <rect x={d.x} y="32" width="118" height="84" rx="10" fill={d.bg} stroke={d.st} strokeWidth="1.8" />
        <text x={d.x + 59} y="52" textAnchor="middle" fontSize="12" fontWeight="800" fill={d.col}>{d.name}</text>
        <text x={d.x + 59} y="75" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fill="#0f172a">{d.mat}</text>
        <text x={d.x + 59} y="101" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={d.col}>{d.calc}</text>
      </g>
    ))}

    <rect x="410" y="32" width="116" height="84" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="468" y="54" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      det(X) = B·C / A
    </text>
    <text x="468" y="77" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      (8 × 3) / 6
    </text>
    <text x="468" y="104" textAnchor="middle" fontSize="22" fontWeight="800" fill="#047857">
      = 4
    </text>

    <text x="270" y="140" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
      Works because det(PQ) = det(P)·det(Q) for any square matrices of the same size!
    </text>
  </svg>
);

export const WhiteboardP64Q29: React.FC = () => (
  <svg viewBox="0 0 540 160" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="19" fontSize="11" fontWeight="800" fill="#475569">
      3 VECTORS SPAN ℝ³ ⟺ 3×3 MATRIX DETERMINANT ≠ 0 (EXPAND ALONG ROW 1!):
    </text>

    <rect x="14" y="30" width="144" height="92" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="86" y="48" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1d4ed8">
      COLUMNS INTO M
    </text>
    <text x="86" y="70" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      1   0   −2
    </text>
    <text x="86" y="88" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      3  −6    3
    </text>
    <text x="86" y="106" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      0  −2  k−2
    </text>

    <path d="M 164 76 L 184 76" stroke="#d97706" strokeWidth="2.2" />

    <rect x="188" y="30" width="218" height="92" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="297" y="49" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      COFACTOR EXPANSION (ROW 1)
    </text>
    <text x="297" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
      1[−6(k−2) − 3(−2)] − 0 + (−2)[−6 − 0]
    </text>
    <text x="297" y="93" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
      = (−6k + 18) + 12
    </text>
    <text x="297" y="113" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#b45309">
      det(M) = 30 − 6k
    </text>

    <path d="M 412 76 L 430 76" stroke="#059669" strokeWidth="2.2" />

    <rect x="434" y="30" width="92" height="92" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="480" y="53" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      det(M) ≠ 0:
    </text>
    <text x="480" y="78" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
      30 − 6k ≠ 0
    </text>
    <text x="480" y="106" textAnchor="middle" fontSize="18" fontWeight="800" fill="#047857">
      k ≠ 5
    </text>

    <text x="270" y="146" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
      When k = 5, det(M) = 0 so the 3 vectors flatten onto a plane and fail to span ℝ³!
    </text>
  </svg>
);

export const WhiteboardP64Q30: React.FC = () => (
  <svg viewBox="0 0 540 160" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="19" fontSize="11" fontWeight="800" fill="#475569">
      SINGULAR ⟺ det(B) = 0! EXPAND ALONG COL 1 BECAUSE IT HAS A ZERO:
    </text>

    <rect x="14" y="30" width="142" height="94" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="85" y="48" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1d4ed8">
      MATRIX B (Col 1)
    </text>
    <text x="85" y="70" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      1   2    1
    </text>
    <text x="85" y="89" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      2   1    a
    </text>
    <text x="85" y="108" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      0   4  a+1
    </text>

    <rect x="168" y="30" width="242" height="94" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="289" y="49" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      COFACTOR ALONG COL 1 (+ − +)
    </text>
    <text x="289" y="71" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
      +1·[1(a+1) − 4a] − 2·[2(a+1) − 4(1)] + 0
    </text>
    <text x="289" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
      = (1 − 3a) − (4a − 4)
    </text>
    <text x="289" y="114" textAnchor="middle" fontSize="14" fontWeight="800" fill="#b45309">
      det(B) = 5 − 7a = 0
    </text>

    <rect x="422" y="30" width="104" height="94" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="474" y="53" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      SOLVE FOR a
    </text>
    <text x="474" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
      7a = 5
    </text>
    <text x="474" y="106" textAnchor="middle" fontSize="21" fontWeight="800" fill="#047857">
      a = 5 / 7
    </text>

    <text x="270" y="146" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
      Notice signs on −2·[2a + 2 − 4] = −2(2a − 2) = −4a + 4! Boxes: 5, 7
    </text>
  </svg>
);

export const WhiteboardP64Q32: React.FC = () => (
  <svg viewBox="0 0 540 160" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="19" fontSize="11" fontWeight="800" fill="#475569">
      CV = (s / x̄) × 100%  USING SAMPLE STD DEV (DIVIDE BY n − 1 = 14, NOT 15!):
    </text>

    <rect x="14" y="30" width="166" height="82" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="97" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">
      1. MEAN &amp; SQUARES
    </text>
    <text x="97" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
      n = 15, Sum = 75 → x̄ = 5
    </text>
    <text x="97" y="94" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1d4ed8">
      Σ(x − 5)² = 216
    </text>

    <rect x="192" y="30" width="174" height="82" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="279" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
      2. SAMPLE STD DEV (ddof=1)
    </text>
    <text x="279" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
      s² = 216 / 14 ≈ 15.42857
    </text>
    <text x="279" y="94" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">
      s = √(216/14) ≈ 3.927922
    </text>

    <rect x="378" y="30" width="148" height="82" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="452" y="50" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46">
      3. CV PERCENTAGE
    </text>
    <text x="452" y="71" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
      (3.927922 / 5) × 100
    </text>
    <text x="452" y="98" textAnchor="middle" fontSize="18" fontWeight="800" fill="#047857">
      78.5584
    </text>

    <rect x="14" y="122" width="512" height="28" rx="7" fill="#fef2f2" stroke="#fca5a5" />
    <text x="270" y="140" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b91c1c">
      Python Trap: Dividing by n = 15 (np.std default) gives 75.8947 — always divide by n − 1 = 14!
    </text>
  </svg>
);
