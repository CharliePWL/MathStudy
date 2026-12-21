import React, { useMemo } from 'react';
import { VisualDiagramId } from '../types';

interface VisualDiagramProps {
  id: VisualDiagramId;
}

const LogGraphDiagram: React.FC = () => {
  // Exact reproduction of f(x) = log10((2x + 1)/9) for x in [-2, 7], y in [-1.15, 1.15]
  const left = 48;
  const top = 20;
  const width = 378; // 9 units * 42 px
  const height = 228;
  const xMin = -2;
  const xScale = 42; // 42px per 1 x unit
  const yZero = 140; // y = 0 pixel line
  const yScale = 96; // 96px per 1 y unit

  const xToPx = (x: number) => left + (x - xMin) * xScale;
  const yToPx = (y: number) => yZero - y * yScale;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let x = -0.35; x <= 7.05; x += 0.05) {
      const arg = (2 * x + 1) / 9;
      if (arg <= 0) continue;
      const y = Math.log10(arg);
      const px = xToPx(x).toFixed(1);
      const py = yToPx(y).toFixed(1);
      pts.push(`${pts.length === 0 ? 'M' : 'L'}${px},${py}`);
    }
    return pts.join(' ');
  }, []);

  const minorXTicks = [-2, -1, 0, 1, 2, 3, 4, 5, 6, 7];
  const majorXTicks = [-2, 0, 2, 4, 6];
  const minorYTicks = [1, 0.75, 0.5, 0.25, 0, -0.25, -0.5, -0.75, -1];
  const majorYTicks = [1, 0.5, -0.5, -1];

  return (
    <div className="my-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-2xs">
      <div className="text-xs font-semibold text-slate-600 mb-2">
        Graph of <em>f(x)</em> (look at where the red curve crosses the horizontal <em>x</em>-axis):
      </div>
      <svg
        viewBox="0 0 460 270"
        className="w-full max-w-lg mx-auto block select-none"
        role="img"
        aria-label="Graph of logarithmic function f(x) crossing the x-axis at (4, 0) and the y-axis just above -1"
      >
        <defs>
          <clipPath id="q02-plot-clip">
            <rect x={left} y={top} width={width} height={height} />
          </clipPath>
        </defs>

        <rect x={left} y={top} width={width} height={height} fill="#fafafa" stroke="#cbd5e1" />

        {/* Minor vertical gridlines */}
        {minorXTicks.map((xv) => (
          <line
            key={`vx-${xv}`}
            x1={xToPx(xv)}
            y1={top}
            x2={xToPx(xv)}
            y2={top + height}
            stroke={xv === 0 ? '#475569' : majorXTicks.includes(xv) ? '#cbd5e1' : '#e2e8f0'}
            strokeWidth={xv === 0 ? 1.8 : 1}
          />
        ))}

        {/* Minor horizontal gridlines */}
        {minorYTicks.map((yv) => (
          <line
            key={`hy-${yv}`}
            x1={left}
            y1={yToPx(yv)}
            x2={left + width}
            y2={yToPx(yv)}
            stroke={yv === 0 ? '#475569' : majorYTicks.includes(yv) ? '#cbd5e1' : '#e2e8f0'}
            strokeWidth={yv === 0 ? 1.8 : 1}
          />
        ))}

        {/* X-axis tick numbers */}
        {majorXTicks.map((xv) => (
          <text
            key={`tx-${xv}`}
            x={xv === 0 ? xToPx(xv) - 8 : xToPx(xv)}
            y={yZero + 15}
            textAnchor="middle"
            fontSize="11"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fill="#475569"
          >
            {xv}
          </text>
        ))}

        {/* Y-axis tick numbers */}
        {majorYTicks.map((yv) => (
          <text
            key={`ty-${yv}`}
            x={xToPx(0) - 6}
            y={yToPx(yv) + 4}
            textAnchor="end"
            fontSize="11"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fill="#475569"
          >
            {yv}
          </text>
        ))}

        {/* Axis names */}
        <text x={left + width - 6} y={yZero - 6} fontSize="11" fontWeight="600" fill="#334155">
          x
        </text>
        <text x={xToPx(0) + 8} y={top + 14} fontSize="11" fontWeight="600" fill="#334155">
          y
        </text>

        {/* Red logarithmic curve */}
        <path
          d={curvePath}
          fill="none"
          stroke="#dc2626"
          strokeWidth="2.4"
          clipPath="url(#q02-plot-clip)"
        />
      </svg>
    </div>
  );
};

