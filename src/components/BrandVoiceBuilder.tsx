import { useState } from 'react';
import { Sparkles, HelpCircle, ArrowRight, Check, Flame, Star, ShieldCheck } from 'lucide-react';

interface TransformationExample {
  before: string;
  after: string;
  pillar: 'Desire' | 'Confidence' | 'Clarity' | 'Community';
  insight: string;
}

const TRANSFORMATION_EXAMPLES: TransformationExample[] = [
  {
    before: 'This blazer is made of high quality linen fabric.',
    after: 'Cut from 100% cloud-soft stonewashed linen, it drapes with the effortless ease of something you\'ve worn for years.',
    pillar: 'Desire',
    insight: 'Shifts from passive observation to high-sensory tactile anticipation.'
  },
  {
    before: 'If you want to return, you have 30 days. No worn items allowed.',
    after: 'You have 30 days from delivery to return anything — no questions asked. Items must be unworn. We trust you.',
    pillar: 'Confidence',
    insight: 'Signals extreme trust ("We trust you") which builds customer purchase safety.'
  },
  {
    before: 'Fits well. Size medium.',
    after: 'Don\'t pull it tight — choose the size that lets the linen drape naturally, not the fantasy size.',
    pillar: 'Clarity',
    insight: 'Combines honesty, advice-led styling, and high-convertive wit.'
  },
  {
    before: 'Sign up for our email newsletters.',
    after: 'Your first look is on us. Get 15% off your first order plus early access.',
    pillar: 'Community',
    insight: 'Reframe corporate data collection as an esteemed invitation with loss-aversion incentives.'
  }
];

