
import React, { useState } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { fileToBase64 } from '../utils';
import { Button, Card, Loader } from './ui';
import { HistoryItem } from '../types';

interface ImageEditorProps {
    onImageEdited: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ onImageEdited }) => {
  const [baseImage, setBaseImage] = useState<File | null>(null);
  const [baseImagePreview, setBaseImagePreview] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setBaseImage(file);
      setEditedImage(null);
      setBaseImagePreview(URL.createObjectURL(file));
    }
  };

  const editImage = async () => {
    if (!baseImage || !editPrompt) {
      setError('Please upload an image and provide an edit instruction.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const base64Image = await fileToBase64(baseImage);
      const imagePart = { inlineData: { mimeType: baseImage.type, data: base64Image } };
      const textPart = { text: editPrompt };
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [imagePart, textPart] },
        config: { responseModalities: [Modality.IMAGE] },
      });

      let imageUrl = '';
      const parts = response.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
            if (part.inlineData) {
                imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                break;
            }
        }
      }
      
      if (imageUrl) {
        setEditedImage(imageUrl);
        onImageEdited({
            imageUrl: imageUrl,
            prompt: editPrompt,
            styleName: 'Edited Image',
        });
      } else {
        throw new Error("Edited image data not found in response.");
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
                <label htmlFor="image-upload" className="cursor-pointer w-full text-center p-4 bg-gray-900 rounded-md border-2 border-dashed border-dark-border">
                    <p className="text-sm font-medium text-gray-400 mb-2">Upload Image to Edit</p>
                    {baseImagePreview ? (
                        <img src={baseImagePreview} alt="Image Preview" className="w-full h-auto max-h-64 object-contain rounded-md mx-auto"/>
                    ) : (
                        <div className="w-full h-48 bg-dark-surface rounded-md mx-auto flex items-center justify-center">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </div>
                    )}
                </label>
                <input id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} disabled={isLoading}/>
            </div>
             <div className="space-y-4">
                <textarea
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  placeholder="How should I edit this image? (e.g., Add a retro filter, remove the person in the background)"
                  className="w-full h-32 bg-dark-surface border border-dark-border text-white rounded-md p-3 focus:ring-brand-gold focus:border-brand-gold text-sm"
                  disabled={isLoading || !baseImage}
                />
                 <Button onClick={editImage} disabled={isLoading || !baseImage || !editPrompt} className="w-full">
                    {isLoading ? 'Editing...' : 'Edit Image'}
                 </Button>
            </div>
        </div>
      </Card>

      {isLoading && <div className="flex justify-center"><Loader /></div>}
      {error && <p className="text-red-400 text-center">{error}</p>}
      
      {editedImage && (
        <Card className="text-center">
            <h3 className="text-xl font-semibold text-white mb-4">Your edited image is ready.</h3>
            <img src={editedImage} alt="Edited art" className="max-w-full mx-auto rounded-lg max-h-[60vh]"/>
             <div className="flex justify-center space-x-4 mt-6">
                <a href={editedImage} download="sohan-chobighor-edited.png">
                    <Button>Download</Button>
                </a>
            </div>
        </Card>
      )}
    </div>
  );
};

export default ImageEditor;
