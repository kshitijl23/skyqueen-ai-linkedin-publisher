export type WritingStyle = 
  | "Professional and conversational"
  | "Thought leadership"
  | "Educational"
  | "Storytelling"
  | "Concise and authoritative";

export type PostCategory = 
  | "Educational"
  | "Thought leadership"
  | "Career insight"
  | "Technical lesson"
  | "Industry update";

export type PostLength = "Short" | "Medium" | "Long";

export interface PostFormData {
  topic: string;
  writing_style: WritingStyle;
  post_category: PostCategory;
  post_length: PostLength;
}

export interface WebhookConfig {
  generationUrl: string;
  publishingUrl: string;
}

export interface HistoryItem {
  id: string;
  topic: string;
  writing_style: WritingStyle;
  post_category: PostCategory;
  post_length: PostLength;
  generatedAt: string;
  postContent: string;
  status: 'draft' | 'published';
  publishedAt?: string;
}

export interface StatusState {
  type: 'idle' | 'generating' | 'publishing' | 'success' | 'error';
  message?: string;
  details?: string;
}
