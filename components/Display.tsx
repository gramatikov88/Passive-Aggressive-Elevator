import React from 'react';

interface DisplayProps {
  floor: number;
  message: string;
  isLoading: boolean;
}

export const Display: React.FC<DisplayProps> = ({ floor, message, isLoading }) => {
  return (
    <div className="bg-black border-4 border-gray-700 rounded-lg p-6 mb-6 shadow-[0_0_20px_rgba(0,0,0,0.8)] relative overflow-hidden">
      {/* Scanline effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 pointer-events-none bg-[length:100%_4px,3px_100%]"></div>
      
      {/* Floor Number */}
      <div className="flex justify-center mb-4 relative z-20">
        <div className="bg-gray-900 px-8 py-4 rounded border-2 border-red-900 shadow-[0_0_15px_rgba(255,0,0,0.3)]">
           <span className={`font-digital text-7xl md:text-9xl tracking-widest ${floor === 0 ? 'text-green-500 shadow-green-500' : 'text-red-600'} drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]`}>
            {floor.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Message Area */}
      <div className="min-h-[80px] flex items-center justify-center text-center relative z-20">
        {isLoading ? (
          <div className="flex items-center space-x-2 text-yellow-500 font-digital text-2xl animate-pulse">
            <span>ИЗЧИСЛЯВАНЕ НА ОБИДА...</span>
          </div>
        ) : (
          <p className="font-digital text-xl md:text-2xl text-yellow-500 leading-tight uppercase tracking-wide px-4">
            {message || "ИЗБЕРЕТЕ ЕТАЖ."}
          </p>
        )}
      </div>
    </div>
  );
};