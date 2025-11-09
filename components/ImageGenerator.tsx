
import React, { useState } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { ART_STYLES, IMAGE_ASPECT_RATIO_OPTIONS } from '../constants';
import { ArtStyle, AspectRatio, HistoryItem } from '../types';
import { fileToBase64 } from '../utils';
import { Button, Card, Loader, Select } from './ui';

interface ImageGeneratorProps {
    onImageGenerated: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ onImageGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [styleId, setStyleId] = useState<string>(ART_STYLES[0].id);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [faceReference, setFaceReference] = useState<File | null>(null);
  const [faceReferencePreview, setFaceReferencePreview] = useState<string | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFaceReference(file);
      setFaceReferencePreview(URL.createObjectURL(file));
    }
  };

  const generateImage = async () => {
    if (!prompt) {
      setError('Please enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const selectedStyle = ART_STYLES.find(s => s.id === styleId) as ArtStyle;
      const fullPrompt = `${prompt}, ${selectedStyle.prompt_addition}`;
      
      let imageUrl = '';

      if (faceReference) {
        // Use Gemini Flash Image for face reference
        const base64Image = await fileToBase64(faceReference);
        const imagePart = { inlineData: { mimeType: faceReference.type, data: base64Image } };
        const textPart = { text: `Generate an image based on this prompt: "${fullPrompt}". The person's face in the generated image MUST be 100% identical to the face in the provided reference image. Adapt the pose, outfit, and environment as described in the prompt while preserving the facial identity and realism.` };
        
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: { parts: [imagePart, textPart] },
          config: { responseModalities: [Modality.IMAGE] },
        });

        const parts = response.candidates?.[0]?.content?.parts;
        if (parts) {
            for (const part of parts) {
                if (part.inlineData) {
                    imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                    break;
                }
            }
        }
      } else {
        // Use Imagen for standard generation
        const response = await ai.models.generateImages({
          model: 'imagen-4.0-generate-001',
          prompt: fullPrompt,
          config: {
            numberOfImages: 1,
            aspectRatio: aspectRatio,
            outputMimeType: 'image/png',
          },
        });
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        imageUrl = `data:image/png;base64,${base64ImageBytes}`;
      }

      if (!imageUrl) throw new Error("Image data not found in response.");
      setGeneratedImage(imageUrl);
      
      onImageGenerated({
        imageUrl: imageUrl,
        prompt: prompt,
        styleName: selectedStyle.name,
      });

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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to see — I'll visualize it."
              className="w-full h-32 bg-dark-surface border border-dark-border text-white rounded-md p-3 focus:ring-brand-gold focus:border-brand-gold text-sm"
              disabled={isLoading}
            />
             <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Art Style</label>
                <Select value={styleId} onChange={(e) => setStyleId(e.target.value)} disabled={isLoading}>
                  {ART_STYLES.map(style => <option key={style.id} value={style.id}>{style.name}</option>)}
                </Select>
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Aspect Ratio</label>
                <Select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as AspectRatio)} disabled={isLoading || !!faceReference}>
                  {IMAGE_ASPECT_RATIO_OPTIONS.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
                </Select>
                 {faceReference && <p className="text-xs text-amber-400">Aspect ratio is determined by the reference image.</p>}
            </div>
          </div>
          <div className="space-y-4 flex flex-col items-center justify-center bg-gray-900 p-4 rounded-md border-2 border-dashed border-dark-border">
              <label htmlFor="face-upload" className="cursor-pointer w-full text-center">
                <p className="text-sm font-medium text-gray-400 mb-2">Face Reference (Optional)</p>
                {faceReferencePreview ? (
                    <img src={faceReferencePreview} alt="Face Preview" className="w-24 h-24 object-cover rounded-md mx-auto"/>
                ) : (
                    <div className="w-24 h-24 bg-dark-surface rounded-md mx-auto flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                )}
                 <p className="text-xs text-gray-500 mt-2">Upload a face to keep it 100% identical.</p>
              </label>
              <input id="face-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} disabled={isLoading}/>
          </div>
        </div>
        <div className="mt-6 text-center">
          <Button onClick={generateImage} disabled={isLoading || !prompt}>
            {isLoading ? 'Generating...' : 'Generate Image'}
          </Button>
        </div>
      </Card>

      {isLoading && <div className="flex justify-center"><Loader /></div>}
      {error && <p className="text-red-400 text-center">{error}</p>}

      {generatedImage && (
        <Card className="text-center">
            <h3 className="text-xl font-semibold text-white mb-4">Your image is ready.</h3>
            <img src={generatedImage} alt="Generated art" className="max-w-full mx-auto rounded-lg max-h-[60vh]"/>
            <div className="flex justify-center space-x-4 mt-6">
                <Button onClick={generateImage} variant="secondary" disabled={isLoading}>
                    {isLoading ? 'Remixing...' : 'Remix'}
                </Button>
                <a href={generatedImage} download="sohan-chobighor-art.png">
                    <Button>Download</Button>
                </a>
            </div>
        </Card>
      )}
    </div>
  );
};

export default ImageGenerator;
