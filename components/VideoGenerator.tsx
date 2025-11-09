
import React, { useState, useEffect, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import { VIDEO_ASPECT_RATIO_OPTIONS } from '../constants';
import { AspectRatio } from '../types';
import { fileToBase64 } from '../utils';
import { Button, Card, Loader, Select } from './ui';
import ApiKeySelector from './ApiKeySelector';

const LOADING_MESSAGES = [
    "Warming up the digital canvas...",
    "Choreographing pixels into motion...",
    "This can take a few minutes, good things are worth the wait!",
    "Compositing frames, adding cinematic magic...",
    "Almost there, finalizing the masterpiece...",
];

const VideoGenerator: React.FC = () => {
  const [baseImage, setBaseImage] = useState<File | null>(null);
  const [baseImagePreview, setBaseImagePreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);
  const [error, setError] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      const keySelected = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(keySelected);
    };
    checkKey();
  }, []);

  useEffect(() => {
    let interval: number;
    if (isLoading) {
      interval = window.setInterval(() => {
        setLoadingMessage(prev => {
          const currentIndex = LOADING_MESSAGES.indexOf(prev);
          const nextIndex = (currentIndex + 1) % LOADING_MESSAGES.length;
          return LOADING_MESSAGES[nextIndex];
        });
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const generateVideo = async () => {
    if (!baseImage) {
      setError('Please upload an image to start.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedVideo(null);
    setLoadingMessage(LOADING_MESSAGES[0]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const base64Image = await fileToBase64(baseImage);

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'Animate this image with beautiful, subtle motion.',
        image: {
          imageBytes: base64Image,
          mimeType: baseImage.type,
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio,
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      if (operation.error) {
        throw new Error(operation.error.message);
      }
      
      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) throw new Error("Video URI not found in response.");

      const videoUrl = `${downloadLink}&key=${process.env.API_KEY}`;
      setGeneratedVideo(videoUrl);

    } catch (e: any) {
        if (e.message?.includes("Requested entity was not found")) {
            setError("API Key error. Please select your API Key again.");
            setHasApiKey(false);
        } else {
             setError(`An error occurred: ${e.message}`);
        }
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  if (!hasApiKey) {
    return <ApiKeySelector onKeySelected={() => setHasApiKey(true)} />;
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
             <div className="space-y-4">
                <label htmlFor="video-image-upload" className="cursor-pointer w-full text-center p-4 bg-gray-900 rounded-md border-2 border-dashed border-dark-border">
                    <p className="text-sm font-medium text-gray-400 mb-2">Upload Starting Image</p>
                    {baseImagePreview ? (
                        <img src={baseImagePreview} alt="Image Preview" className="w-full h-auto max-h-64 object-contain rounded-md mx-auto"/>
                    ) : (
                        <div className="w-full h-48 bg-dark-surface rounded-md mx-auto flex items-center justify-center">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </div>
                    )}
                </label>
                <input id="video-image-upload" type="file" accept="image/*" className="hidden" onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        setBaseImage(file);
                        setGeneratedVideo(null);
                        setBaseImagePreview(URL.createObjectURL(file));
                    }
                }} disabled={isLoading}/>
            </div>
             <div className="space-y-4">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the motion or scene (optional)"
                  className="w-full h-32 bg-dark-surface border border-dark-border text-white rounded-md p-3 focus:ring-brand-gold focus:border-brand-gold text-sm"
                  disabled={isLoading || !baseImage}
                />
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Aspect Ratio</label>
                    <Select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as AspectRatio)} disabled={isLoading || !baseImage}>
                      {VIDEO_ASPECT_RATIO_OPTIONS.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
                    </Select>
                 </div>
                 <Button onClick={generateVideo} disabled={isLoading || !baseImage} className="w-full">
                    {isLoading ? 'Generating Video...' : 'Generate Video'}
                 </Button>
            </div>
        </div>
      </Card>

      {isLoading && <div className="flex flex-col items-center justify-center gap-4">
        <Loader />
        <p className="text-amber-400 text-center">{loadingMessage}</p>
      </div>}
      {error && <p className="text-red-400 text-center">{error}</p>}
      
      {generatedVideo && (
        <Card className="text-center">
            <h3 className="text-xl font-semibold text-white mb-4">Your video is ready.</h3>
            <video src={generatedVideo} controls autoPlay loop className="max-w-full mx-auto rounded-lg max-h-[60vh]"/>
             <div className="flex justify-center space-x-4 mt-6">
                <a href={generatedVideo} download="sohan-chobighor-video.mp4">
                    <Button>Download</Button>
                </a>
            </div>
        </Card>
      )}
    </div>
  );
};

export default VideoGenerator;
