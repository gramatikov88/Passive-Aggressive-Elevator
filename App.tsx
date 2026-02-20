import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Display } from './components/Display';
import { ButtonGrid } from './components/ButtonGrid';
import { HistoryLog } from './components/HistoryLog';
import { ElevatorCompanions } from './components/ElevatorCompanions';
import { calculateMove, START_FLOOR } from './utils/gameLogic';
import { getElevatorComment, getWinMessage } from './services/geminiService';
import { GameState, LogEntry } from './types';

const App: React.FC = () => {
  const [currentFloor, setCurrentFloor] = useState<number>(START_FLOOR);
  const [gameState, setGameState] = useState<GameState>(GameState.PLAYING);
  const [message, setMessage] = useState<string>("Асансьорът е в готовност. Изберете етаж, ако смеете.");
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Track punishments during the async wait
  const punishmentRef = useRef<{floors: number, messages: string[]}>({ floors: 0, messages: [] });

  const handlePunish = useCallback((type: 'cat' | 'cane') => {
    if (type === 'cat') {
      punishmentRef.current.floors += 10;
      punishmentRef.current.messages.push("(+10 от котката)");
    } else if (type === 'cane') {
      punishmentRef.current.floors += 5;
      punishmentRef.current.messages.push("(+5 от бастуна)");
    }
  }, []);

  const handleButtonPress = async (buttonNum: number) => {
    if (gameState !== GameState.PLAYING || loading) return;

    // Reset punishment tracker for this turn
    punishmentRef.current = { floors: 0, messages: [] };
    setLoading(true);

    // 1. Calculate the mechanics (deterministic)
    const result = calculateMove(currentFloor, buttonNum);
    
    // 2. AI & Mini-game Wait
    // Enforce minimum 3s wait so the mini-games are playable/loseable
    const minWaitPromise = new Promise(resolve => setTimeout(resolve, 3000));
    
    let aiComment = "";
    try {
        const [commentResult] = await Promise.all([
             result.isWin ? getWinMessage(logs.length + 1) : getElevatorComment(currentFloor, result.nextFloor, buttonNum, result.ruleDescription),
             minWaitPromise
        ]);
        aiComment = commentResult;
    } catch (e) {
        aiComment = "Асансьорът ви игнорира.";
    }

    // 3. Apply Punishments from Mini-games
    let finalFloor = result.nextFloor + punishmentRef.current.floors;
    // Cap at 100
    if (finalFloor > 100) finalFloor = 100;

    // If punishment happened, append to message and possibly cancel win
    let finalMessage = aiComment;
    let isWin = result.isWin;

    if (punishmentRef.current.floors > 0) {
      const punishText = punishmentRef.current.messages.join(" ");
      finalMessage += ` ВНИМАНИЕ: Спътниците създадоха хаос! ${punishText}`;
      
      // If we were going to win, but punishment pushed us up, cancel win
      if (finalFloor > 0) {
        isWin = false;
      }
    }

    // 4. Update State
    setLogs(prev => [
      ...prev,
      {
        id: Date.now(),
        from: currentFloor,
        buttonPressed: buttonNum,
        to: finalFloor,
        message: `${result.ruleDescription} ${punishmentRef.current.floors > 0 ? `[НАКАЗАНИЕ: +${punishmentRef.current.floors}]` : ''}`
      }
    ]);

    setCurrentFloor(finalFloor);
    setMessage(finalMessage);
    setLoading(false);

    if (isWin) {
      setGameState(GameState.WON);
    }
  };

  const handleRestart = () => {
    setCurrentFloor(START_FLOOR);
    setGameState(GameState.PLAYING);
    setLogs([]);
    setMessage("Рестарт на системата... За съжаление, вие сте още тук.");
    punishmentRef.current = { floors: 0, messages: [] };
  };

  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col items-center py-8 px-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-100 mb-2 tracking-tighter">
            THE PASSIVE-AGGRESSIVE ELEVATOR
          </h1>
          <p className="text-gray-400">Цел: Стигнете до Партера (Етаж 0)</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Controls (Button Grid) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="bg-zinc-800 p-2 rounded-2xl shadow-2xl border-4 border-zinc-700">
               <div className="bg-zinc-900 p-1 rounded-xl">
                 <ButtonGrid onPress={handleButtonPress} disabled={loading || gameState === GameState.WON} />
               </div>
            </div>
          </div>

          {/* Right Column: Display & Feedback */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col">
            <Display floor={currentFloor} message={message} isLoading={loading} />
            
            {/* Win Modal / Overlay logic managed inline for simplicity */}
            {gameState === GameState.WON && (
              <div className="bg-green-900/20 border border-green-500 rounded-lg p-6 mb-6 text-center animate-bounce">
                <h2 className="text-2xl text-green-400 font-bold mb-2">ПОБЕДА!</h2>
                <p className="text-green-200 mb-4">Вие напуснахте сградата.</p>
                <button 
                  onClick={handleRestart}
                  className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-6 rounded shadow-[0_0_15px_rgba(74,222,128,0.5)] transition-all"
                >
                  Нова Игра
                </button>
              </div>
            )}
            
            {/* Mini-Games Component: Visible during play */}
            <ElevatorCompanions isActive={loading} onPunish={handlePunish} />

            <HistoryLog logs={logs} />
            
            <div className="mt-4 p-4 bg-yellow-900/20 border border-yellow-700/50 rounded text-xs text-yellow-600/80 font-mono">
              <p>СЪВЕТ: Асансьорът мрази нечетните числа. Внимавайте за котката (+10) и бастуна (+5) докато чакате!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;