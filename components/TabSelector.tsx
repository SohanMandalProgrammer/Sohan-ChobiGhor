
import React from 'react';
import { AppMode } from '../types';

interface TabSelectorProps {
  activeMode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

const TabSelector: React.FC<TabSelectorProps> = ({ activeMode, onModeChange }) => {
  const modes = Object.values(AppMode);

  return (
    <div className="flex justify-center my-8">
      <div className="bg-dark-surface p-1.5 rounded-lg border border-dark-border flex space-x-2">
        {modes.map((mode) => (
          <button
            key={mode}
            onClick={() => onModeChange(mode)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
              activeMode === mode
                ? 'bg-brand-gold text-black'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabSelector;
