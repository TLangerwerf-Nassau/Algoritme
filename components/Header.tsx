
import React from 'react';
import { RANGES, RangeOption } from '../types';

interface HeaderProps {
  selectedRange: RangeOption;
  onRangeChange: (range: RangeOption) => void;
  onRestart: () => void;
  showExtraInfo: boolean;
  setShowExtraInfo: (val: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  selectedRange, 
  onRangeChange, 
  onRestart,
  showExtraInfo,
  setShowExtraInfo
}) => {
  return (
    <header className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Raad het <span className="text-blue-600">Getal</span>
          </h1>
          {showExtraInfo && <p className="text-slate-500 text-sm">Ontdek hoe efficiëntie een spel verandert.</p>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select 
          id="range-select"
          value={selectedRange.max}
          onChange={(e) => {
            const range = RANGES.find(r => r.max === parseInt(e.target.value));
            if (range) onRangeChange(range);
          }}
          className="bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none"
        >
          {RANGES.map((r) => (
            <option key={r.max} value={r.max}>{r.label}</option>
          ))}
        </select>

        <button 
          onClick={() => setShowExtraInfo(!showExtraInfo)}
          className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
            showExtraInfo 
              ? 'bg-blue-50 text-blue-700 hover:bg-blue-100' 
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
          title={showExtraInfo ? "Verberg uitleg" : "Toon uitleg over algoritmes"}
        >
          <svg className={`w-4 h-4 ${showExtraInfo ? 'text-blue-600' : 'text-slate-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {showExtraInfo ? "Verberg Info" : "Toon Info"}
        </button>
        
        <button 
          onClick={onRestart}
          className="bg-slate-900 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors"
        >
          Reset
        </button>
      </div>
    </header>
  );
};
