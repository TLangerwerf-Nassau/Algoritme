
import React from 'react';
import { GameState, GuessRecord, RangeOption } from '../types';

interface GameBoardProps {
  gameState: GameState;
  currentGuess: string;
  setCurrentGuess: (val: string) => void;
  handleGuess: (e: React.FormEvent) => void;
  guesses: GuessRecord[];
  targetNumber: number;
  onRestart: () => void;
  range: RangeOption;
  optimalGuesses: number;
  showAlgorithmInfo: boolean;
}

export const GameBoard: React.FC<GameBoardProps> = ({ 
  gameState, currentGuess, setCurrentGuess, handleGuess, guesses, onRestart, range, optimalGuesses, showAlgorithmInfo 
}) => {
  const latestGuess = guesses[0];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full min-h-[400px]">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Maak een gok</h2>
          <p className="text-slate-500 text-sm">Getal tussen 1 en {range.max}.</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Beurten</span>
          <div className="text-2xl font-bold text-blue-600">{guesses.length}</div>
        </div>
      </div>

      {gameState === GameState.WON ? (
        <div className="flex-1 flex flex-col items-center justify-center py-10 text-center animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-2">GEWONNEN!</h3>
          <p className="text-slate-600 mb-6">Je hebt het getal <strong>{latestGuess.value}</strong> geraden in {guesses.length} beurten.</p>
          
          {showAlgorithmInfo && (
            <>
              {guesses.length <= optimalGuesses ? (
                <div className="bg-blue-50 text-blue-700 px-4 py-3 rounded-xl text-sm mb-6 border border-blue-100">
                  Geweldig! Je was even efficiënt of beter dan het algoritme ({optimalGuesses} beurten).
                </div>
              ) : (
                <div className="bg-amber-50 text-amber-700 px-4 py-3 rounded-xl text-sm mb-6 border border-amber-100">
                  Niet slecht! Maar wist je dat het altijd in {optimalGuesses} beurten kan?
                </div>
              )}
            </>
          )}
          
          <button 
            onClick={onRestart}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            Nog een keer
          </button>
        </div>
      ) : (
        <div className="flex-1">
          <form onSubmit={handleGuess} className="flex gap-2 mb-8">
            <input 
              type="number"
              autoFocus
              value={currentGuess}
              onChange={(e) => setCurrentGuess(e.target.value)}
              placeholder={`1-${range.max}`}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-lg font-medium outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
            <button 
              type="submit"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50"
              disabled={!currentGuess}
            >
              GOK
            </button>
          </form>

          <div className="space-y-4">
            {latestGuess && (
              <div className={`p-4 rounded-xl border-2 flex items-center gap-4 animate-in slide-in-from-top-2 duration-300 ${
                latestGuess.result === 'too_high' ? 'bg-red-50 border-red-100' : 'bg-blue-50 border-blue-100'
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  latestGuess.result === 'too_high' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {latestGuess.result === 'too_high' ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" /></svg>
                  )}
                </div>
                <div>
                  <p className="font-bold text-slate-800">{latestGuess.value} is te {latestGuess.result === 'too_high' ? 'HOOG' : 'LAAG'}</p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2 overflow-y-auto max-h-32 p-1">
              {guesses.slice(1).map((g, idx) => (
                <div key={idx} className="bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-200">
                  {g.value} {g.result === 'too_high' ? '↓' : '↑'}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