const NestedVennDiagram: React.FC = () => (
  <div className="my-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-2xs">
    <svg
      viewBox="0 0 440 220"
      className="w-full max-w-md mx-auto block select-none"
      role="img"
      aria-label="Venn diagram: Set B (1,2,3,4) inside Set A (1..14), and separate Set C (15,16,17)"
    >
      {/* Circle A */}
      <circle
        cx="145"
        cy="112"
        r="92"
        fill="rgba(99, 102, 241, 0.08)"
        stroke="#4f46e5"
        strokeWidth="2"
      />
      <text x="38" y="84" fontSize="16" fontWeight="700" fill="#312e81">
        A
      </text>

      {/* Circle B inside A */}
      <circle
        cx="134"
        cy="120"
        r="42"
        fill="rgba(16, 185, 129, 0.14)"
        stroke="#059669"
        strokeWidth="2"
      />
      <text x="128" y="72" fontSize="15" fontWeight="700" fill="#065f46">
        B
      </text>

      {/* Elements inside B */}
      <g fontSize="13" fontWeight="600" fill="#064e3b" textAnchor="middle">
        <text x="115" y="109">1</text>
        <text x="144" y="109">2</text>
        <text x="146" y="130">3</text>
        <text x="116" y="139">4</text>
      </g>

      {/* Elements in A outside B */}
      <g fontSize="13" fontWeight="500" fill="#1e293b" textAnchor="middle">
        <text x="100" y="50">5</text>
        <text x="168" y="48">6</text>
        <text x="190" y="96">7</text>
        <text x="215" y="96">8</text>
        <text x="205" y="120">9</text>
        <text x="214" y="148">10</text>
        <text x="180" y="150">11</text>
        <text x="142" y="186">12</text>
        <text x="106" y="176">13</text>
        <text x="72" y="120">14</text>
      </g>

      {/* Separate Circle C */}
      <circle
        cx="355"
        cy="118"
        r="42"
        fill="rgba(245, 158, 11, 0.12)"
        stroke="#d97706"
        strokeWidth="2"
      />
      <text x="380" y="70" fontSize="16" fontWeight="700" fill="#92400e">
        C
      </text>
      <g fontSize="13" fontWeight="600" fill="#78350f" textAnchor="middle">
        <text x="340" y="104">15</text>
        <text x="372" y="120">16</text>
        <text x="343" y="140">17</text>
      </g>
    </svg>
  </div>
);

