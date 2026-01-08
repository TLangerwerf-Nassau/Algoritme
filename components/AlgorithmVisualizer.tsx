
import React from 'react';
import { RangeOption, GuessRecord } from '../types';

interface AlgorithmVisualizerProps {
  range: RangeOption;
  lowBound: number;
  highBound: number;
  guesses: GuessRecord[];
}

export const AlgorithmVisualizer: React.FC<AlgorithmVisualizerProps> = ({ range, lowBound, highBound, guesses }) => {
  const percentageLow = ((lowBound - 1) / range.max) * 100;
  const percentageHigh = (highBound / range.max) * 100;
  const activeWidth = percentageHigh - percentageLow;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Algoritme Visualisatie</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
            <span className="text-xs font-medium text-slate-600">Mogelijk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 bg-slate-200 rounded-sm"></div>
            <span className="text-xs font-medium text-slate-600">Uitgesloten</span>
          </div>
        </div>
      </div>

      <div className="relative pt-6 pb-2">
        {/* The Range Bar */}
        <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden relative border border-slate-200">
          <div 
            className="absolute h-full bg-blue-500 transition-all duration-500 ease-out"
            style={{ left: `${percentageLow}%`, width: `${activeWidth}%` }}
          ></div>
        </div>

        {/* Labels */}
        <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400">
          <span>1</span>
          <span>{Math.floor(range.max / 2)}</span>
          <span>{range.max}</span>
        </div>

        {/* Dynamic bounds markers */}
        <div 
            className="absolute top-0 transition-all duration-500 ease-out" 
            style={{ left: `${percentageLow}%`, transform: 'translateX(-50%)' }}
        >
            <div className="text-[10px] font-mono text-blue-600 bg-blue-50 px-1 rounded border border-blue-200">{lowBound}</div>
        </div>
        <div 
            className="absolute top-0 transition-all duration-500 ease-out" 
            style={{ left: `${percentageHigh}%`, transform: 'translateX(-50%)' }}
        >
            <div className="text-[10px] font-mono text-blue-600 bg-blue-50 px-1 rounded border border-blue-200">{highBound}</div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2">
          <div className="text-xs text-slate-600 leading-snug">
              Momenteel zijn er nog <span className="font-bold text-blue-600">{highBound - lowBound + 1}</span> mogelijke getallen over van de {range.max}.
          </div>
          <div className="w-full bg-slate-50 rounded-lg p-3 border border-slate-100">
              <p className="text-[11px] text-slate-500 uppercase font-bold mb-1">Strategie tip</p>
              <p className="text-xs text-slate-700 italic">
                "Het beste is om nu <span className="font-bold">{Math.floor((lowBound + highBound) / 2)}</span> te gokken. Dat is precies het midden van de overgebleven reeks."
              </p>
          </div>
      </div>
    </div>
  );
};
