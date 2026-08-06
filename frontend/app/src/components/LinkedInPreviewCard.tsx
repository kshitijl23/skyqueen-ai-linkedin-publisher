import React, { useState } from 'react';
import { Globe, ThumbsUp, MessageSquare, Repeat2, Send, Bookmark, MoreHorizontal } from 'lucide-react';

interface LinkedInPreviewCardProps {
  content: string;
}

export const LinkedInPreviewCard: React.FC<LinkedInPreviewCardProps> = ({ content }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Helper to highlight hashtags in blue
  const renderFormattedText = (text: string) => {
    if (!text) return <span className="italic text-slate-400">Post preview will appear here...</span>;

    const lines = text.split('\n');
    return lines.map((line, lineIdx) => {
      const words = line.split(' ');
      return (
        <React.Fragment key={lineIdx}>
          {words.map((word, wordIdx) => {
            if (word.startsWith('#')) {
              return (
                <span key={wordIdx} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                  {word}{' '}
                </span>
              );
            }
            return <span key={wordIdx}>{word} </span>;
          })}
          {lineIdx < lines.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  const textLength = content.length;
  const isLong = textLength > 280;
  const displayContent = isLong && !isExpanded ? content.slice(0, 260) + '...' : content;

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-4 sm:p-5 text-slate-800 dark:text-slate-200 transition-all">
      
      {/* Header Profile Info */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-sm border border-white dark:border-slate-800">
            SQ
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 hover:underline cursor-pointer">
                SKYQueen Author
              </h4>
              <span className="text-[10px] text-slate-400">• 1st</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
              Thought Leader & Content Innovator | AI & Tech Insights
            </p>
            <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
              <span>Just now</span>
              <span>•</span>
              <Globe className="w-3 h-3" />
            </div>
          </div>
        </div>

        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Post Text Body */}
      <div className="text-xs sm:text-sm whitespace-pre-wrap leading-relaxed text-slate-800 dark:text-slate-200 mb-3">
        {renderFormattedText(displayContent)}
        {isLong && !isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold text-xs ml-1 cursor-pointer"
          >
            ...see more
          </button>
        )}
      </div>

      {/* Reaction Counts Bar */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-1">
          <div className="flex -space-x-1">
            <span className="w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center text-[8px]">👍</span>
            <span className="w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center text-[8px]">❤️</span>
            <span className="w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center text-[8px]">💡</span>
          </div>
          <span className="hover:underline cursor-pointer">You and 42 others</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hover:underline cursor-pointer">12 comments</span>
          <span>•</span>
          <span className="hover:underline cursor-pointer">5 reposts</span>
        </div>
      </div>

      {/* Engagement Buttons */}
      <div className="grid grid-cols-4 gap-1 text-slate-600 dark:text-slate-400 pt-1 text-xs font-semibold">
        <button className="flex items-center justify-center gap-1.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
          <ThumbsUp className="w-4 h-4 text-blue-500" />
          <span className="hidden sm:inline">Like</span>
        </button>
        <button className="flex items-center justify-center gap-1.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
          <MessageSquare className="w-4 h-4 text-slate-500" />
          <span className="hidden sm:inline">Comment</span>
        </button>
        <button className="flex items-center justify-center gap-1.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
          <Repeat2 className="w-4 h-4 text-slate-500" />
          <span className="hidden sm:inline">Repost</span>
        </button>
        <button className="flex items-center justify-center gap-1.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
          <Send className="w-4 h-4 text-slate-500" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </div>

    </div>
  );
};
