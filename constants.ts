
import { ArtStyle, AspectRatioOption } from './types';

export const ART_STYLES: ArtStyle[] = [
  { id: 'realistic', name: 'Realistic / Photographic', prompt_addition: 'ultra realistic photo, cinematic lighting, 8k uhd' },
  { id: 'digital_art', name: 'Digital Art / Concept Art', prompt_addition: 'digital painting, concept art, vibrant colors, detailed illustration' },
  { id: 'cartoon', name: 'Cartoon / 2D Illustration', prompt_addition: 'cartoon style, 2d illustration, bold outlines, flat colors' },
  { id: 'anime', name: 'Anime / Character Art', prompt_addition: 'anime style, character art, detailed face, dynamic pose' },
  { id: 'fantasy', name: 'Fantasy / Sci-Fi', prompt_addition: 'fantasy art, sci-fi concept, epic scale, otherworldly environment' },
  { id: 'minimalist', name: 'Minimalist / Aesthetic', prompt_addition: 'minimalist aesthetic, clean lines, simple composition, negative space' },
];

export const IMAGE_ASPECT_RATIO_OPTIONS: AspectRatioOption[] = [
    { value: '1:1', label: '1:1 (Square - Profile Pictures)' },
    { value: '16:9', label: '16:9 (Widescreen - YouTube, TV)' },
    { value: '9:16', label: '9:16 (Portrait - Instagram Stories)' },
    { value: '4:3', label: '4:3 (Landscape - Classic Photo)' },
    { value: '3:4', label: '3:4 (Portrait - Classic Photo)' },
];

export const VIDEO_ASPECT_RATIO_OPTIONS: AspectRatioOption[] = [
    { value: '16:9', label: '16:9 (Landscape - Widescreen)' },
    { value: '9:16', label: '9:16 (Portrait - Phone Screen)' },
];
