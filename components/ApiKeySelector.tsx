
import React from 'react';
import { Button, Card } from './ui';

interface ApiKeySelectorProps {
  onKeySelected: () => void;
}

const ApiKeySelector: React.FC<ApiKeySelectorProps> = ({ onKeySelected }) => {
  const handleSelectKey = async () => {
    try {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      onKeySelected();
    } catch (e) {
      console.error("Failed to open API key selector:", e);
    }
  };

  return (
    <Card className="max-w-md mx-auto text-center">
      <h3 className="text-xl font-semibold text-white mb-2">API Key Required</h3>
      <p className="text-gray-400 mb-4">
        Video generation with Veo requires you to select a personal API key. Your key is used securely and only for this session.
      </p>
       <p className="text-xs text-gray-500 mb-4">
        Please ensure your project has billing enabled. For more information, visit{' '}
        <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
          ai.google.dev/gemini-api/docs/billing
        </a>.
      </p>
      <Button onClick={handleSelectKey}>Select API Key</Button>
    </Card>
  );
};

export default ApiKeySelector;
