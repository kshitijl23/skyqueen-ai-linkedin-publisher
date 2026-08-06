import React, { useState } from 'react';
import { Sparkles, FileText, Sliders, Layers, Lightbulb, AlertCircle } from 'lucide-react';
import { PostFormData, WritingStyle, PostCategory, PostLength } from '../types';

interface FormSectionProps {
  formData: PostFormData;
  setFormData: React.Dispatch<React.SetStateAction<PostFormData>>;
  onGenerate: () => void;
  isGenerating: boolean;
  topicError: string | null;
  setTopicError: (err: string | null) => void;
}

const WRITING_STYLES: WritingStyle[] = [
  "Professional and conversational",
  "Thought leadership",
  "Educational",
  "Storytelling",
  "Concise and authoritative",
];

const POST_CATEGORIES: PostCategory[] = [
  "Educational",
  "Thought leadership",
  "Career insight",
  "Technical lesson",
  "Industry update",
];

const POST_LENGTHS: PostLength[] = ["Short", "Medium", "Long"];

const TOPIC_SUGGESTIONS = [
  "Lessons learned leading a high-performing engineering team",
  "How AI is transforming product management in 2026",
  "3 strategic shifts for career growth in tech",
  "Why customer feedback loops drive faster innovation",
];

export const FormSection: React.FC<FormSectionProps> = ({
  formData,
  setFormData,
  onGenerate,
  isGenerating,
  topicError,
  setTopicError,
}) => {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.topic || !formData.topic.trim()) {
      setTopicError("Topic is required to generate a post.");
      return;
    }
    setTopicError(null);
    onGenerate();
  };

  const handleTopicChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, topic: e.target.value }));
    if (topicError && e.target.value.trim()) {
      setTopicError(null);
    }
  };

  const handleApplySuggestion = (suggestion: string) => {
    setFormData((prev) => ({ ...prev, topic: suggestion }));
    setTopicError(null);
  };

  return (
    <section id="form-section-card" className="glass-panel rounded-2xl p-6 sm:p-7 transition-all duration-300 relative overflow-hidden shadow-xl">
      {/* Background ambient accent */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex items-center gap-2.5 mb-6 pb-3 border-b border-slate-200/60 dark:border-slate-800/80">
        <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
            Post Parameters
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Define your core topic and tone to craft the perfect LinkedIn narrative
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Field 1: Topic (Required Multiline Textarea) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="topic-input" className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              1. Topic <span className="text-rose-500 font-bold">*</span>
            </label>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {formData.topic.length} characters
            </span>
          </div>

          <div className="relative">
            <textarea
              id="topic-input"
              required
              rows={4}
              value={formData.topic}
              onChange={handleTopicChange}
              onFocus={() => setFocusedField('topic')}
              onBlur={() => setFocusedField(null)}
              placeholder="What topic, achievement, opinion, or takeaway do you want to share on LinkedIn?"
              className={`w-full px-4 py-3 rounded-xl glass-input text-sm font-medium text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 transition-all resize-y min-h-[110px] ${
                topicError
                  ? 'border-rose-500 focus:ring-rose-500/50 bg-rose-50/20'
                  : 'focus:ring-blue-500/50'
              }`}
            />
          </div>

          {/* Validation Error Message */}
          {topicError && (
            <div id="topic-error-msg" className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-semibold animate-fadeIn">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{topicError}</span>
            </div>
          )}

          {/* Topic Quick Suggestions */}
          <div className="pt-1">
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Need inspiration? Try a prompt:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TOPIC_SUGGESTIONS.map((sug, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplySuggestion(sug)}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-blue-100/80 dark:hover:bg-blue-950/50 text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-300 border border-slate-300/80 dark:border-slate-700/80 transition-all cursor-pointer text-left truncate max-w-[280px] shadow-xs"
                >
                  "{sug}"
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dropdowns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          
          {/* Field 2: Writing Style Dropdown */}
          <div className="space-y-2">
            <label htmlFor="writing-style-select" className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              2. Writing Style
            </label>
            <div className="relative">
              <select
                id="writing-style-select"
                value={formData.writing_style}
                onChange={(e) => setFormData((prev) => ({ ...prev, writing_style: e.target.value as WritingStyle }))}
                className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none cursor-pointer pr-10"
              >
                {WRITING_STYLES.map((style) => (
                  <option key={style} value={style} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                    {style}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 dark:text-slate-400">
                ▼
              </div>
            </div>
          </div>

          {/* Field 3: Post Category Dropdown */}
          <div className="space-y-2">
            <label htmlFor="post-category-select" className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              3. Post Category
            </label>
            <div className="relative">
              <select
                id="post-category-select"
                value={formData.post_category}
                onChange={(e) => setFormData((prev) => ({ ...prev, post_category: e.target.value as PostCategory }))}
                className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none cursor-pointer pr-10"
              >
                {POST_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                    {cat}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 dark:text-slate-400">
                ▼
              </div>
            </div>
          </div>

        </div>

        {/* Field 4: Post Length (Three-position selector) */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            4. Post Length
          </label>
          <div id="post-length-selector" className="grid grid-cols-3 p-1 rounded-xl glass-input bg-slate-200/70 dark:bg-slate-800/80 gap-1 border border-slate-300 dark:border-slate-700">
            {POST_LENGTHS.map((len) => {
              const isSelected = formData.post_length === len;
              return (
                <button
                  key={len}
                  type="button"
                  id={`post-length-${len.toLowerCase()}`}
                  onClick={() => setFormData((prev) => ({ ...prev, post_length: len }))}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer text-center ${
                    isSelected
                      ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-md border border-slate-300 dark:border-slate-600'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {len}
                  <span className="block text-[10px] font-semibold opacity-80">
                    {len === 'Short' ? '~150 w' : len === 'Medium' ? '~250 w' : '~450 w'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Primary Button: Generate Post */}
        <div className="pt-2">
          <button
            type="submit"
            id="generate-post-btn"
            disabled={isGenerating}
            className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white shadow-lg shadow-blue-500/25 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              isGenerating
                ? 'bg-blue-400 dark:bg-blue-600 opacity-80 cursor-wait'
                : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.99]'
            }`}
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Generating LinkedIn Post...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Post</span>
              </>
            )}
          </button>
        </div>

      </form>
    </section>
  );
};
