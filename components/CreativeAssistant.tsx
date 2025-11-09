
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Button, Card, Loader } from './ui';

type AssistantMode = 'enhance' | 'ideas';

const CreativeAssistant: React.FC = () => {
  const [mode, setMode] = useState<AssistantMode>('enhance');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [sources, setSources] = useState<{uri: string, title: string}[]>([]);

  const handleSubmit = async () => {
    if (!input) {
      setError('Please enter some text.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);
    setSources([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      
      if (mode === 'enhance') {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-pro',
          contents: `You are a world-class prompt engineer. Enhance the following user idea into a detailed, visually rich prompt for an AI image generator. Focus on composition, lighting, perspective, and realism. User idea: "${input}"`,
          config: { thinkingConfig: { thinkingBudget: 32768 } }
        });
        setResult(response.text);
      } else { // mode === 'ideas'
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `Provide some creative, up-to-date visual ideas or concepts related to "${input}".`,
          config: { tools: [{ googleSearch: {} }] },
        });
        setResult(response.text);
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (groundingChunks) {
            const webSources = groundingChunks
                .map((chunk: any) => chunk.web)
                .filter(Boolean) as {uri: string, title: string}[];
            setSources(webSources);
        }
      }
    } catch (e: any) {
      setError(`An error occurred: ${e.message}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex justify-center mb-6">
            <div className="bg-dark-surface p-1 rounded-lg border border-dark-border flex space-x-1">
                <button onClick={() => setMode('enhance')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${mode === 'enhance' ? 'bg-brand-gold text-black' : 'text-gray-400 hover:bg-gray-800'}`}>Prompt Enhancer</button>
                <button onClick={() => setMode('ideas')} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${mode === 'ideas' ? 'bg-brand-gold text-black' : 'text-gray-400 hover:bg-gray-800'}`}>Idea Generator</button>
            </div>
        </div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === 'enhance' ? 'Enter a simple idea to enhance...' : 'Enter a topic for creative ideas...'}
          className="w-full h-24 bg-dark-surface border border-dark-border text-white rounded-md p-3 focus:ring-brand-gold focus:border-brand-gold text-sm"
          disabled={isLoading}
        />
        <div className="mt-4 text-center">
            <Button onClick={handleSubmit} disabled={isLoading || !input}>
                {isLoading ? 'Thinking...' : (mode === 'enhance' ? 'Enhance with Pro' : 'Get Ideas')}
            </Button>
        </div>
      </Card>

      {isLoading && <div className="flex justify-center"><Loader /></div>}
      {error && <p className="text-red-400 text-center">{error}</p>}
      
      {result && (
        <Card>
            <h3 className="text-xl font-semibold text-white mb-4">AI Assistant's Response:</h3>
            <div className="prose prose-invert prose-sm text-gray-300 whitespace-pre-wrap">{result}</div>
            {sources.length > 0 && (
                <div className="mt-6">
                    <h4 className="text-lg font-semibold text-brand-gold mb-2">Sources from Google Search:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        {sources.map((source, index) => (
                            <li key={index}>
                                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">{source.title || source.uri}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </Card>
      )}
    </div>
  );
};

export default CreativeAssistant;
