import React, { useState } from 'react';
import { X, Check, RefreshCw, Send, Radio, Code2, AlertTriangle, HelpCircle } from 'lucide-react';
import { WebhookConfig } from '../types';

interface WebhookModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: WebhookConfig;
  onSaveConfig: (newConfig: WebhookConfig) => void;
}

export const WebhookModal: React.FC<WebhookModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
}) => {
  const [genUrl, setGenUrl] = useState(config.generationUrl);
  const [pubUrl, setPubUrl] = useState(config.publishingUrl);
  const [testResult, setTestResult] = useState<{ type: 'success' | 'error' | 'testing'; msg: string } | null>(null);

  if (!isOpen) return null;

  const DEFAULT_GEN_URL = 'https://n8n-dev.example.com/webhook/skyqueen-linkedin-generate-demo';
  const DEFAULT_PUB_URL = 'https://n8n-dev.example.com/webhook/skyqueen-linkedin-publish-demo';
  
  const handleSave = () => {
    onSaveConfig({
      generationUrl: genUrl.trim() || DEFAULT_GEN_URL,
      publishingUrl: pubUrl.trim() || DEFAULT_PUB_URL,
    });
    setTestResult({ type: 'success', msg: 'Webhook configurations saved successfully!' });
    setTimeout(() => {
      setTestResult(null);
      onClose();
    }, 800);
  };

  const handleReset = () => {
    setGenUrl(DEFAULT_GEN_URL);
    setPubUrl(DEFAULT_PUB_URL);
    setTestResult({ type: 'success', msg: 'Reset to default Production n8n Webhook URLs.' });
  };

  const testGenWebhook = async () => {
    setTestResult({ type: 'testing', msg: 'Sending test ping to Generation Webhook...' });
    try {
      const res = await fetch(genUrl.trim() || DEFAULT_GEN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: 'Test Connection Ping',
          writing_style: 'Professional and conversational',
          post_category: 'Educational',
          post_length: 'Short',
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status} ${res.statusText}: ${errText}`);
      }

      const text = await res.text();
      setTestResult({
        type: 'success',
        msg: `Generation Webhook connected successfully! Received ${text.length} chars response.`,
      });
    } catch (err: any) {
      setTestResult({
        type: 'error',
        msg: `Generation Webhook Test Failed: ${err?.message || String(err)}`,
      });
    }
  };

  const testPubWebhook = async () => {
    setTestResult({ type: 'testing', msg: 'Sending test ping to Publishing Webhook...' });
    try {
      const res = await fetch(pubUrl.trim() || DEFAULT_PUB_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          post: 'Test post content generated via SKYQueen webhook test ping.',
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status} ${res.statusText}: ${errText}`);
      }

      const text = await res.text();
      setTestResult({
        type: 'success',
        msg: `Publishing Webhook connected successfully! Response: "${text.trim()}"`,
      });
    } catch (err: any) {
      setTestResult({
        type: 'error',
        msg: `Publishing Webhook Test Failed: ${err?.message || String(err)}`,
      });
    }
  };

  return (
    <div id="webhook-settings-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-white/30 dark:border-slate-700/80 my-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/60 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-blue-500 animate-pulse" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Webhook Configuration Settings
            </h2>
          </div>
          <button
            id="close-webhook-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-900/60 text-xs text-blue-800 dark:text-blue-200 flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">How SKYQueen Webhooks Work:</p>
              <p>
                When you click <strong>Generate Post</strong> or <strong>Publish Now</strong>, SKYQueen executes standard HTTP POST requests with <code>Content-Type: application/json</code> to these exact URLs.
              </p>
            </div>
          </div>

          {/* Generation Webhook URL Field */}
          <div className="space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5 text-blue-500" />
                Generation Webhook URL
              </span>
              <button
                type="button"
                onClick={testGenWebhook}
                className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                Test Endpoint
              </button>
            </label>
            <input
              id="webhook-generation-url-input"
              type="text"
              value={genUrl}
              onChange={(e) => setGenUrl(e.target.value)}
              placeholder="e.g. /api/webhooks/generate or https://n8n.yourdomain.com/webhook/..."
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 font-mono"
            />
            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Code2 className="w-3 h-3 text-slate-400" /> Payload JSON sent: <code>&#123;"topic", "writing_style", "post_category", "post_length"&#125;</code>
            </div>
          </div>

          {/* Publishing Webhook URL Field */}
          <div className="space-y-2">
            <label className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5 text-indigo-500" />
                Publishing Webhook URL
              </span>
              <button
                type="button"
                onClick={testPubWebhook}
                className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                Test Endpoint
              </button>
            </label>
            <input
              id="webhook-publishing-url-input"
              type="text"
              value={pubUrl}
              onChange={(e) => setPubUrl(e.target.value)}
              placeholder="e.g. /api/webhooks/publish or https://n8n.yourdomain.com/webhook/..."
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 font-mono"
            />
            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Code2 className="w-3 h-3 text-slate-400" /> Payload JSON sent: <code>&#123;"post": "&lt;current edited post&gt;"&#125;</code>
            </div>
          </div>

          {/* Test Feedback Status Box */}
          {testResult && (
            <div
              className={`p-3 rounded-xl text-xs font-medium flex items-center gap-2 animate-fadeIn ${
                testResult.type === 'testing'
                  ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-900'
                  : testResult.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900'
                  : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-900'
              }`}
            >
              {testResult.type === 'testing' && <RefreshCw className="w-4 h-4 animate-spin shrink-0" />}
              {testResult.type === 'success' && <Check className="w-4 h-4 shrink-0 text-emerald-500" />}
              {testResult.type === 'error' && <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />}
              <span className="break-all">{testResult.msg}</span>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200/60 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40">
          <button
            id="reset-webhooks-btn"
            type="button"
            onClick={handleReset}
            className="px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
          >
            Reset to Default
          </button>

          <div className="flex items-center gap-2">
            <button
              id="cancel-webhooks-btn"
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
            >
              Cancel
            </button>
            <button
              id="save-webhooks-btn"
              type="button"
              onClick={handleSave}
              className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              Save Configuration
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
