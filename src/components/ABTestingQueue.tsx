import { Star, ShieldCheck, Flame, ArrowRight, Zap, Play } from 'lucide-react';
import { AB_TESTS } from '../data';

interface ABTestingQueueProps {
  activeOptions: Record<string, number>;
  onSelectOption: (testId: string, index: number) => void;
}

export default function ABTestingQueue({ activeOptions, onSelectOption }: ABTestingQueueProps) {
  return (
    <div className="bg-white border border-brand-sand/40 rounded-xl p-5 shadow-xs" id="ab-testing-queue">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-oat pb-4 mb-6">
        <div>
          <h2 className="text-xl font-serif font-semibold text-brand-charcoal flex items-center gap-2">
            <Zap className="w-5 h-5 text-brand-accent fill-brand-accent/20" />
            A/B Testing Simulator Queue
          </h2>
          <p className="text-xs text-brand-charcoal/60 mt-1 font-sans">
            These tests are listed by estimated revenue impact. Click to toggle different copy vectors and observe the live changes in the store.
          </p>
        </div>
        <div className="mt-2 md:mt-0 px-3 py-1 bg-brand-accent/10 rounded-full text-brand-accent font-mono text-[11px] font-semibold tracking-tight uppercase flex items-center gap-1">
          Revenue Impact Sequenced
        </div>
      </div>

      {/* Grid of Tests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {AB_TESTS.map((test) => {
          const activeIndex = activeOptions[test.id] ?? 0;
          return (
            <div
              key={test.id}
              className="border border-brand-sand/30 rounded-lg p-4 bg-brand-cream/40 hover:border-brand-sand/60 transition-colors flex flex-col justify-between"
            >
              {/* Card Meta */}
              <div className="space-y-1.5 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-brand-clay">
                    Affected: {test.pagesAffected.join(', ')}
                  </span>
                  <span className="px-2 py-0.5 bg-brand-forest/10 text-brand-forest text-[10px] font-semibold rounded-full font-mono">
                    {test.industryStat}
                  </span>
                </div>
                <h3 className="text-sm font-display font-bold text-brand-charcoal">
                  {test.elementName}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {test.options.map((opt, optIdx) => {
                  const isActive = activeIndex === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => onSelectOption(test.id, optIdx)}
                      className={`w-full text-left p-2.5 rounded-md border transition-all flex items-start gap-2.5 cursor-pointer ${
                        isActive
                          ? 'bg-brand-charcoal text-white border-brand-charcoal shadow-sm'
                          : 'bg-white text-brand-charcoal border-brand-sand/30 hover:bg-brand-oat/50'
                      }`}
                    >
                      {/* Radio dot */}
                      <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center mt-0.5 shrink-0 ${
                        isActive ? 'border-brand-accent bg-brand-accent' : 'border-brand-sand bg-transparent'
                      }`}>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                      </span>

                      {/* Content */}
                      <div className="space-y-1 text-xs grow">
                        <div className="flex items-center justify-between">
                          <span className={`${isActive ? 'text-brand-sand font-bold' : 'text-brand-clay font-mono'} text-[10px] lowercase leading-none`}>
                            {opt.option}
                          </span>
                          <span className={`font-mono font-bold text-[10px] ${
                            isActive ? 'text-emerald-300' : opt.isOptimized ? 'text-emerald-700' : 'text-gray-400'
                          }`}>
                            {opt.conversionLift}
                          </span>
                        </div>
                        <div className={`font-serif tracking-wider ${isActive ? 'text-white' : 'text-brand-charcoal'} font-semibold text-xs`}>
                          "{opt.copy}"
                        </div>
                        <p className={`text-[10px] leading-relaxed pt-1 border-t ${
                          isActive ? 'border-white/10 text-brand-oat/70' : 'border-brand-oat/50 text-brand-charcoal/50'
                        }`}>
                          <span className="font-semibold">Psych:</span> {opt.psychology}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Applied Indicator */}
              <div className="mt-4 pt-3 border-t border-brand-oat flex items-center justify-between">
                <span className="text-[10px] font-mono text-brand-charcoal/40">
                  Interactive State
                </span>
                <span className="text-[10px] font-serif italic text-brand-forest font-bold flex items-center gap-1 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-forest"></span>
                  Active on Store Simulator
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
