import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator, Sparkles, Flame, Check, Dumbbell } from 'lucide-react';

export default function BMICalculator() {
  const [weight, setWeight] = useState(70); // in kg
  const [height, setHeight] = useState(170); // in cm

  const bmiData = useMemo(() => {
    const heightInMeters = height / 100;
    const bmiVal = weight / (heightInMeters * heightInMeters);
    const score = parseFloat(bmiVal.toFixed(1));

    let label = '';
    let color = '';
    let percent = 0;
    let feedback = '';

    if (score < 18.5) {
      label = 'Underweight';
      color = 'text-sky-400 border-sky-400/30 bg-sky-400/5';
      percent = Math.min((score / 18.5) * 25, 25);
      feedback = 'We suggest our "Elite Personal Training" combined with a progressive calorie surplus diet audit. Focus on hyper-trophy movements, joint safety scaling, and restorative recovery routines.';
    } else if (score >= 18.5 && score < 25) {
      label = 'Healthy Weight';
      color = 'text-neon-green border-neon-green/30 bg-neon-green/5';
      percent = 25 + ((score - 18.5) / 6.5) * 25;
      feedback = 'Spectacular metabolic shape! You are primed to conquer our "CrossFit Box Sessions". Expand your athletic ceilings, master Olympic heavy deadlifts, and increase respiratory AMRAP caps.';
    } else if (score >= 25 && score < 30) {
      label = 'Overweight';
      color = 'text-amber-400 border-amber-400/30 bg-amber-400/5';
      percent = 50 + ((score - 25) / 5) * 25;
      feedback = 'Excellent starting block. We recommend activating our "Premium Weight Loss Program" paired with high-tempo "HIIT High Octane". This combination forces maximum metabolic calorie burns.';
    } else {
      label = 'Obese';
      color = 'text-red-500 border-red-500/30 bg-red-400/5';
      percent = 75 + Math.min(((score - 30) / 10) * 25, 25);
      feedback = 'Your transformation starts here. We suggest dedicated "Strategic Diet Consultation" backed by progressive 1-on-1 joint rehabilitation exercises with Coach Rajeev. It is scaled and 100% safe.';
    }

    return { score, label, color, percent, feedback };
  }, [weight, height]);

  return (
    <section id="bmi" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-white/5">
      {/* Glow asset */}
      <div className="absolute right-0 bottom-1/4 w-80 h-80 bg-neon-green/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Descriptive benefits of BMI tracking */}
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
              KINETIC PROFILING
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white tracking-tight leading-tight">
              INTERACTIVE <br className="hidden sm:inline" />
              <span className="text-neon-green text-glow">BMI AUDITER</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
              Body Mass Index is a key initial proxy metrics to audit skeletal weight load distributions. Map your kinetic indexes, find your specific bracket, and follow our tailored certified programming.
            </p>

            {/* Quick specifications checklists */}
            <div className="space-y-3.5 pt-4">
              <div className="flex items-center gap-2.5">
                <div className="h-6 w-6 rounded bg-neon-green/10 border border-neon-green/30 text-neon-green flex items-center justify-center">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs text-gray-300 font-sans font-light">Customized nutritional baseline alignments</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-6 w-6 rounded bg-neon-green/10 border border-neon-green/30 text-neon-green flex items-center justify-center">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs text-gray-300 font-sans font-light">Prevent anatomical joint overloads under load</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-6 w-6 rounded bg-neon-green/10 border border-neon-green/30 text-neon-green flex items-center justify-center">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs text-gray-300 font-sans font-light">Direct consultation pre-assessment pre-fill</span>
              </div>
            </div>
          </div>

          {/* Column 2: The actual calculator card */}
          <div className="lg:col-span-7 bg-white/[0.01] border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur grid grid-cols-1 sm:grid-cols-12 gap-8">
            
            {/* Sliders (LHS) */}
            <div className="sm:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-neon-green font-mono text-[10px] uppercase font-bold tracking-widest">
                <Calculator className="h-4 w-4" />
                <span>INDEX FORMULATION</span>
              </div>

              {/* Weight Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span className="uppercase text-[9px] font-mono">Select Weight</span>
                  <span className="font-display font-medium text-white">{weight} kg</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="150"
                  step="1"
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value))}
                  className="w-full accent-neon-green bg-neutral-800 h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[9px] font-mono text-gray-600">
                  <span>40 KG</span>
                  <span>150 KG</span>
                </div>
              </div>

              {/* Height Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span className="uppercase text-[9px] font-mono">Select Height</span>
                  <span className="font-display font-medium text-white">{height} cm</span>
                </div>
                <input
                  type="range"
                  min="120"
                  max="220"
                  step="1"
                  value={height}
                  onChange={(e) => setHeight(parseInt(e.target.value))}
                  className="w-full accent-neon-green bg-neutral-800 h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[9px] font-mono text-gray-600">
                  <span>120 CM</span>
                  <span>220 CM</span>
                </div>
              </div>
            </div>

            {/* Results Display Area (RHS) */}
            <div className="sm:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
              <div>
                <span className="block text-[8px] font-mono uppercase tracking-widest text-gray-500 font-bold">
                  YOUR FORMULA BMI
                </span>
                
                {/* Score */}
                <span className="block font-display font-black text-5xl sm:text-6xl text-white mt-1.5">
                  {bmiData.score}
                </span>

                {/* Badge Category */}
                <div className={`mt-2 py-1 px-3 border rounded text-[10px] font-mono font-bold tracking-widest uppercase inline-block ${bmiData.color}`}>
                  {bmiData.label}
                </div>
              </div>

              {/* Custom Gauge representation bar */}
              <div className="mt-6">
                <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden relative">
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-neon-green rounded-full transition-all duration-350"
                    style={{ width: `${bmiData.percent}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[8px] font-mono text-gray-600 mt-1">
                  <span>18.5</span>
                  <span>25.0</span>
                  <span>30.0</span>
                </div>
              </div>
            </div>

            {/* Recommendations layout underneath inside the card */}
            <div className="sm:col-span-12 border-t border-white/5 pt-5 space-y-2">
              <span className="font-mono text-[9px] text-neon-green uppercase tracking-wider font-extrabold flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 fill-current" />
                PERSONALIZED CROSSFIT RECOMMENDATION:
              </span>
              <p className="font-sans text-[11px] text-gray-300 leading-relaxed font-light">
                {bmiData.feedback}
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
