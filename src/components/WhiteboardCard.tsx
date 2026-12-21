import React from 'react';
import { PenTool } from 'lucide-react';
import {
  WhiteboardQ01,
  WhiteboardQ02,
  WhiteboardQ03,
  WhiteboardQ04,
  WhiteboardQ05,
  WhiteboardQ06,
  WhiteboardQ07And08a,
  WhiteboardQ08b,
  WhiteboardQ09,
  WhiteboardQ11,
  WhiteboardQ12,
  WhiteboardQ13,
  WhiteboardQ14a,
  WhiteboardQ14b,
  WhiteboardQ15,
  WhiteboardQ16,
  WhiteboardQ18,
} from './WhiteboardVisuals1';
import {
  WhiteboardQ19,
  WhiteboardQ20,
  WhiteboardQ21a,
  WhiteboardQ21b,
  WhiteboardQ23a,
  WhiteboardQ23b,
  WhiteboardQ24,
  WhiteboardQ26,
  WhiteboardQ27,
  WhiteboardQ28,
  WhiteboardQ29,
  WhiteboardQ30,
  WhiteboardQ31,
  WhiteboardQ32,
  WhiteboardQ33,
  WhiteboardS12Checklist,
} from './WhiteboardVisuals2';
import {
  WhiteboardP36Q04,
  WhiteboardP36Q09,
  WhiteboardP36Q15,
  WhiteboardP36Q16,
  WhiteboardP36Q20,
  WhiteboardP36Q21,
  WhiteboardP36Q23,
  WhiteboardP36Q28,
  WhiteboardP36Q29,
  WhiteboardP64Q03,
  WhiteboardP64Q08a,
  WhiteboardP64Q13,
  WhiteboardP64Q20,
  WhiteboardP64Q27a,
  WhiteboardP64Q27b,
  WhiteboardP64Q29,
  WhiteboardP64Q30,
  WhiteboardP64Q32,
} from './WhiteboardVisuals3';
import {
  WhiteboardW04a,
  WhiteboardW04b,
  WhiteboardW05a,
  WhiteboardW07a,
  WhiteboardW08a,
  WhiteboardW10a,
  WhiteboardW11a,
} from './WhiteboardWarmups';

interface WhiteboardCardProps {
  id: string;
  label?: string;
}

function renderSketch(id: string): React.ReactNode {
  switch (id) {
    case 'q01':
      return <WhiteboardQ01 />;
    case 'q02':
      return <WhiteboardQ02 />;
    case 'q03':
      return <WhiteboardQ03 />;
    case 'q04':
      return <WhiteboardQ04 />;
    case 'q05':
      return <WhiteboardQ05 />;
    case 'q06':
      return <WhiteboardQ06 />;
    case 'q07':
      return <WhiteboardQ07And08a variant="q07" />;
    case 'q08a':
      return <WhiteboardQ07And08a variant="q08a" />;
    case 'q08b':
      return <WhiteboardQ08b />;
    case 'q09':
      return <WhiteboardQ09 />;
    case 'q11':
      return <WhiteboardQ11 />;
    case 'q12':
      return <WhiteboardQ12 />;
    case 'q13':
      return <WhiteboardQ13 />;
    case 'q14a':
      return <WhiteboardQ14a />;
    case 'q16':
      return <WhiteboardQ16 />;
    case 'q14b':
      return <WhiteboardQ14b />;
    case 'q15':
      return <WhiteboardQ15 />;
    case 'q18':
      return <WhiteboardQ18 />;
    case 'q30':
      return <WhiteboardQ30 />;
    case 'q31':
      return <WhiteboardQ31 />;
    case 'q32':
      return <WhiteboardQ32 />;
    case 'q19':
      return <WhiteboardQ19 />;
    case 'q20':
      return <WhiteboardQ20 />;
    case 'q28':
      return <WhiteboardQ28 />;
    case 'q29':
      return <WhiteboardQ29 />;
    case 'q26':
      return <WhiteboardQ26 />;
    case 'q27':
      return <WhiteboardQ27 />;
    case 'q33':
      return <WhiteboardQ33 />;
    case 'q21a':
      return <WhiteboardQ21a />;
    case 'q21b':
      return <WhiteboardQ21b />;
    case 'q23a':
      return <WhiteboardQ23a />;
    case 'q23b':
      return <WhiteboardQ23b />;
    case 'q24':
      return <WhiteboardQ24 />;
    case 's12':
      return <WhiteboardS12Checklist />;
    case 'w04a':
      return <WhiteboardW04a />;
    case 'w04b':
      return <WhiteboardW04b />;
    case 'w05a':
      return <WhiteboardW05a />;
    case 'w07a':
      return <WhiteboardW07a />;
    case 'w08a':
      return <WhiteboardW08a />;
    case 'w10a':
      return <WhiteboardW10a />;
    case 'w11a':
      return <WhiteboardW11a />;
    case 'p36-q04':
      return <WhiteboardP36Q04 />;
    case 'p36-q09':
      return <WhiteboardP36Q09 />;
    case 'p36-q15':
      return <WhiteboardP36Q15 />;
    case 'p36-q16':
      return <WhiteboardP36Q16 />;
    case 'p36-q20':
      return <WhiteboardP36Q20 />;
    case 'p36-q21':
      return <WhiteboardP36Q21 />;
    case 'p36-q23':
      return <WhiteboardP36Q23 />;
    case 'p36-q28':
      return <WhiteboardP36Q28 />;
    case 'p36-q29':
      return <WhiteboardP36Q29 />;
    case 'p64-q03':
      return <WhiteboardP64Q03 />;
    case 'p64-q08a':
      return <WhiteboardP64Q08a />;
    case 'p64-q13':
      return <WhiteboardP64Q13 />;
    case 'p64-q20':
      return <WhiteboardP64Q20 />;
    case 'p64-q27a':
      return <WhiteboardP64Q27a />;
    case 'p64-q27b':
      return <WhiteboardP64Q27b />;
    case 'p64-q29':
      return <WhiteboardP64Q29 />;
    case 'p64-q30':
      return <WhiteboardP64Q30 />;
    case 'p64-q32':
      return <WhiteboardP64Q32 />;
    default:
      return null;
  }
}

export const WhiteboardCard: React.FC<WhiteboardCardProps> = ({
  id,
  label = 'Color-Coded Visual Sketch',
}) => {
  const sketch = renderSketch(id);
  if (!sketch) return null;

  return (
    <div
      className="rounded-xl border border-indigo-200 bg-white p-3 sm:p-4 shadow-2xs print-avoid-break"
      style={{
        backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
        backgroundSize: '16px 16px',
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-800 border border-indigo-200">
          <PenTool className="h-3 w-3 text-indigo-600" />
          {label}
        </span>
        <span className="text-[10px] font-medium text-slate-500 bg-white/90 px-2 py-0.5 rounded border border-slate-200">
          Blue = Setup • Orange = Watch Out • Green = Answer
        </span>
      </div>
      <div className="rounded-lg bg-white/95 border border-slate-200/80 p-2 sm:p-3">{sketch}</div>
    </div>
  );
};