const ThreeCircleVennDiagram: React.FC = () => (
  <div className="my-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-2xs">
    <svg
      viewBox="0 0 420 330"
      className="w-full max-w-md mx-auto block select-none"
      role="img"
      aria-label="Three-circle Venn diagram with sets A, B, and C containing letters a through n"
    >
      {/* Circle A (top-left) */}
      <circle
        cx="160"
        cy="122"
        r="92"
        fill="rgba(99, 102, 241, 0.08)"
        stroke="#4f46e5"
        strokeWidth="2"
      />
      {/* Circle B (top-right) */}
      <circle
        cx="260"
        cy="122"
        r="92"
        fill="rgba(14, 165, 233, 0.08)"
        stroke="#0284c7"
        strokeWidth="2"
      />
      {/* Circle C (bottom) */}
      <circle
        cx="210"
        cy="208"
        r="92"
        fill="rgba(16, 185, 129, 0.08)"
        stroke="#059669"
        strokeWidth="2"
      />

      {/* Set labels */}
      <text x="155" y="52" fontSize="18" fontWeight="700" fill="#312e81" textAnchor="middle">
        A
      </text>
      <text x="265" y="52" fontSize="18" fontWeight="700" fill="#075985" textAnchor="middle">
        B
      </text>
      <text x="210" y="290" fontSize="18" fontWeight="700" fill="#065f46" textAnchor="middle">
        C
      </text>

      {/* Letters in their exact regions */}
      <g fontSize="14" fontWeight="600" fill="#0f172a" textAnchor="middle">
        {/* A only */}
        <text x="106" y="94">a</text>
        <text x="128" y="130">e</text>

        {/* A ∩ B only */}
        <text x="210" y="92">b</text>

        {/* B only */}
        <text x="282" y="102">c</text>
        <text x="316" y="102">d</text>
        <text x="286" y="134">f</text>

        {/* A ∩ B ∩ C */}
        <text x="195" y="160">g</text>
        <text x="225" y="160">h</text>

        {/* A ∩ C only */}
        <text x="146" y="182">j</text>

        {/* B ∩ C only */}
        <text x="260" y="176">i</text>
        <text x="278" y="196">k</text>

        {/* C only */}
        <text x="162" y="248">l</text>
        <text x="206" y="244">m</text>
        <text x="248" y="258">n</text>
      </g>
    </svg>
  </div>
);

const FunctionMachineDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 520 120" className="w-full max-w-xl mx-auto block select-none">
      {/* Input box */}
      <rect x="14" y="34" width="110" height="52" rx="10" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
      <text x="69" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4338ca">
        INPUT (x)
      </text>
      <text x="69" y="73" textAnchor="middle" fontSize="11" fill="#475569">
        from Domain
      </text>

      {/* Arrow 1 */}
      <line x1="126" y1="60" x2="174" y2="60" stroke="#6366f1" strokeWidth="2.5" />
      <polygon points="174,54 186,60 174,66" fill="#6366f1" />

      {/* Machine box */}
      <rect x="188" y="22" width="144" height="76" rx="12" fill="#4f46e5" />
      <text x="260" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
        FUNCTION f(x)
      </text>
      <text x="260" y="72" textAnchor="middle" fontSize="11" fill="#e0e7ff">
        Rule: e.g. 2x + 3
      </text>
      <text x="260" y="88" textAnchor="middle" fontSize="10" fill="#c7d2fe">
        Always gives 1 answer!
      </text>

      {/* Arrow 2 */}
      <line x1="334" y1="60" x2="382" y2="60" stroke="#059669" strokeWidth="2.5" />
      <polygon points="382,54 394,60 382,66" fill="#059669" />

      {/* Output box */}
      <rect x="396" y="34" width="110" height="52" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
      <text x="451" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">
        1 OUTPUT f(x)
      </text>
      <text x="451" y="73" textAnchor="middle" fontSize="11" fill="#047857">
        in Range
      </text>
    </svg>
  </div>
);

const SetOpsDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 540 130" className="w-full max-w-xl mx-auto block select-none">
      {/* Panel 1: Union A ∪ B */}
      <g transform="translate(10, 8)">
        <rect x="0" y="0" width="160" height="114" rx="10" fill="#ffffff" stroke="#e2e8f0" />
        <circle cx="62" cy="52" r="32" fill="rgba(79,70,229,0.28)" stroke="#4f46e5" strokeWidth="1.8" />
        <circle cx="98" cy="52" r="32" fill="rgba(79,70,229,0.28)" stroke="#4f46e5" strokeWidth="1.8" />
        <text x="50" y="56" fontSize="12" fontWeight="700" fill="#312e81">A</text>
        <text x="102" y="56" fontSize="12" fontWeight="700" fill="#312e81">B</text>
        <text x="80" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
          Union A ∪ B (All of both)
        </text>
      </g>

      {/* Panel 2: Intersection A ∩ B */}
      <g transform="translate(190, 8)">
        <defs>
          <clipPath id="clip-left-b">
            <circle cx="98" cy="52" r="32" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width="160" height="114" rx="10" fill="#ffffff" stroke="#e2e8f0" />
        <circle cx="62" cy="52" r="32" fill="none" stroke="#0284c7" strokeWidth="1.8" />
        <circle cx="98" cy="52" r="32" fill="none" stroke="#0284c7" strokeWidth="1.8" />
        <circle cx="62" cy="52" r="32" fill="rgba(2,132,199,0.35)" clipPath="url(#clip-left-b)" />
        <text x="48" y="56" fontSize="12" fontWeight="700" fill="#075985">A</text>
        <text x="104" y="56" fontSize="12" fontWeight="700" fill="#075985">B</text>
        <text x="80" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
          Overlap A ∩ B (Both)
        </text>
      </g>

      {/* Panel 3: Difference A - B */}
      <g transform="translate(370, 8)">
        <defs>
          <mask id="mask-a-minus-b">
            <rect x="0" y="0" width="160" height="114" fill="white" />
            <circle cx="98" cy="52" r="32" fill="black" />
          </mask>
        </defs>
        <rect x="0" y="0" width="160" height="114" rx="10" fill="#ffffff" stroke="#e2e8f0" />
        <circle
          cx="62"
          cy="52"
          r="32"
          fill="rgba(5,150,105,0.35)"
          mask="url(#mask-a-minus-b)"
        />
        <circle cx="62" cy="52" r="32" fill="none" stroke="#059669" strokeWidth="1.8" />
        <circle cx="98" cy="52" r="32" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
        <text x="48" y="56" fontSize="12" fontWeight="700" fill="#065f46">A</text>
        <text x="104" y="56" fontSize="12" fontWeight="600" fill="#64748b">B</text>
        <text x="80" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
          A − B (In A, NOT B)
        </text>
      </g>
    </svg>
  </div>
);

const TreeProbabilityDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 520 170" className="w-full max-w-xl mx-auto block select-none">
      {/* Root */}
      <circle cx="38" cy="85" r="18" fill="#4f46e5" />
      <text x="38" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
        100%
      </text>

      {/* Branch 1: Regular Doctor */}
      <line x1="56" y1="78" x2="155" y2="42" stroke="#4f46e5" strokeWidth="2" />
      <text x="98" y="50" fontSize="11" fontWeight="700" fill="#3730a3">0.70</text>
      <rect x="155" y="24" width="120" height="34" rx="8" fill="#ffffff" stroke="#a5b4fc" />
      <text x="215" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
        Regular Doctor
      </text>

      {/* Branch 1 -> Sick */}
      <line x1="275" y1="36" x2="360" y2="24" stroke="#059669" strokeWidth="2" />
      <text x="315" y="23" fontSize="11" fontWeight="700" fill="#047857">0.75</text>
      <rect x="360" y="8" width="148" height="30" rx="6" fill="#ecfdf5" stroke="#6ee7b7" />
      <text x="434" y="27" textAnchor="middle" fontSize="11" fontWeight="600" fill="#065f46">
        Sick: 0.70×0.75 = 0.525
      </text>

      {/* Branch 1 -> Healthy */}
      <line x1="275" y1="48" x2="360" y2="62" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="315" y="67" fontSize="10" fill="#64748b">0.25</text>
      <text x="366" y="66" fontSize="10" fill="#64748b">Healthy (0.175)</text>

      {/* Branch 2: Non-Regular */}
      <line x1="56" y1="92" x2="155" y2="128" stroke="#0284c7" strokeWidth="2" />
      <text x="98" y="128" fontSize="11" fontWeight="700" fill="#0369a1">0.30</text>
      <rect x="155" y="110" width="120" height="34" rx="8" fill="#ffffff" stroke="#7dd3fc" />
      <text x="215" y="131" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
        No Regular Visits
      </text>

      {/* Branch 2 -> Sick */}
      <line x1="275" y1="122" x2="360" y2="110" stroke="#059669" strokeWidth="2" />
      <text x="315" y="109" fontSize="11" fontWeight="700" fill="#047857">0.95</text>
      <rect x="360" y="94" width="148" height="30" rx="6" fill="#ecfdf5" stroke="#6ee7b7" />
      <text x="434" y="113" textAnchor="middle" fontSize="11" fontWeight="600" fill="#065f46">
        Sick: 0.30×0.95 = 0.285
      </text>

      {/* Branch 2 -> Healthy */}
      <line x1="275" y1="134" x2="360" y2="148" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="315" y="153" fontSize="10" fill="#64748b">0.05</text>
      <text x="366" y="152" fontSize="10" fill="#64748b">Healthy (0.015)</text>
    </svg>
  </div>
);

const OutliersNumberlineDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 520 120" className="w-full max-w-xl mx-auto block select-none">
      {/* Main line */}
      <line x1="28" y1="68" x2="490" y2="68" stroke="#94a3b8" strokeWidth="2" />
      {/* IQR box */}
      <rect x="92" y="48" width="108" height="40" rx="6" fill="rgba(79,70,229,0.16)" stroke="#4f46e5" strokeWidth="2" />
      <text x="146" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3730a3">
        Middle 50% (IQR = 40)
      </text>

      {/* Q1 and Q3 ticks */}
      <text x="92" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3730a3">
        Q₁ = 25
      </text>
      <text x="200" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3730a3">
        Q₃ = 65
      </text>

      {/* Upper Fence */}
      <line x1="330" y1="32" x2="330" y2="90" stroke="#d97706" strokeWidth="2.2" strokeDasharray="4 3" />
      <text x="330" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
        Upper Fence = 125
      </text>
      <text x="330" y="105" textAnchor="middle" fontSize="10" fill="#b45309">
        (Q₃ + 1.5×IQR)
      </text>

      {/* Outlier dot */}
      <circle cx="458" cy="68" r="6" fill="#dc2626" />
      <text x="458" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">
        Outlier!
      </text>
      <text x="458" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">
        200
      </text>
    </svg>
  </div>
);

const DerivativeTangentDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 460 155" className="w-full max-w-md mx-auto block select-none">
      <line x1="40" y1="130" x2="420" y2="130" stroke="#64748b" strokeWidth="1.5" />
      <line x1="70" y1="18" x2="70" y2="140" stroke="#64748b" strokeWidth="1.5" />
      {/* Smooth curve y = 0.002*(x-70)^2 upside */}
      <path
        d="M 70,130 Q 210,126 375,20"
        fill="none"
        stroke="#4f46e5"
        strokeWidth="3"
      />
      {/* Tangent line at midpoint (230, 82) with matching slope */}
      <line x1="135" y1="138" x2="345" y2="18" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="5 3" />
      <circle cx="242" cy="77" r="5" fill="#dc2626" />
      <text x="256" y="82" fontSize="11" fontWeight="700" fill="#b91c1c">
        Slope right here = f&apos;(x)
      </text>
      <text x="382" y="28" fontSize="11" fontWeight="700" fill="#3730a3">
        Curve f(x)
      </text>
    </svg>
  </div>
);

const GradientHillDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 480 140" className="w-full max-w-md mx-auto block select-none">
      {/* Hill curve (valley on left, peak on right) */}
      <path
        d="M 30,115 Q 115,125 180,82 T 370,28 Q 425,22 455,34"
        fill="none"
        stroke="#64748b"
        strokeWidth="2.8"
      />
      {/* Current standing point */}
      <circle cx="220" cy="64" r="6" fill="#0f172a" />
      <text x="222" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        You are here
      </text>

      {/* Uphill gradient arrow +nabla f */}
      <line x1="226" y1="62" x2="318" y2="38" stroke="#059669" strokeWidth="2.8" />
      <polygon points="314,32 328,35 318,44" fill="#059669" />
      <text x="292" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
        +∇f (Steepest UPHILL)
      </text>

      {/* Downhill step -eta nabla L */}
      <line x1="214" y1="67" x2="122" y2="99" stroke="#e11d48" strokeWidth="2.8" />
      <polygon points="124,92 111,103 128,104" fill="#e11d48" />
      <text x="142" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be123c">
        −η∇L (Step DOWNHILL to lower loss!)
      </text>
    </svg>
  </div>
);

