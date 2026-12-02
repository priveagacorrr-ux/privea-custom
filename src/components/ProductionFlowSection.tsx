import { FileCheck2 } from 'lucide-react';
import { PRODUCTION_STEPS } from '../data/catalog';

interface ProductionFlowSectionProps {
  onOpenPrePress: () => void;
}

export function ProductionFlowSection({ onOpenPrePress }: ProductionFlowSectionProps) {
  return (
    <section
      id="alur"
      className="py-16 sm:py-20 bg-[#f8fafc] border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#428d88] uppercase">
              STANDAR OPERASIONAL PRODUKSI
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]"
              style={{ textWrap: 'balance' }}
            >
              Alur Produksi 4 Langkah percetakan-merchandise
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenPrePress}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#121212] hover:bg-slate-800 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#428d88]"
          >
            <FileCheck2 className="w-4 h-4 text-[#f8d00a]" />
            Panduan File Siap Cetak (300 DPI)
          </button>
        </div>

        {/* 4 Step Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTION_STEPS.map((step) => (
            <div
              key={step.code}
              className="flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6"
            >
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[#428d88] tabular-nums">
                  {step.code}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#121212] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <span className="font-mono text-[11px] font-medium text-slate-500">
                  {step.footerLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
