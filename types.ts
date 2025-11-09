
export enum AppMode {
  GENERATE = 'Generate Image',
  EDIT = 'Edit Image',
  VIDEO = 'Generate Video',
  ASSISTANT = 'Creative Assistant',
  HISTORY = 'History / Gallery',
}

export type ArtStyle = {
  id: string;
  name: string;
  prompt_addition: string;
};

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

export type AspectRatioOption = {
    value: AspectRatio;
    label: string;
};

export type HistoryItem = {
    id: number;
    imageUrl: string;
    prompt: string;
    styleName: string;
    timestamp: number;
};

export type User = {
  uid: string;
  name: string;
  email: string;
  avatar_url: string;
};
