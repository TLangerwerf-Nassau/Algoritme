
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GameState, GuessRecord, RANGES, RangeOption } from './types';
import { Header } from './components/Header';
import { GameBoard } from './components/GameBoard';
import { AlgorithmVisualizer } from './components/AlgorithmVisualizer';
import { AIAssistant } from './components/AIAssistant';
import { DotGrid } from './components/DotGrid';

const App: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState<RangeOption>(RANGES[2]); // Default 1-100
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [currentGuess, setCurrentGuess] = useState<string>('');
  const [guesses, setGuesses] = useState<GuessRecord[]>([]);
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [lowBound, setLowBound] = useState<number>(1);
  const [highBound, setHighBound] = useState<number>(selectedRange.max);
  const [showExtraInfo, setShowExtraInfo] = useState<boolean>(false);

  // Initialize game
  const startNewGame = useCallback(() => {
    const randomNum = Math.floor(Math.random() * selectedRange.max) + 1;
    setTargetNumber(randomNum);
    setGuesses([]);
    setGameState(GameState.PLAYING);
    setLowBound(1);
    setHighBound(selectedRange.max);
    setCurrentGuess('');
  }, [selectedRange]);

  useEffect(() => {
    startNewGame();
  }, [selectedRange, startNewGame]);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(currentGuess);
    if (isNaN(val) || val < 1 || val > selectedRange.max) return;

    let result: 'too_high' | 'too_low' | 'correct';
    if (val === targetNumber) {
      result = 'correct';
      setGameState(GameState.WON);
    } else if (val > targetNumber) {
      result = 'too_high';
      setHighBound(prev => Math.min(prev, val - 1));
    } else {
      result = 'too_low';
      setLowBound(prev => Math.max(prev, val + 1));
    }

    setGuesses(prev => [{ value: val, result, timestamp: Date.now() }, ...prev]);
    setCurrentGuess('');
  };

  // Theoretical optimal guesses (Binary Search)
  const optimalGuesses = useMemo(() => {
    return Math.ceil(Math.log2(selectedRange.max));
  }, [selectedRange]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 md:p-8 transition-colors duration-500">
      <div className="max-w-7xl w-full flex flex-col gap-6">
        <Header 
          selectedRange={selectedRange} 
          onRangeChange={setSelectedRange} 
          onRestart={startNewGame}
          showExtraInfo={showExtraInfo}
          setShowExtraInfo={setShowExtraInfo}
        />

        <div className={`grid grid-cols-1 ${showExtraInfo ? 'xl:grid-cols-4 lg:grid-cols-3' : 'lg:grid-cols-2'} gap-6 transition-all duration-300`}>
          {/* Left/Main Section: Game Board */}
          <div className="flex flex-col gap-6">
            <GameBoard 
              gameState={gameState}
              currentGuess={currentGuess}
              setCurrentGuess={setCurrentGuess}
              handleGuess={handleGuess}
              guesses={guesses}
              targetNumber={targetNumber}
              onRestart={startNewGame}
              range={selectedRange}
              optimalGuesses={optimalGuesses}
              showAlgorithmInfo={showExtraInfo}
            />
            {showExtraInfo && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <AlgorithmVisualizer 
                  range={selectedRange}
                  lowBound={lowBound}
                  highBound={highBound}
                  guesses={guesses}
                />
              </div>
            )}
          </div>

          {/* Middle/Main Section: Dot Grid */}
          <div className={`${showExtraInfo ? 'xl:col-span-2 lg:col-span-1' : ''} h-full`}>
            <DotGrid 
              max={selectedRange.max}
              lowBound={lowBound}
              highBound={highBound}
              guesses={guesses}
            />
          </div>

          {/* Right Section: AI Assistant and Algorithm Info */}
          {showExtraInfo && (
            <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <AIAssistant 
                range={selectedRange}
                guesses={guesses}
                optimalGuesses={optimalGuesses}
                gameState={gameState}
              />
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-3 text-balance">Waarom dit werkt?</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Een "goed algoritme" zoals <strong>Binary Search</strong> (binair zoeken) halveert bij elke gok de resterende mogelijkheden.
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs font-mono bg-slate-50 p-2 rounded">
                    <span>Lineair (1 voor 1):</span>
                    <span className="text-red-600">O(n)</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono bg-slate-50 p-2 rounded">
                    <span>Binair (Halveren):</span>
                    <span className="text-green-600">O(log n)</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  Bij een bereik van 15.000 heb je lineair maximaal 15.000 beurten nodig. Met een slim algoritme heb je er nooit meer dan 14 nodig!
                </p>
              </div>
            </div>
          )}
        </div>
        
        {!showExtraInfo && (
          <div className="text-center mt-4">
            <button 
              onClick={() => setShowExtraInfo(true)}
              className="text-slate-400 hover:text-blue-600 text-sm font-medium transition-colors underline decoration-dotted underline-offset-4"
            >
              Hoe werkt dit algoritme? Toon uitleg.
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
