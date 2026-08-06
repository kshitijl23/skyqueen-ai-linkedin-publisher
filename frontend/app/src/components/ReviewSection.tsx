import React, { useState, useEffect } from 'react';
import { Send, Copy, Check, Eye, Edit3, RotateCcw, Trash2, Hash, Smile, AlertCircle, FileCheck } from 'lucide-react';
import { LinkedInPreviewCard } from './LinkedInPreviewCard';

interface ReviewSectionProps {
  postContent: string;
  setPostContent: React.Dispatch<React.SetStateAction<string>>;
  originalGeneratedPost: string;
  onPublish: () => void;
  isPublishing: boolean;
  hasGeneratedResponse: boolean;
}

const COMMON_HASHTAGS = [
  '#Leadership',
  '#Innovation',
  '#AI',
  '#Productivity',
  '#CareerGrowth',
  '#TechCommunity',
  '#FutureOfWork',
];

const QUICK_EMOJIS = ['🚀', '💡', '🔥', '📈', '✨', '⚡', '👇', '🎯'];

export const ReviewSection: React.FC<ReviewSectionProps> = ({
  postContent,
  setPostContent,
  originalGeneratedPost,
  onPublish,
  isPublishing,
  hasGeneratedResponse,
}) => {
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [copied, setCopied] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const charCount = postContent.length;
  const wordCount = postContent.trim() ? postContent.trim().split(/\s+/).length : 0;
  const isOverLimit = charCount > 3000;
  const isEdited = originalGeneratedPost && postContent !== originalGeneratedPost;

  const handleCopy = () => {
    if (!postContent) return;
    navigator.clipboard.writeText(postContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInsertHashtag = (tag: string) => {
    setPostContent((prev) => (prev ? `${prev}\n${tag}` : tag));
  };

  const handleInsertEmoji = (emoji: string) => {
    setPostContent((prev) => `${prev} ${emoji}`);
  };

  const handleRestoreOriginal = () => {
    if (originalGeneratedPost) {
      setPostContent(originalGeneratedPost);
    }
  };

  return (
    <section id="review-section-card" className="glass-panel rounded-2xl p-6 sm:p-7 transition-all duration-300 relative overflow-hidden shadow-xl">
      {/* Ambient background glow */}
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 pb-3 border-b border-slate-200/60 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Edit3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              Review and Edit Your Post
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Refine your generated content or preview how it renders on LinkedIn
            </p>
          </div>
        </div>

        {/* Tab Switcher: Edit vs Preview */}
        <div className="flex items-center p-1 rounded-xl glass-input bg-slate-200/80 dark:bg-slate-800/80 self-start sm:self-auto border border-slate-300 dark:border-slate-700">
          <button
            type="button"
            id="tab-edit-btn"
            onClick={() => setActiveTab('edit')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'edit'
                ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-sm border border-slate-200 dark:border-slate-600'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Editor</span>
          </button>
          <button
            type="button"
            id="tab-preview-btn"
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'preview'
                ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-sm border border-slate-200 dark:border-slate-600'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>LinkedIn Feed Preview</span>
          </button>
        </div>
      </div>

      {/* Main Review Area */}
      {activeTab === 'edit' ? (
        <div className="space-y-3">
          
          {/* Quick Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-300/80 dark:border-slate-700/80 text-xs">
            
            {/* Left helpers: Emojis & Hashtags */}
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-bold text-[11px] mr-1">
                <Smile className="w-3.5 h-3.5 text-amber-500" /> Emojis:
              </div>
              {QUICK_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => handleInsertEmoji(emoji)}
                  disabled={!hasGeneratedResponse && !postContent}
                  className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:scale-110 transition-transform cursor-pointer disabled:opacity-40 shadow-xs"
                  title={`Insert ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>

            {/* Right helpers: Copy, Restore, Clear */}
            <div className="flex items-center gap-2">
              {isEdited && (
                <button
                  type="button"
                  onClick={handleRestoreOriginal}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-[11px] font-bold text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600 cursor-pointer"
                  title="Restore original generated text"
                >
                  <RotateCcw className="w-3 h-3 text-amber-600 dark:text-amber-400" /> Restore Original
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                disabled={!postContent}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-[11px] font-bold text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600 cursor-pointer disabled:opacity-40 shadow-xs"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>

              {postContent && (
                <button
                  type="button"
                  onClick={() => setPostContent('')}
                  className="p-1 rounded hover:bg-rose-100 dark:hover:bg-rose-950/50 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                  title="Clear editor"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>

          {/* Large Editable Text Area (Exact name requested: Review and Edit Your Post) */}
          <div className="relative">
            <textarea
              id="review-post-textarea"
              name="Review and Edit Your Post"
              aria-label="Review and Edit Your Post"
              rows={12}
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder={
                hasGeneratedResponse
                  ? 'Your generated LinkedIn post will appear here for review and editing...'
                  : 'Click "Generate Post" above to produce your tailored LinkedIn content.'
              }
              className={`w-full p-4 rounded-xl glass-input text-sm font-medium text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 font-sans leading-relaxed resize-y min-h-[260px] ${
                isOverLimit ? 'border-rose-500 ring-1 ring-rose-500' : ''
              }`}
            />

            {!postContent && !hasGeneratedResponse && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-6 text-center text-slate-500 dark:text-slate-400">
                <FileCheck className="w-10 h-10 mb-2 opacity-50 text-indigo-600 dark:text-indigo-400" />
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Your generated post will be loaded here</p>
                <p className="text-xs max-w-xs mt-1 font-medium opacity-80">
                  You can edit the wording, adjust formatting, or add hashtags before publishing.
                </p>
              </div>
            )}
          </div>

          {/* Footer Metadata & Stats */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs">
            {/* Quick Hashtag Suggestions */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Hash className="w-3 h-3 text-indigo-500" /> Add Hashtags:
              </span>
              {COMMON_HASHTAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleInsertHashtag(tag)}
                  className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60 transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Word & Character Counter */}
            <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 font-medium self-end sm:self-auto">
              <span>{wordCount} words</span>
              <span>•</span>
              <span className={isOverLimit ? 'text-rose-600 dark:text-rose-400 font-bold' : ''}>
                {charCount} / 3000 chars
              </span>
            </div>
          </div>

        </div>
      ) : (
        /* LinkedIn Preview Tab */
        <div className="space-y-3">
          <LinkedInPreviewCard content={postContent || 'No post content to preview yet.'} />
        </div>
      )}

      {/* Primary Action Button: Publish Now */}
      <div className="pt-6 mt-4 border-t border-slate-200/60 dark:border-slate-800/80">
        <button
          type="button"
          id="publish-now-btn"
          disabled={!postContent || !postContent.trim() || isPublishing}
          onClick={onPublish}
          className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
            !postContent || !postContent.trim() || isPublishing
              ? 'bg-slate-300 dark:bg-slate-800 text-slate-500 dark:text-slate-600 shadow-none cursor-not-allowed opacity-60'
              : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-700 hover:via-teal-700 hover:to-indigo-700 shadow-emerald-500/20 hover:shadow-xl active:scale-[0.99]'
          }`}
        >
          {isPublishing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Publishing Post via Webhook...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Publish Now</span>
            </>
          )}
        </button>

        {!postContent && (
          <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 mt-2 font-medium">
            "Publish Now" will become active once you have content in the editor.
          </p>
        )}
      </div>

    </section>
  );
};
