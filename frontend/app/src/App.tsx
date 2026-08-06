import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FormSection } from './components/FormSection';
import { ReviewSection } from './components/ReviewSection';
import { StatusBanner } from './components/StatusBanner';
import { WebhookModal } from './components/WebhookModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { PostFormData, WebhookConfig, HistoryItem, StatusState } from './types';
import { Sparkles, Linkedin, ShieldCheck } from 'lucide-react';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('skyqueen_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply dark mode class to html element & update page title
  useEffect(() => {
    document.title = 'SKYQueen LinkedIn Publisher - AI-Powered LinkedIn Post Generator and Publisher';
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('skyqueen_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('skyqueen_theme', 'light');
    }
  }, [darkMode]);

  // Form state
  const [formData, setFormData] = useState<PostFormData>({
    topic: '',
    writing_style: 'Professional and conversational',
    post_category: 'Educational',
    post_length: 'Medium',
  });

  const [topicError, setTopicError] = useState<string | null>(null);

  const DEFAULT_GENERATION_URL ='https://n8n-dev.example.com/webhook/skyqueen-linkedin-generate-demo';
  const DEFAULT_PUBLISH_URL = 'https://n8n-dev.example.com/webhook/skyqueen-linkedin-publish-demo';

  // Webhook config state
  const [webhookConfig, setWebhookConfig] = useState<WebhookConfig>(() => {
    const saved = localStorage.getItem('skyqueen_webhooks');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.generationUrl.includes('webhook-test') || parsed.generationUrl === '/api/webhooks/generate') {
          parsed.generationUrl = DEFAULT_GENERATION_URL;
        }
        if (parsed.publishingUrl.includes('webhook-test') || parsed.publishingUrl === '/api/webhooks/publish') {
          parsed.publishingUrl = DEFAULT_PUBLISH_URL;
        }
        return parsed;
      } catch (e) {
        console.error('Failed to parse saved webhooks config:', e);
      }
    }
    return {
      generationUrl: DEFAULT_GENERATION_URL,
      publishingUrl: DEFAULT_PUBLISH_URL,
    };
  });

  const [isWebhookModalOpen, setIsWebhookModalOpen] = useState(false);

  // Post generation & review state
  const [postContent, setPostContent] = useState<string>('');
  const [originalGeneratedPost, setOriginalGeneratedPost] = useState<string>('');
  const [hasGeneratedResponse, setHasGeneratedResponse] = useState<boolean>(false);

  // History state
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('skyqueen_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse history:', e);
      }
    }
    return [];
  });

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Status & Notification state
  const [status, setStatus] = useState<StatusState>({ type: 'idle' });

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('skyqueen_history', JSON.stringify(history));
  }, [history]);

  // Save webhook config to localStorage
  const handleSaveWebhookConfig = (newConfig: WebhookConfig) => {
    setWebhookConfig(newConfig);
    localStorage.setItem('skyqueen_webhooks', JSON.stringify(newConfig));
  };

  // 1. Generate Post Action
  const handleGeneratePost = async () => {
    if (!formData.topic || !formData.topic.trim()) {
      setTopicError('Topic is required before generating a post.');
      return;
    }

    setTopicError(null);
    const targetGenerationUrl = webhookConfig.generationUrl || DEFAULT_GENERATION_URL;

    setStatus({
      type: 'generating',
      message: 'Generating your LinkedIn post via Webhook...',
      details: `Sending request to: ${targetGenerationUrl}`,
    });

    try {
      const payload = {
        topic: formData.topic.trim(),
        writing_style: formData.writing_style,
        post_category: formData.post_category,
        post_length: formData.post_length,
      };

      // Standard fetch request - no cors override, strict Content-Type header
      const response = await fetch(targetGenerationUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let errBody = '';
        try {
          errBody = await response.text();
        } catch (e) {
          errBody = response.statusText;
        }
        throw new Error(`HTTP ${response.status} (${response.statusText}): ${errBody || 'Generation webhook request failed'}`);
      }

      // Read plain-text response returned by the webhook
      const textResponse = await response.text();

      if (!textResponse || !textResponse.trim()) {
        throw new Error('Webhook returned an empty response. Please verify your webhook logic.');
      }

      // Handle plain-text response
      let cleanContent = textResponse.trim();
      
      // If the webhook wrapped it in JSON like {"text": "..."}, extract it gracefully
      if (cleanContent.startsWith('{') && cleanContent.endsWith('}')) {
        try {
          const parsed = JSON.parse(cleanContent);
          if (parsed.text) cleanContent = parsed.text;
          else if (parsed.post) cleanContent = parsed.post;
          else if (parsed.content) cleanContent = parsed.content;
          else if (parsed.response) cleanContent = parsed.response;
        } catch (e) {
          // Keep as plain text if JSON parse fails
        }
      }

      setPostContent(cleanContent);
      setOriginalGeneratedPost(cleanContent);
      setHasGeneratedResponse(true);

      // Add to history
      const newHistoryItem: HistoryItem = {
        id: `sky_${Date.now()}`,
        topic: formData.topic,
        writing_style: formData.writing_style,
        post_category: formData.post_category,
        post_length: formData.post_length,
        generatedAt: new Date().toISOString(),
        postContent: cleanContent,
        status: 'draft',
      };

      setHistory((prev) => [newHistoryItem, ...prev]);

      setStatus({
        type: 'success',
        message: 'Post generated successfully!',
        details: 'Review and edit your generated LinkedIn post below before publishing.',
      });

      // Smooth scroll to Review section
      setTimeout(() => {
        const reviewEl = document.getElementById('review-section-card');
        if (reviewEl) {
          reviewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);

    } catch (err: any) {
      console.error('Post generation webhook error:', err);
      // Surface the real browser error
      const errorMessage = err instanceof Error ? err.message : String(err);
      setStatus({
        type: 'error',
        message: 'Failed to generate post via webhook',
        details: errorMessage,
      });
    }
  };

  // 2. Publish Now Action
  const handlePublishNow = async () => {
    if (!postContent || !postContent.trim()) {
      setStatus({
        type: 'error',
        message: 'Cannot publish an empty post.',
        details: 'Please ensure there is text inside the review area before publishing.',
      });
      return;
    }

    const targetPublishUrl = webhookConfig.publishingUrl || DEFAULT_PUBLISH_URL;

    setStatus({
      type: 'publishing',
      message: 'Publishing your post...',
      details: `Sending payload to: ${targetPublishUrl}`,
    });

    try {
      // 1. Send current edited text from the text area (postContent)
      // 2. Exact JSON structure: { "post": "<current edited text>" }
      const payload = {
        post: postContent,
      };

      // 3 & 4. Send HTTP POST request with Content-Type: application/json
      const response = await fetch(targetPublishUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let errBody = '';
        try {
          const jsonErr = await response.json();
          errBody = typeof jsonErr === 'string' 
            ? jsonErr 
            : jsonErr.message || jsonErr.error || JSON.stringify(jsonErr);
        } catch (e) {
          try {
            errBody = await response.text();
          } catch (e2) {
            errBody = response.statusText;
          }
        }
        throw new Error(`HTTP ${response.status} (${response.statusText}): ${errBody || 'Publishing request failed'}`);
      }

      // 6. Wait for response & parse JSON
      const responseText = await response.text();
      let resJson: any = null;
      try {
        if (responseText && responseText.trim()) {
          resJson = JSON.parse(responseText);
        }
      } catch (e) {
        console.warn('Webhook response was not JSON:', responseText);
      }

      if (Array.isArray(resJson) && resJson.length > 0) {
        resJson = resJson[0];
      }

      // Check if response explicitly returned success: false or an error object
      if (resJson && (resJson.success === false || resJson.status === 'error' || resJson.error)) {
        const errorMsg = resJson.error || resJson.message || resJson.details || 'Publishing webhook returned failure status.';
        throw new Error(typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg));
      }

      // Update history item status if present
      setHistory((prev) =>
        prev.map((item) => {
          if (item.postContent === originalGeneratedPost || item.postContent === postContent) {
            return {
              ...item,
              status: 'published',
              publishedAt: new Date().toISOString(),
            };
          }
          return item;
        })
      );

      // 7. When success is true, display: The approved post was published successfully.
      setStatus({
        type: 'success',
        message: 'The approved post was published successfully.',
        details: resJson && resJson.message
          ? String(resJson.message)
          : (responseText.trim() || 'Post published successfully to the LinkedIn n8n webhook.'),
      });

    } catch (err: any) {
      console.error('Publishing webhook error:', err);
      // 8. If the request fails, display actual error without claiming that publishing succeeded
      const errorMessage = err instanceof Error ? err.message : String(err);
      setStatus({
        type: 'error',
        message: 'Publishing Failed',
        details: errorMessage,
      });
    }
  };

  // Select item from history
  const handleSelectHistoryItem = (item: HistoryItem) => {
    setFormData({
      topic: item.topic,
      writing_style: item.writing_style,
      post_category: item.post_category,
      post_length: item.post_length,
    });
    setPostContent(item.postContent);
    setOriginalGeneratedPost(item.postContent);
    setHasGeneratedResponse(true);
    setStatus({
      type: 'success',
      message: 'Loaded post from history into editor.',
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('skyqueen_history');
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      
      {/* Top Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenWebhookSettings={() => setIsWebhookModalOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={history.length}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 mb-12 flex-1 w-full space-y-8">
        
        {/* Status Notification Banner */}
        <StatusBanner
          status={status}
          onClearStatus={() => setStatus({ type: 'idle' })}
        />

        {/* Form and Review Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Input Form (5 cols on lg) */}
          <div className="lg:col-span-5 w-full">
            <FormSection
              formData={formData}
              setFormData={setFormData}
              onGenerate={handleGeneratePost}
              isGenerating={status.type === 'generating'}
              topicError={topicError}
              setTopicError={setTopicError}
            />
          </div>

          {/* Right Column: Review & Edit Area (7 cols on lg) */}
          <div className="lg:col-span-7 w-full">
            <ReviewSection
              postContent={postContent}
              setPostContent={setPostContent}
              originalGeneratedPost={originalGeneratedPost}
              onPublish={handlePublishNow}
              isPublishing={status.type === 'publishing'}
              hasGeneratedResponse={hasGeneratedResponse}
            />
          </div>

        </div>

      </main>

      {/* Modals & Drawers */}
      <WebhookModal
        isOpen={isWebhookModalOpen}
        onClose={() => setIsWebhookModalOpen(false)}
        config={webhookConfig}
        onSaveConfig={handleSaveWebhookConfig}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectHistoryItem={handleSelectHistoryItem}
        onClearHistory={handleClearHistory}
        onDeleteItem={handleDeleteHistoryItem}
      />

      {/* Footer */}
      <footer className="w-full border-t border-slate-200/60 dark:border-slate-800/80 py-6 glass-panel mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2 font-medium">
            <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span><strong>SKYQueen LinkedIn Publisher</strong> — AI-Powered LinkedIn Post Generator and Publisher</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsWebhookModalOpen(true)}
              className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer font-medium"
            >
              Webhook Settings
            </button>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> No Credentials Exposed
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
