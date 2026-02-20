import React, { useRef, useEffect } from 'react';
import { LogEntry } from '../types';

interface HistoryLogProps {
  logs: LogEntry[];
}

export const HistoryLog: React.FC<HistoryLogProps> = ({ logs }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm shadow-md mt-6">
      <h3 className="text-gray-400 border-b border-gray-700 pb-2 mb-2 sticky top-0 bg-gray-900">СИСТЕМЕН ЛОГ</h3>
      <div className="space-y-2">
        {logs.length === 0 && <span className="text-gray-600 italic">Няма данни...</span>}
        {logs.map((log) => (
          <div key={log.id} className="border-l-2 border-yellow-600 pl-2">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Бутон [{log.buttonPressed}]</span>
              <span>{log.from} &rarr; {log.to}</span>
            </div>
            <p className="text-gray-300">{log.message}</p>
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
};