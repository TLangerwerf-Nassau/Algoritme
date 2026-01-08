
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { GameState, GuessRecord, RangeOption } from '../types';

interface AIAssistantProps {
  range: RangeOption;
  guesses: GuessRecord[];
  optimalGuesses: number;
  gameState: GameState;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ range, guesses, optimalGuesses, gameState }) => {
  const [insight, setInsight] = useState<string>('Welkom! Ik help je de wetenschap achter het raden te begrijpen.');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Fetch AI insight when game state changes or every few guesses
  useEffect(() => {
    const fetchAIInsight = async () => {
      if (guesses.length === 0 && gameState === GameState.PLAYING) {
        setInsight(`Met een bereik van 1 tot ${range.max} heb je theoretisch slechts ${optimalGuesses} beurten nodig. Start met het getal in het midden!`);
        return;
      }

      if (guesses.length % 3 === 0 && guesses.length > 0 || gameState === GameState.WON) {
        setIsLoading(true);
        try {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          const prompt = `
            Acteer als een computer science professor. We spelen een 'raad het getal' spel.
            Bereik: 1 tot ${range.max}.
            Huidige gokken: ${JSON.stringify(guesses.map(g => ({ v: g.value, r: g.result })))}.
            Status: ${gameState}.
            Theoretisch aantal beurten (O(log n)): ${optimalGuesses}.
            Leg kort uit (max 2 zinnen) in het Nederlands waarom een binaire zoekmethode hier efficiënt is of reageer op de huidige voortgang van de speler. 
            Wees bemoedigend en educatief over algoritmes.
          `;

          const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
          });

          if (response.text) {
            setInsight(response.text.trim());
          }
        } catch (error) {
          console.error("AI Insight error", error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchAIInsight();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guesses.length, gameState]);

  return (
    <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500 rounded-full opacity-20 blur-2xl"></div>
      
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        </div>
        <h3 className="font-bold text-sm uppercase tracking-widest opacity-80">AI Mentor</h3>
      </div>

      <div className="min-h-[60px] flex flex-col justify-center">
        {isLoading ? (
          <div className="flex gap-1 items-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          </div>
        ) : (
          <p className="text-sm font-medium leading-relaxed italic">
            "{insight}"
          </p>
        )}
      </div>
      
      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-[10px] font-bold opacity-60 uppercase">Algoritme: Binary Search</span>
        <span className="text-[10px] font-bold opacity-60">Log2({range.max}) ≈ {optimalGuesses}</span>
      </div>
    </div>
  );
};
