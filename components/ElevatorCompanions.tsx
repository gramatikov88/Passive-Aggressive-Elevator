import React, { useState, useEffect } from 'react';

interface ElevatorCompanionsProps {
  isActive: boolean;
  onPunish: (type: 'cat' | 'cane') => void;
}

export const ElevatorCompanions: React.FC<ElevatorCompanionsProps> = ({ isActive, onPunish }) => {
  // Cat State
  const [catAnger, setCatAnger] = useState(0);
  const [catStatus, setCatStatus] = useState<'calm' | 'hissing' | 'attacked'>('calm');
  
  // Grandpa State
  const [caneAngle, setCaneAngle] = useState(0); // 0 to 90 degrees
  const [caneStatus, setCaneStatus] = useState<'stable' | 'wobbling' | 'fallen'>('stable');

  // Trigger punishment when states change to failure
  useEffect(() => {
    if (catStatus === 'attacked') {
      onPunish('cat');
    }
  }, [catStatus, onPunish]);

  useEffect(() => {
    if (caneStatus === 'fallen') {
      onPunish('cane');
    }
  }, [caneStatus, onPunish]);

  // Loop for game mechanics
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (isActive) {
      interval = setInterval(() => {
        // Cat logic
        setCatAnger(prev => {
          if (prev >= 100) {
            setCatStatus('attacked');
            return 100;
          }
          const newVal = prev + 1.8; // Fills in ~2.8 seconds
          if (newVal > 70) setCatStatus('hissing');
          return newVal;
        });

        // Cane logic
        setCaneAngle(prev => {
          if (prev >= 90) {
            setCaneStatus('fallen');
            return 90;
          }
          const newVal = prev + 1.5; // Falls in ~3.3 seconds
          if (newVal > 45) setCaneStatus('wobbling');
          return newVal;
        });

      }, 50);
    } else {
      // Reset when not active (elevator arrived)
      setCatAnger(0);
      setCatStatus('calm');
      setCaneAngle(0);
      setCaneStatus('stable');
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive]);

  const petCat = () => {
    if (catStatus === 'attacked') return;
    setCatAnger(prev => Math.max(0, prev - 20));
    if (catAnger < 70) setCatStatus('calm');
  };

  const fixCane = () => {
    if (caneStatus === 'fallen') return;
    setCaneAngle(prev => Math.max(0, prev - 35));
    if (caneAngle < 45) setCaneStatus('stable');
  };

  return (
    <div className={`
      bg-zinc-800 rounded-lg p-4 mb-6 border-2 transition-colors duration-300
      ${isActive ? 'border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)]' : 'border-zinc-700 opacity-70 grayscale'}
    `}>
      <h3 className="text-zinc-400 text-xs uppercase font-bold mb-3 flex justify-between">
        <span>Спътници в асансьора</span>
        {isActive && <span className="text-yellow-500 animate-pulse">ИЗИСКВАТ ВНИМАНИЕ!</span>}
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {/* GRANDMA & CAT */}
        <div className="bg-zinc-900/50 p-2 rounded border border-zinc-700 relative overflow-hidden">
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2 relative">
              👵
              <span className={`absolute -bottom-1 -right-1 text-2xl transition-transform duration-200 ${catStatus === 'attacked' ? 'scale-150' : ''}`}>
                {catStatus === 'attacked' ? '😾' : catStatus === 'hissing' ? '😼' : '🐱'}
              </span>
            </div>
            
            {/* Anger Bar */}
            <div className="w-full h-2 bg-gray-700 rounded-full mb-2 overflow-hidden">
              <div 
                className={`h-full transition-all duration-100 ${catStatus === 'attacked' ? 'bg-red-600' : 'bg-orange-500'}`}
                style={{ width: `${catAnger}%` }}
              />
            </div>

            <button
              onClick={petCat}
              disabled={!isActive || catStatus === 'attacked'}
              className={`
                w-full py-1 px-2 rounded text-sm font-bold transition-all
                ${catStatus === 'attacked' 
                  ? 'bg-red-900 text-red-200 cursor-not-allowed' 
                  : 'bg-orange-700 hover:bg-orange-600 text-white active:scale-95'}
              `}
            >
              {catStatus === 'attacked' ? 'ПОЛУДЯ!' : 'Гали котето'}
            </button>
          </div>
          
          {catStatus === 'attacked' && (
            <div className="absolute inset-0 bg-red-900/80 flex items-center justify-center">
              <span className="text-white font-bold rotate-12">ДРАС!</span>
            </div>
          )}
        </div>

        {/* GRANDPA & CANE */}
        <div className="bg-zinc-900/50 p-2 rounded border border-zinc-700 relative overflow-hidden">
           <div className="flex flex-col items-center">
            <div className="text-4xl mb-2 relative flex">
              👴
              {/* Cane Rotation Container */}
              <div 
                className="origin-bottom transition-transform duration-75 ml-1"
                style={{ transform: `rotate(${caneAngle}deg)` }}
              >
                <span className="text-3xl inline-block">🦯</span>
              </div>
            </div>

             {/* Danger Indicator */}
             <div className="text-xs text-center h-4 mb-2 font-mono text-zinc-400">
               {caneStatus === 'fallen' ? <span className="text-red-500 font-bold">ПАДНА!</span> : 
                caneStatus === 'wobbling' ? <span className="text-yellow-500">Пада...</span> : 'Стабилен'}
             </div>

            <button
              onClick={fixCane}
              disabled={!isActive || caneStatus === 'fallen'}
              className={`
                w-full py-1 px-2 rounded text-sm font-bold transition-all
                ${caneStatus === 'fallen' 
                  ? 'bg-zinc-700 text-zinc-500 cursor-not-allowed' 
                  : 'bg-blue-800 hover:bg-blue-700 text-white active:scale-95'}
              `}
            >
              {caneStatus === 'fallen' ? 'ТРАК!' : 'Вдигни бастуна'}
            </button>
          </div>
          
           {caneStatus === 'fallen' && (
            <div className="absolute inset-0 bg-zinc-800/80 flex items-center justify-center">
              <span className="text-white font-bold -rotate-12">ТРЯС!</span>
            </div>
          )}
        </div>
      </div>
      
      {!isActive && (
        <div className="mt-2 text-center text-[10px] text-zinc-500 italic">
          Котката и дядото изискват постоянно внимание докато чакате.
        </div>
      )}
    </div>
  );
};