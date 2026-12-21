import React from 'react';
import { Check, AlertTriangle } from 'lucide-react';
import { InteractiveTemplate, TemplateBlock, TemplateSegment } from '../data/interactiveTemplates';
import { SlotStatus } from '../utils/answerChecker';
import { KatexBlock } from './MathText';

interface InlineAnswerWidgetProps {
  template?: InteractiveTemplate;
  values: string[];
  onChangeSlot: (index: number, value: string) => void;
  onSubmit: () => void;
  slotResults?: SlotStatus[];
  compactFallbackPlaceholder?: string;
}

function getSlotRingClasses(
  status: SlotStatus | undefined,
  isEmpty: boolean
): string {
  if (status === 'correct') {
    return 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-100';
  }
  if (status === 'close') {
    return 'border-sky-500 bg-sky-50 text-sky-900 ring-2 ring-sky-100';
  }
  if (status === 'incorrect') {
    return isEmpty
      ? 'border-amber-400 border-dashed bg-amber-50/40 text-slate-900'
      : 'border-amber-500 bg-amber-50 text-amber-900 ring-2 ring-amber-100';
  }
  return 'border-slate-300 bg-white text-slate-900 hover:border-indigo-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100';
}

export const InlineAnswerWidget: React.FC<InlineAnswerWidgetProps> = ({
  template,
  values,
  onChangeSlot,
  onSubmit,
  slotResults,
  compactFallbackPlaceholder = 'Type your answer and press Enter...',
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSubmit();
    }
  };

  const renderInput = (
    slotIndex: number,
    options?: {
      placeholder?: string;
      widthClass?: string;
      size?: 'sm' | 'md';
      ariaLabel?: string;
    }
  ) => {
    const val = values[slotIndex] ?? '';
    const status = slotResults?.[slotIndex];
    const isEmpty = val.trim().length === 0;
    const sizeCls =
      options?.size === 'sm'
        ? 'h-7 px-1.5 text-xs'
        : 'h-9 px-2 text-sm';
    const widthCls = options?.widthClass ?? 'w-14';
    const label = options?.ariaLabel ?? template?.slotLabels[slotIndex] ?? `Box ${slotIndex + 1}`;

    return (
      <span className="relative inline-flex items-center">
        <input
          type="text"
          value={val}
          onChange={(e) => onChangeSlot(slotIndex, e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={options?.placeholder ?? ''}
          aria-label={label}
          className={`${sizeCls} ${widthCls} rounded-md border text-center font-mono font-semibold shadow-2xs transition focus:outline-none placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 ${getSlotRingClasses(
            status,
            isEmpty
          )}`}
        />
        {status === 'correct' && (
          <Check
            className="pointer-events-none -ml-4 mr-1 h-3 w-3 text-emerald-600 shrink-0"
            aria-hidden="true"
          />
        )}
      </span>
    );
  };

  const renderSegment = (seg: TemplateSegment, key: string): React.ReactNode => {
    switch (seg.type) {
      case 'text':
        return (
          <span key={key} className="whitespace-pre font-medium text-slate-800">
            {seg.text}
          </span>
        );
      case 'math':
        return <KatexBlock key={key} latex={seg.latex} display={false} className="text-slate-900" />;
      case 'slot':
        return (
          <React.Fragment key={key}>
            {renderInput(seg.slotIndex, {
              placeholder: seg.placeholder,
              widthClass: seg.widthClass,
            })}
          </React.Fragment>
        );
      case 'power':
        return (
          <span key={key} className="inline-flex items-start gap-0.5">
            <KatexBlock latex={seg.baseLatex} display={false} className="text-slate-900 mt-1" />
            <span className="inline-flex items-center gap-0.5 -mt-1.5">
              {seg.minusSign && <span className="text-xs font-bold text-slate-700">−</span>}
              {renderInput(seg.slotIndex, {
                placeholder: seg.placeholder ?? 'exp',
                widthClass: 'w-11',
                size: 'sm',
              })}
            </span>
          </span>
        );
      case 'logSub':
        return (
          <span key={key} className="inline-flex items-center gap-1">
            <span className="inline-flex items-end">
              <span className="font-serif text-base font-medium text-slate-900">log</span>
              <span className="ml-0.5 translate-y-1.5">
                {renderInput(seg.slotBase, {
                  placeholder: 'base',
                  widthClass: 'w-11',
                  size: 'sm',
                })}
              </span>
            </span>
            <span className="text-lg text-slate-700">(</span>
            {renderInput(seg.slotArg, {
              placeholder: 'arg',
              widthClass: 'w-14',
            })}
            <span className="text-lg text-slate-700">)</span>
          </span>
        );
      case 'fraction':
        return (
          <span
            key={key}
            className="inline-flex flex-col items-center justify-center align-middle mx-1"
          >
            <span className="flex items-center justify-center gap-1 pb-1">
              {seg.numerator.map((child, idx) => renderSegment(child, `${key}-n-${idx}`))}
            </span>
            <span className="w-full min-w-[2.5rem] border-t-2 border-slate-800" />
            <span className="flex items-center justify-center gap-1 pt-1">
              {seg.denominator.map((child, idx) => renderSegment(child, `${key}-d-${idx}`))}
            </span>
          </span>
        );
      case 'baseSub':
        return (
          <span key={key} className="inline-flex items-end gap-0.5">
            {renderInput(seg.slotIndex, {
              placeholder: seg.placeholder,
              widthClass: seg.widthClass ?? 'w-20',
            })}
            <span className="text-xs font-bold text-slate-600 translate-y-1">{seg.base}</span>
          </span>
        );
      case 'wiseflow':
        return (
          <span
            key={key}
            className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50/40 px-2 py-1"
          >
            <span className="font-mono text-sm font-bold text-slate-700">{seg.prefix}</span>
            {renderInput(seg.slotIndex, {
              placeholder: 'xx',
              widthClass: 'w-16',
            })}
            {seg.suffix && (
              <span className="font-mono text-sm font-semibold text-slate-700">{seg.suffix}</span>
            )}
          </span>
        );
      case 'matrix':
        return (
          <span
            key={key}
            className="relative inline-flex items-center px-2.5 py-1.5 mx-1"
          >
            {/* Left bracket */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-2 border-y-2 border-l-2 border-slate-700 rounded-l-[2px]"
            />
            <span
              className="grid gap-1.5"
              style={{
                gridTemplateColumns: `repeat(${seg.rows[0]?.length ?? 1}, minmax(0, auto))`,
              }}
            >
              {seg.rows.map((row, rIdx) =>
                row.map((cell, cIdx) => (
                  <span
                    key={`${key}-m-${rIdx}-${cIdx}`}
                    className="flex items-center justify-center gap-1 px-0.5"
                  >
                    {cell.map((node, nIdx) =>
                      renderSegment(node, `${key}-m-${rIdx}-${cIdx}-${nIdx}`)
                    )}
                  </span>
                ))
              )}
            </span>
            {/* Right bracket */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-2 border-y-2 border-r-2 border-slate-700 rounded-r-[2px]"
            />
          </span>
        );
    }
  };

  const renderBlock = (block: TemplateBlock, bIdx: number) => {
    switch (block.kind) {
      case 'equation':
        return (
          <div key={`blk-${bIdx}`} className="space-y-1.5">
            {block.label && (
              <div className="text-xs font-semibold text-slate-600">{block.label}</div>
            )}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-3 rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm sm:text-base shadow-2xs overflow-x-auto">
              {block.segments.map((seg, sIdx) => renderSegment(seg, `eq-${bIdx}-${sIdx}`))}
            </div>
          </div>
        );

      case 'fields': {
        const colMap: Record<number, string> = {
          1: 'grid-cols-1',
          2: 'grid-cols-1 sm:grid-cols-2',
          3: 'grid-cols-1 sm:grid-cols-3',
          4: 'grid-cols-2 sm:grid-cols-4',
        };
        const gridCls = colMap[block.columns ?? Math.min(block.fields.length, 4)] ?? 'grid-cols-2';
        return (
          <div key={`blk-${bIdx}`} className="space-y-2">
            {block.label && (
              <div className="text-xs font-semibold text-slate-600">{block.label}</div>
            )}
            <div className={`grid gap-3 ${gridCls}`}>
              {block.fields.map((f) => {
                const status = slotResults?.[f.slotIndex];
                const isEmpty = (values[f.slotIndex] ?? '').trim().length === 0;
                return (
                  <label
                    key={`fld-${f.slotIndex}`}
                    className="flex flex-col gap-1 rounded-lg border border-slate-200 bg-white p-2.5 shadow-2xs"
                  >
                    <span className="text-xs font-semibold text-slate-700">{f.label}</span>
                    <div className="flex items-center gap-1.5">
                      {f.prefix && (
                        <span className="text-xs font-semibold text-slate-500">{f.prefix}</span>
                      )}
                      <input
                        type="text"
                        value={values[f.slotIndex] ?? ''}
                        onChange={(e) => onChangeSlot(f.slotIndex, e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={f.placeholder ?? ''}
                        aria-label={f.label}
                        className={`h-9 flex-1 min-w-0 rounded-md border px-2.5 text-sm font-mono font-semibold transition focus:outline-none placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 ${getSlotRingClasses(
                          status,
                          isEmpty
                        )}`}
                      />
                      {f.suffix && (
                        <span className="text-xs font-semibold text-slate-500">{f.suffix}</span>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        );
      }

      case 'table-grid':
        return (
          <div key={`blk-${bIdx}`} className="space-y-2">
            {block.label && (
              <div className="text-xs font-semibold text-slate-600">{block.label}</div>
            )}
            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-2xs">
              <table className="min-w-full divide-y divide-slate-200 text-xs sm:text-sm">
                <thead className="bg-slate-100 text-slate-800">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">{block.cornerHeader}</th>
                    {block.colHeaders.map((col) => (
                      <th key={col} className="px-3 py-2 text-center font-semibold">
                        {col}
                      </th>
                    ))}
                    <th className="px-3 py-2 text-center font-semibold bg-slate-200/60">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {block.rowHeaders.map((rowLabel, rIdx) => (
                    <tr key={rowLabel} className="hover:bg-slate-50/60">
                      <td className="px-3 py-2 font-semibold text-slate-800">{rowLabel}</td>
                      {block.colHeaders.map((col, cIdx) => {
                        const slotIdx = block.cellSlotStart + rIdx * block.colHeaders.length + cIdx;
                        return (
                          <td key={`${rowLabel}-${col}`} className="px-2 py-1.5 text-center">
                            {renderInput(slotIdx, {
                              placeholder: '?',
                              widthClass: 'w-16',
                              ariaLabel: `${rowLabel} / ${col}`,
                            })}
                          </td>
                        );
                      })}
                      <td className="px-3 py-2 text-center font-mono font-semibold text-slate-700 bg-slate-50">
                        {block.rowTotals[rIdx]}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-semibold">
                    <td className="px-3 py-2 text-slate-800">Total</td>
                    {block.colTotals.map((tot, cIdx) => (
                      <td key={`ctot-${cIdx}`} className="px-3 py-2 text-center font-mono text-slate-700">
                        {tot}
                      </td>
                    ))}
                    <td className="px-3 py-2 text-center font-mono font-bold text-indigo-700 bg-indigo-50/60">
                      {block.grandTotal}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'row-toggles':
        return (
          <div key={`blk-${bIdx}`} className="space-y-2">
            {block.label && (
              <div className="text-xs font-semibold text-slate-600">{block.label}</div>
            )}
            <div className="space-y-2">
              {block.rows.map((row) => {
                const selected = values[row.slotIndex] ?? '';
                const status = slotResults?.[row.slotIndex];
                const rowBorder =
                  status === 'correct'
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : status === 'incorrect'
                    ? 'border-amber-300 bg-amber-50/40'
                    : 'border-slate-200 bg-white';
                return (
                  <div
                    key={`rt-${row.slotIndex}`}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-lg border px-3 py-2.5 transition ${rowBorder}`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-100 px-1.5 text-xs font-bold text-slate-700 border border-slate-200 shrink-0">
                        {row.itemLabel}
                      </span>
                      {row.mathLatex && (
                        <span className="overflow-x-auto">
                          <KatexBlock latex={row.mathLatex} display={false} className="text-xs sm:text-sm" />
                        </span>
                      )}
                      {row.text && (
                        <span className="text-xs sm:text-sm text-slate-800">{row.text}</span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {block.options.map((opt) => {
                        const isSelected = selected === opt.value;
                        let btnStyle =
                          'bg-white text-slate-700 border-slate-300 hover:border-indigo-400 hover:bg-indigo-50/50';
                        if (isSelected) {
                          if (status === 'correct') {
                            btnStyle = 'bg-emerald-600 text-white border-emerald-600 shadow-2xs';
                          } else if (status === 'incorrect') {
                            btnStyle = 'bg-amber-500 text-white border-amber-500 shadow-2xs';
                          } else {
                            btnStyle = 'bg-indigo-600 text-white border-indigo-600 shadow-2xs';
                          }
                        }
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => onChangeSlot(row.slotIndex, opt.value)}
                            className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${btnStyle}`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                      {status === 'correct' && (
                        <Check className="h-4 w-4 text-emerald-600 ml-0.5" aria-label="Correct" />
                      )}
                      {status === 'incorrect' && (
                        <AlertTriangle className="h-4 w-4 text-amber-600 ml-0.5" aria-label="Check again" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'mcq': {
        const selected = values[block.slotIndex] ?? '';
        const status = slotResults?.[block.slotIndex];
        return (
          <div key={`blk-${bIdx}`} className="space-y-2">
            {block.label && (
              <div className="text-xs font-semibold text-slate-600">{block.label}</div>
            )}
            <div className="space-y-2" role="radiogroup" aria-label={block.label ?? 'Choose one answer'}>
              {block.choices.map((choice) => {
                const isSelected = selected === choice.value;
                let cardCls =
                  'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/30';
                let badgeCls = 'border-slate-300 bg-slate-50 text-slate-700';
                if (isSelected) {
                  if (status === 'correct') {
                    cardCls = 'border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-200';
                    badgeCls = 'border-emerald-600 bg-emerald-600 text-white';
                  } else if (status === 'incorrect') {
                    cardCls = 'border-amber-500 bg-amber-50/70 ring-1 ring-amber-200';
                    badgeCls = 'border-amber-500 bg-amber-500 text-white';
                  } else {
                    cardCls = 'border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-200';
                    badgeCls = 'border-indigo-600 bg-indigo-600 text-white';
                  }
                }
                return (
                  <button
                    key={choice.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onChangeSlot(block.slotIndex, choice.value)}
                    className={`w-full flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left transition cursor-pointer ${cardCls}`}
                  >
                    <span
                      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full border px-1.5 text-xs font-bold shrink-0 transition ${badgeCls}`}
                    >
                      {choice.badge ?? (isSelected ? '●' : '')}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-800 flex-1">
                      {choice.text}
                    </span>
                    {isSelected && status === 'correct' && (
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                    )}
                    {isSelected && status === 'incorrect' && (
                      <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      }
    }
  };

  if (!template) {
    const status = slotResults?.[0];
    const isEmpty = (values[0] ?? '').trim().length === 0;
    return (
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-2xs">
        <span className="text-xs font-semibold text-slate-500 shrink-0">Answer =</span>
        <input
          type="text"
          value={values[0] ?? ''}
          onChange={(e) => onChangeSlot(0, e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={compactFallbackPlaceholder}
          className={`flex-1 h-8 rounded-md border px-2.5 text-sm font-medium focus:outline-none placeholder:font-normal placeholder:text-slate-400 ${getSlotRingClasses(
            status,
            isEmpty
          )}`}
        />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {template.blocks.map((block, idx) => renderBlock(block, idx))}
    </div>
  );
};