export default function BrandVoiceBuilder() {
  const [userText, setUserText] = useState('This is a beautiful blue cotton t-shirt. It has a crewneck and it is comfortable to wear. Click here to buy now for cheap.');
  const [selectedRegister, setSelectedRegister] = useState<string>('Sensory, specific');
  const [weights, setWeights] = useState({
    desire: 80,
    confidence: 70,
    clarity: 90,
    community: 65,
  });

  const getScore = (text: string) => {
    let score = 40;
    const lower = text.toLowerCase();
    
    // Positive copywriting signals
    if (lower.includes('drape') || lower.includes('cloud') || lower.includes('stone') || lower.includes('soft')) score += 12;
    if (lower.includes('%') || lower.includes('gsm') || lower.includes('spun') || lower.includes('yarn')) score += 15;
    if (lower.includes('trust you') || lower.includes('no questions asked') || lower.includes('guarantee')) score += 12;
    if (lower.includes('first look') || lower.includes('wardrobe') || lower.includes('companion')) score += 10;
    if (lower.includes('measure') || lower.includes('fits') || lower.includes('between sizes')) score += 10;

    // Negative high-friction signals (deductions)
    if (lower.includes('buy now') || lower.includes('click here')) score -= 15;
    if (lower.includes('cheap') || lower.includes('massive sale') || lower.includes('lowest prices')) score -= 15;
    if (lower.includes('beautiful') || lower.includes('high quality') || lower.includes('nice clothing')) score -= 8; // vague statements

    return Math.max(10, Math.min(100, score));
  };

  const getEnhancedText = (text: string, register: string) => {
    const lower = text.toLowerCase();
    
    // Map words to corresponding high conversion replacements
    let name = "Indigo Organic Tee";
    if (lower.includes('shirt') || lower.includes('tee') || lower.includes('t-shirt')) {
      name = "Spun Cotton Crewneck";
    } else if (lower.includes('blazer') || lower.includes('suit') || lower.includes('coat')) {
      name = "Tailored Horizon Blazer";
    } else if (lower.includes('dress') || lower.includes('skirt')) {
      name = "Ribbed Contour Dress";
    }

    switch (register) {
      case 'Editorial, mood-setting':
        return `Dressed for wherever the day takes you. The ${name} is designed not just to sit in your closet, but to companion your best stories. Simple. Unhurried. Essential.`;
      case 'Discovery, confident':
        return `The singular piece your seasonal edit is missing. The ${name} delivers lightweight structure with sharp lines that refuse to wear out. Elevate the everyday in 10 seconds flat.`;
      case 'Sensory, specific':
        return `Knitted from ultra-dense 240gsm long-staple organic cotton. This creates a dense, premium drape that retains its square-cut shoulders after 100 trips through the wash.`;
      case 'Clear, reassuring':
        return `Spun with double-locked safety seams. Secure checkout is backed by our signature promise: enjoy free return labels if the fit isn\'t absolutely exceptional. We trust you.`;
      case 'Playful, incentive-led':
        return `Your new lazy-Sunday cheat code. Throw on the ${name} and instantly feel styled, even if you just rolled out of bed to answer the postman. Grab yours — first look is on us.`;
      case 'Urgent, decisive':
        return `Landed in limited batch yards. This specific shade won't wait for the weekend. Grab your standard size now before the last organic roll clears warehouse gates.`;
      case 'Warm, valued':
        return `Welcome to the standard we keep. Crafted exclusively for members who value durability over fleeting trends. Handcrafted detail is our secret signature for you.`;
      case 'Helpful, honest':
        return `This runs a notch snug across the rib cage. If you\'re between slots, size up — it lets the cotton breathe and drape with the relaxed movement of its original design.`;
      default:
        return `Made for real life, built to outlast seasons. Our 100% fine cotton weave soft-ages beautifully, retaining that authentic freshly-ironed structure.`;
    }
  };

  const currentScore = getScore(userText);
  const enhancedScore = getScore(getEnhancedText(userText, selectedRegister));

  return (
    <div className="bg-white border border-brand-sand/40 rounded-xl p-5 shadow-xs" id="brand-voice-builder">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-oat pb-4 mb-6">
        <div>
          <h2 className="text-xl font-serif font-semibold text-brand-charcoal flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-clay" />
            Brand Voice Framework & AI Enhancer
          </h2>
          <p className="text-xs text-brand-charcoal/60 mt-1 font-sans">
            Fine-tune the voice matrix and test the dynamic conversion score of your copy.
          </p>
        </div>
        <div className="mt-3 md:mt-0 px-3 py-1 bg-brand-forest/10 rounded-full text-brand-forest font-mono text-[11px] font-semibold tracking-tight uppercase flex items-center gap-1.5 self-start">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-forest animate-pulse"></span>
          Voice Engine Active
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Voice Pillars */}
        <div className="lg:col-span-4 space-y-5 border-r border-brand-oat lg:pr-6">
          <h3 className="text-xs font-mono font-bold uppercase text-brand-charcoal tracking-wider flex items-center gap-1">
            <span>Pillar Weight Matrix</span>
            <HelpCircle className="w-3.5 h-3.5 text-brand-charcoal/40" title="Adjust focus to simulate different high-conversion goals" />
          </h3>

          {/* Slider 1: Desire */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-brand-charcoal flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-brand-accent" />
                Desire (Sensory Hook)
              </span>
              <span className="font-mono font-medium">{weights.desire}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={weights.desire}
              onChange={(e) => setWeights({ ...weights, desire: parseInt(e.target.value) })}
              className="w-full accent-brand-accent h-1 bg-brand-oat rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-[10px] text-brand-charcoal/50 leading-relaxed italic">
              "Describe how it feels, how it works in real life, not just stats."
            </p>
          </div>

          {/* Slider 2: Confidence */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-brand-charcoal flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-forest" />
                Confidence (Trust Signals)
              </span>
              <span className="font-mono font-medium">{weights.confidence}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={weights.confidence}
              onChange={(e) => setWeights({ ...weights, confidence: parseInt(e.target.value) })}
              className="w-full accent-brand-forest h-1 bg-brand-oat rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-[10px] text-brand-charcoal/50 leading-relaxed italic">
              "We trust you. Free shipping, no questions asked policies inside copy."
            </p>
          </div>

          {/* Slider 3: Clarity */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-brand-charcoal flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-brand-clay" />
                Clarity (Real-Fit Specifics)
              </span>
              <span className="font-mono font-medium">{weights.clarity}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={weights.clarity}
              onChange={(e) => setWeights({ ...weights, clarity: parseInt(e.target.value) })}
              className="w-full accent-brand-clay h-1 bg-brand-oat rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-[10px] text-brand-charcoal/50 leading-relaxed italic">
              "Witty, honest, highly factual measurements over vague claims."
            </p>
          </div>

          {/* Register Selector */}
          <div className="space-y-2 pt-2 border-t border-brand-oat">
            <label className="text-xs font-mono font-bold uppercase text-brand-charcoal tracking-wider block">
              Voice Register Tone Preset
            </label>
            <select
              value={selectedRegister}
              onChange={(e) => setSelectedRegister(e.target.value)}
              className="w-full text-xs bg-brand-cream border border-brand-sand bg-no-repeat rounded-lg px-2.5 py-2 font-display focus:outline-none focus:border-brand-clay cursor-pointer"
            >
              <option value="Editorial, mood-setting font-sans">Editorial, mood-setting (Campaigns)</option>
              <option value="Discovery, confident">Discovery, confident (Category Headers)</option>
              <option value="Sensory, specific">Sensory, specific (PDP Copy)</option>
              <option value="Clear, reassuring">Clear, reassuring (Cart & Returns)</option>
              <option value="Playful, incentive-led">Playful, incentive-led (Forms & Email)</option>
              <option value="Urgent, decisive">Urgent, decisive (Sales & Stock Alerts)</option>
              <option value="Warm, valued">Warm, valued (Loyalty Tiers)</option>
              <option value="Helpful, honest">Helpful, honest (Size Calibration)</option>
            </select>
          </div>
        </div>

        {/* Right Side: Interactive Copys Sandbox */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
          {/* Top part: The Compare Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Generic copy input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold uppercase text-brand-charcoal/70">
                  Step 1: Write/Paste Generic Text
                </label>
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full ${
                  currentScore > 70 ? 'bg-emerald-50 text-emerald-700' : currentScore > 45 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                }`}>
                  Score: {currentScore}/100
                </span>
              </div>
              <textarea
                value={userText}
                onChange={(e) => setUserText(e.target.value)}
                className="w-full h-36 p-3 text-xs bg-brand-cream border border-brand-sand/50 rounded-lg font-mono focus:outline-none focus:border-brand-accent resize-none leading-relaxed"
                placeholder="Insert generic boring copy here..."
              />
              <div className="flex flex-wrap gap-1">
                <span className="text-[10px] text-brand-charcoal/50 mr-1.5 self-center">Try presets:</span>
                <button
                  onClick={() => setUserText("Great shirt made of cotton. It looks very beautiful and high quality. Click here to buy now on discount!")}
                  className="px-2 py-0.5 text-[10px] font-sans border border-brand-sand bg-brand-cream hover:bg-brand-oat rounded"
                >
                  "Cotton Shirt"
                </button>
                <button
                  onClick={() => setUserText("We have a 30 day return policy. Read terms of service and submit the form to get started.")}
                  className="px-2 py-0.5 text-[10px] font-sans border border-brand-sand bg-brand-cream hover:bg-brand-oat rounded"
                >
                  "Return Policy"
                </button>
              </div>
            </div>

            {/* Optimized layout */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold uppercase text-brand-forest">
                  Step 2: Conversion Copy Output
                </label>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  Score: {enhancedScore}/100 ✓
                </span>
              </div>
              <div className="w-full h-36 p-3 text-xs bg-brand-oat/40 border border-brand-sand/30 rounded-lg focus:outline-none flex flex-col justify-between select-all group relative leading-relaxed overflow-y-auto">
                <p className="font-serif italic font-medium text-brand-charcoal tracking-wide">
                  "{getEnhancedText(userText, selectedRegister)}"
                </p>
                <div className="mt-2 pt-2 border-t border-brand-oat/50 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-brand-clay">Register: {selectedRegister}</span>
                  <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-brand-forest/90 text-white font-mono font-bold">
                    Lift Optimized
                  </span>
                </div>
              </div>
              <div className="text-[10px] text-brand-charcoal/60 leading-relaxed font-sans bg-brand-cream border border-brand-sand/30 p-2 rounded flex items-start gap-1.5 mt-2">
                <div className="p-0.5 bg-emerald-100 rounded text-emerald-700 font-mono font-bold text-[8px] mt-0.5">Tip</div>
                <span>
                  By replacing hard CTA triggers and generic claims with tactile imagery, we elevated transaction confidence and search relevance instantly.
                </span>
              </div>
            </div>
          </div>

          {/* Bottom segment: Transformation Benchmarks */}
          <div className="pt-4 border-t border-brand-oat">
            <h4 className="text-xs font-mono font-bold uppercase text-brand-charcoal mb-3 flex items-center gap-1">
              <span>Scientific Transformation Benchmarks</span>
              <span className="text-[9px] lowercase text-brand-clay font-normal font-sans">(the psychology in action)</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {TRANSFORMATION_EXAMPLES.map((ex, i) => (
                <div key={i} className="bg-brand-cream border border-brand-sand/30 p-3 rounded-lg flex flex-col justify-between text-xs space-y-2 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 py-0.5 px-2 bg-brand-oat text-[9px] text-brand-charcoal/60 font-mono border-l border-b border-brand-sand/30">
                    {ex.pillar}
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[10px] text-brand-charcoal/40 line-through truncate leading-none">
                      "{ex.before}"
                    </div>
                    <div className="font-mono text-[10.5px] font-semibold text-brand-charcoal flex items-start gap-1">
                      <span className="text-brand-forest">✓</span>
                      <span>"{ex.after}"</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-brand-clay/90 font-sans italic pt-1 border-t border-brand-oat/55">
                    💡 <span className="font-medium">Mechanism:</span> {ex.insight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
