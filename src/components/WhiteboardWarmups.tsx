import React from 'react';

export const WhiteboardW04a: React.FC = () => (
  <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
    <rect x="16" y="22" width="174" height="92" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="103" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">ORDER IGNORED?</text>
    <text x="103" y="68" textAnchor="middle" fontSize="12" fill="#334155">Just a 3-kid group!</text>
    <text x="103" y="94" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1d4ed8">Use C(15, 3)</text>

    <path d="M 198 68 L 226 68" stroke="#059669" strokeWidth="2.5" />
    <polygon points="224,63 234,68 224,73" fill="#059669" />

    <rect x="240" y="22" width="284" height="92" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="382" y="47" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
      (15 × 14 × 13) ÷ (3 × 2 × 1)
    </text>
    <text x="382" y="72" textAnchor="middle" fontSize="12" fill="#334155">= 2730 ÷ 6</text>
    <text x="382" y="98" textAnchor="middle" fontSize="20" fontWeight="800" fill="#047857">= 455 groups</text>
  </svg>
);

export const WhiteboardW04b: React.FC = () => (
  <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="22" width="246" height="92" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="137" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">ALL 6 WINNING PAIRS (SUM = 7):</text>
    <text x="137" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">(1,6)  (2,5)  (3,4)</text>
    <text x="137" y="94" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">(4,3)  (5,2)  (6,1)</text>

    <path d="M 268 68 L 296 68" stroke="#059669" strokeWidth="2.5" />
    <polygon points="294,63 304,68 294,73" fill="#059669" />

    <rect x="310" y="22" width="214" height="92" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="417" y="48" textAnchor="middle" fontSize="12" fill="#065f46">Out of 6 × 6 = 36 total rolls:</text>
    <text x="417" y="88" textAnchor="middle" fontSize="22" fontWeight="800" fill="#047857">6 / 36 = 1 / 6</text>
  </svg>
);

export const WhiteboardW05a: React.FC = () => (
  <svg viewBox="0 0 540 145" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="18" fontSize="11" fontWeight="800" fill="#475569">
      PICTURE 1,000 PEOPLE TESTED:
    </text>
    <rect x="14" y="28" width="186" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" />
    <text x="107" y="47" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">20 Sick (2%)</text>
    <text x="107" y="65" textAnchor="middle" fontSize="11" fill="#1e3a8a">90% test + → 18 true +</text>

    <rect x="14" y="84" width="186" height="46" rx="8" fill="#fef3c7" stroke="#d97706" />
    <text x="107" y="103" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">980 Healthy (98%)</text>
    <text x="107" y="121" textAnchor="middle" fontSize="11" fill="#92400e">5% false + → 49 false +</text>

    <path d="M 208 50 L 256 76" stroke="#2563eb" strokeWidth="2" />
    <path d="M 208 106 L 256 84" stroke="#d97706" strokeWidth="2" />

    <rect x="262" y="34" width="262" height="90" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
    <text x="393" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
      Total positive tests = 18 + 49 = 67
    </text>
    <text x="393" y="86" textAnchor="middle" fontSize="18" fontWeight="800" fill="#047857">
      Sick | +  =  18 / 67 ≈ 0.2687
    </text>
    <text x="393" y="110" textAnchor="middle" fontSize="10.5" fill="#334155">
      Notice why false alarms dominate rare conditions!
    </text>
  </svg>
);

export const WhiteboardW07a: React.FC = () => (
  <svg viewBox="0 0 540 130" className="w-full max-w-xl mx-auto block select-none">
    <rect x="18" y="22" width="186" height="86" rx="9" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.8" />
    <text x="111" y="45" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#475569">1 -2  4 | 3</text>
    <text x="111" y="65" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#475569">0  1 -1 | 2</text>
    <text x="111" y="88" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="800" fill="#dc2626">
      0  0  0 | 5  ← !
    </text>

    <path d="M 212 65 L 244 65" stroke="#dc2626" strokeWidth="2.5" />
    <polygon points="242,60 252,65 242,70" fill="#dc2626" />

    <rect x="258" y="22" width="264" height="86" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" />
    <text x="390" y="54" textAnchor="middle" fontSize="15" fontWeight="800" fill="#b91c1c">
      Row 3 literally says: 0 = 5
    </text>
    <text x="390" y="82" textAnchor="middle" fontSize="15" fontWeight="800" fill="#dc2626">
      Impossible → NO SOLUTION
    </text>
  </svg>
);

export const WhiteboardW08a: React.FC = () => (
  <svg viewBox="0 0 540 130" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="22" width="166" height="86" rx="9" fill="#eff6ff" stroke="#3b82f6" />
    <text x="97" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">SCALE 2v₁</text>
    <text x="97" y="66" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      [2, -4, 8]ᵀ
    </text>

    <text x="194" y="70" fontSize="20" fontWeight="800" fill="#475569">+</text>

    <rect x="214" y="22" width="166" height="86" rx="9" fill="#fffbeb" stroke="#f59e0b" />
    <text x="297" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">SCALE 3v₂</text>
    <text x="297" y="66" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="700" fill="#0f172a">
      [9, 0, 6]ᵀ
    </text>

    <text x="392" y="70" fontSize="20" fontWeight="800" fill="#475569">=</text>

    <rect x="410" y="22" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="468" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">ADD ROWS</text>
    <text x="468" y="74" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="800" fill="#047857">
      [11, -4, 14]ᵀ
    </text>
  </svg>
);

export const WhiteboardW10a: React.FC = () => (
  <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
    <rect x="14" y="24" width="162" height="86" rx="9" fill="#fffbeb" stroke="#f59e0b" />
    <text x="95" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">1. PLUG IN x = 2</text>
    <text x="95" y="74" textAnchor="middle" fontSize="15" fontWeight="800" fill="#b91c1c">0 / 0 (keep going!)</text>

    <path d="M 182 66 L 204 66" stroke="#2563eb" strokeWidth="2.2" />

    <rect x="208" y="24" width="174" height="86" rx="9" fill="#eff6ff" stroke="#3b82f6" />
    <text x="295" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">2. FACTOR &amp; CANCEL</text>
    <text x="295" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">(x−2) / [(x−2)(x−1)]</text>
    <text x="295" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">= 1 / (x − 1)</text>

    <path d="M 388 66 L 410 66" stroke="#059669" strokeWidth="2.2" />

    <rect x="414" y="24" width="112" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="470" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">PLUG x=2:</text>
    <text x="470" y="84" textAnchor="middle" fontSize="20" fontWeight="800" fill="#047857">1 / 1 = 1</text>
  </svg>
);

export const WhiteboardW11a: React.FC = () => (
  <svg viewBox="0 0 540 135" className="w-full max-w-xl mx-auto block select-none">
    <rect x="16" y="24" width="166" height="86" rx="9" fill="#eff6ff" stroke="#3b82f6" />
    <text x="99" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8">1. FLAT SLOPE f&apos;(x)=0</text>
    <text x="99" y="71" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">6 − 2x = 0</text>
    <text x="99" y="95" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1d4ed8">x = 3</text>

    <path d="M 188 66 L 218 66" stroke="#059669" strokeWidth="2.2" />

    <rect x="224" y="24" width="300" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
    <text x="374" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
      2. SECOND DERIVATIVE f&apos;&apos;(x) = −2 &lt; 0
    </text>
    <text x="374" y="73" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
      Negative curvature → Hilltop shape ∩
    </text>
    <text x="374" y="97" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
      Local Maximum at x = 3 (f = 9)
    </text>
  </svg>
);
