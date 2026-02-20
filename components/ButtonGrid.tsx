import React from 'react';

interface ButtonGridProps {
  onPress: (num: number) => void;
  disabled: boolean;
}

export const ButtonGrid: React.FC<ButtonGridProps> = ({ onPress, disabled }) => {
  // Generate numbers 1 to 100
  const buttons = Array.from({ length: 100 }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 md:gap-3 p-4 bg-zinc-800 rounded-xl shadow-inner border border-zinc-700">
      {buttons.map((num) => (
        <button
          key={num}
          onClick={() => onPress(num)}
          disabled={disabled}
          className={`
            aspect-square rounded-full flex items-center justify-center
            font-bold text-sm md:text-base transition-all duration-200
            border-2
            ${disabled 
              ? 'bg-gray-700 border-gray-600 text-gray-500 cursor-not-allowed' 
              : 'bg-zinc-200 border-zinc-400 text-zinc-800 hover:bg-white hover:border-yellow-400 hover:shadow-[0_0_10px_rgba(250,204,21,0.6)] active:scale-95 active:bg-yellow-200'
            }
            shadow-lg
          `}
        >
          {num}
        </button>
      ))}
    </div>
  );
};