const P36LogGraphDiagram: React.FC = () => {
  // f(x) = log10((3x + 2)/8) for x in [0, 7]
  const pts: string[] = [];
  for (let x = -0.35; x <= 7.05; x += 0.25) {
    const inside = (3 * x + 2) / 8;
    if (inside > 0) {
      const y = Math.log10(inside);
      const sx = 45 + (x + 2) * 35; // x=-2..7 -> sx=45..360
      const sy = 135 - y * 100; // y=-1..1 -> sy=235..35
      if (sy >= 12 && sy <= 248) {
        pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
      }
    }
  }
  const axisY = 135; // y=0
  const axisX = 45 + 2 * 35; // x=0 -> 115

  return (
    <div className="my-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
      <div className="text-xs font-medium text-slate-600 mb-2">
        Graph of f(x) (x-axis: -2 to 7, crossing at (2, 0))
      </div>
      <svg viewBox="0 0 380 260" className="w-full max-w-md mx-auto block select-none bg-white rounded-lg border border-slate-200">
        {[-2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((gx) => {
          const sx = 45 + (gx + 2) * 35;
          return (
            <line
              key={`gx-${gx}`}
              x1={sx}
              y1="15"
              x2={sx}
              y2="245"
              stroke={gx === 0 ? '#64748b' : '#e2e8f0'}
              strokeWidth={gx === 0 ? 1.5 : 1}
            />
          );
        })}
        {[-1, -0.5, 0, 0.5, 1].map((gy) => {
          const sy = 135 - gy * 100;
          return (
            <line
              key={`gy-${gy}`}
              x1="25"
              y1={sy}
              x2="365"
              y2={sy}
              stroke={gy === 0 ? '#64748b' : '#e2e8f0'}
              strokeWidth={gy === 0 ? 1.5 : 1}
            />
          );
        })}
        {[-2, 0, 2, 4, 6].map((lx) => (
          <text key={`lx-${lx}`} x={45 + (lx + 2) * 35} y={axisY + 15} fontSize="11" fill="#475569" textAnchor="middle">
            {lx}
          </text>
        ))}
        {[-1, -0.5, 0.5, 1].map((ly) => (
          <text key={`ly-${ly}`} x={axisX - 8} y={135 - ly * 100 + 4} fontSize="11" fill="#475569" textAnchor="end">
            {ly}
          </text>
        ))}
        <polyline fill="none" stroke="#be123c" strokeWidth="2.6" points={pts.join(' ')} />
        <circle cx={45 + (2 + 2) * 35} cy={axisY} r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
        <text x={45 + 4 * 35 + 8} y={axisY - 9} fontSize="11" fontWeight="700" fill="#dc2626">
          (2, 0)
        </text>
      </svg>
    </div>
  );
};

const RationalAsymptoteDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 520 155" className="w-full max-w-xl mx-auto block select-none">
      <rect x="12" y="18" width="236" height="120" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.7" />
      <text x="130" y="40" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b91c1c">
        DOMAIN = Allowed INPUTS (x)
      </text>
      <text x="130" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        g(x) = 3 / (−2x + 6) + 4
      </text>
      <text x="130" y="88" textAnchor="middle" fontSize="11.5" fill="#334155">
        Bottom cannot equal 0:
      </text>
      <text x="130" y="112" textAnchor="middle" fontSize="13" fontWeight="800" fill="#dc2626">
        −2x + 6 = 0 → x ≠ 3
      </text>

      <rect x="272" y="18" width="236" height="120" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.7" />
      <text x="390" y="40" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#047857">
        RANGE = Possible OUTPUTS (y)
      </text>
      <text x="390" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        3 / (−2x + 6) can NEVER be 0!
      </text>
      <text x="390" y="88" textAnchor="middle" fontSize="11.5" fill="#334155">
        So (non-zero fraction) + 4 ≠ 4:
      </text>
      <text x="390" y="112" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">
        Range = ℝ \ &#123;4&#125;
      </text>
    </svg>
  </div>
);

const NormalVsSkewedDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 540 140" className="w-full max-w-xl mx-auto block select-none">
      {/* Normal Bell */}
      <rect x="10" y="14" width="164" height="114" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.6" />
      <text x="92" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">
        NORMAL (Bell Curve)
      </text>
      <path d="M 24 102 C 48 102, 62 44, 92 44 C 122 44, 136 102, 160 102" fill="rgba(16,185,129,0.22)" stroke="#059669" strokeWidth="2.3" />
      <text x="92" y="119" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065f46">
        68.3% inside ±1 SD
      </text>

      {/* Flat / Multimodal */}
      <rect x="188" y="14" width="164" height="114" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
      <text x="270" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
        NOT NORMAL (Flat/Gaps)
      </text>
      {[204, 214, 224, 234, 244, 276, 286, 296, 306, 316, 326, 336].map((cx) => (
        <circle key={cx} cx={cx} cy="82" r="3.5" fill="#d97706" />
      ))}
      <line x1="200" y1="98" x2="340" y2="98" stroke="#92400e" strokeWidth="1.5" />
      <text x="270" y="119" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">
        Every value appears once!
      </text>

      {/* Right Skewed */}
      <rect x="366" y="14" width="164" height="114" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.6" />
      <text x="448" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b91c1c">
        RIGHT-SKEWED (Outliers)
      </text>
      <path d="M 380 102 C 392 42, 412 42, 434 84 C 455 100, 495 102, 518 102" fill="rgba(239,68,68,0.18)" stroke="#dc2626" strokeWidth="2.3" />
      <text x="448" y="119" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">
        Mean pulled right of Median!
      </text>
    </svg>
  </div>
);

const IndependenceBarsDiagram: React.FC = () => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
    <svg viewBox="0 0 520 138" className="w-full max-w-xl mx-auto block select-none">
      <text x="14" y="20" fontSize="11" fontWeight="800" fill="#475569">
        ARE A &amp; B INDEPENDENT? COMPARE P(A | B) AGAINST OVERALL P(A):
      </text>
      <rect x="14" y="32" width="236" height="92" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.6" />
      <text x="132" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#047857">
        P(A | B) = P(A)  →  INDEPENDENT
      </text>
      <text x="132" y="78" textAnchor="middle" fontSize="11" fill="#334155">
        Knowing B happened does NOT change
      </text>
      <text x="132" y="96" textAnchor="middle" fontSize="11" fill="#334155">
        the probability of A at all!
      </text>

      <rect x="270" y="32" width="236" height="92" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.6" />
      <text x="388" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#b91c1c">
        P(A | B) ≠ P(A)  →  NOT INDEPENDENT
      </text>
      <text x="388" y="78" textAnchor="middle" fontSize="11" fill="#334155">
        Example (Paper 64 Q13):
      </text>
      <text x="388" y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#991b1b">
        P(Grades|Rural)=38.3% ≠ P(Grades)=51.7%
      </text>
    </svg>
  </div>
);

export const VisualDiagram: React.FC<VisualDiagramProps> = ({ id }) => {
  switch (id) {
    case 'q02-log-graph':
      return <LogGraphDiagram />;
    case 'p36-log-graph':
      return <P36LogGraphDiagram />;
    case 'q12-nested-venn':
      return <NestedVennDiagram />;
    case 'q13-three-venn':
      return <ThreeCircleVennDiagram />;
    case 'wt-function-machine':
      return <FunctionMachineDiagram />;
    case 'wt-rational-asymptote':
      return <RationalAsymptoteDiagram />;
    case 'wt-set-ops':
      return <SetOpsDiagram />;
    case 'wt-tree-probability':
      return <TreeProbabilityDiagram />;
    case 'wt-independence-bars':
      return <IndependenceBarsDiagram />;
    case 'wt-outliers-numberline':
      return <OutliersNumberlineDiagram />;
    case 'wt-normal-vs-skewed':
      return <NormalVsSkewedDiagram />;
    case 'wt-derivative-tangent':
      return <DerivativeTangentDiagram />;
    case 'wt-gradient-hill':
      return <GradientHillDiagram />;
    default:
      return null;
  }
};
