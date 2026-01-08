
import React, { useRef, useEffect } from 'react';
import { GuessRecord } from '../types';

interface DotGridProps {
  max: number;
  lowBound: number;
  highBound: number;
  guesses: GuessRecord[];
}

export const DotGrid: React.FC<DotGridProps> = ({ max, lowBound, highBound, guesses }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions based on container width
    const containerWidth = canvas.parentElement?.clientWidth || 600;
    const padding = 2;
    
    // Calculate grid layout
    // We want a roughly square or slightly rectangular grid
    const columns = Math.ceil(Math.sqrt(max * 1.5));
    const rows = Math.ceil(max / columns);
    
    const dotSize = Math.max(1, Math.floor((containerWidth - (columns * padding)) / columns));
    const spacing = dotSize + padding;
    
    canvas.width = columns * spacing;
    canvas.height = rows * spacing;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw dots
    for (let i = 1; i <= max; i++) {
      const col = (i - 1) % columns;
      const row = Math.floor((i - 1) / columns);
      const x = col * spacing;
      const y = row * spacing;

      let color = '#e2e8f0'; // Default: greyed out (ruled out)
      
      if (i >= lowBound && i <= highBound) {
        color = '#3b82f6'; // Active range: Blue
      }

      // Highlight guesses
      const guess = guesses.find(g => g.value === i);
      if (guess) {
        if (guess.result === 'correct') {
          color = '#22c55e'; // Correct: Green
        } else {
          color = '#ef4444'; // Guessed: Red
        }
      }

      ctx.fillStyle = color;
      if (dotSize > 2) {
        // Round dots for better look if size permits
        ctx.beginPath();
        ctx.arc(x + dotSize / 2, y + dotSize / 2, dotSize / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Square dots for performance/visibility at tiny scales
        ctx.fillRect(x, y, dotSize, dotSize);
      }
    }
  }, [max, lowBound, highBound, guesses]);

  return (
    <div className="w-full h-full bg-white rounded-2xl p-6 border border-slate-100 shadow-sm overflow-hidden flex flex-col items-center min-h-[500px]">
      <div className="w-full flex justify-between items-center mb-4 px-1">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Zoekruimte Visualisatie</span>
          <span className="text-xs font-semibold text-slate-600">{max} getallen in totaal</span>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
            <span className="text-[10px] text-slate-500 font-bold uppercase">Mogelijk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 bg-slate-200 rounded-full"></div>
            <span className="text-[10px] text-slate-500 font-bold uppercase">Uitgesloten</span>
          </div>
        </div>
      </div>
      <div className="w-full flex-1 overflow-auto flex justify-center scrollbar-hide">
        <canvas 
          ref={canvasRef} 
          className="max-w-full h-fit rounded-lg transition-opacity duration-300 shadow-inner"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <div className="mt-4 w-full flex justify-between items-center text-[10px] text-slate-400 font-medium">
        <span>Start (1)</span>
        <div className="h-px flex-1 bg-slate-100 mx-4"></div>
        <span>Einde ({max})</span>
      </div>
    </div>
  );
};
