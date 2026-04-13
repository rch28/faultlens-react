"use client";

import React, { useState } from 'react';
import { ChevronDown, Copy, Check, Clock, Hash, Globe, FileText } from 'lucide-react';
import { ApiError } from './types';

interface TechnicalDetailsProps {
  error: ApiError;
  colorScheme: {
    border: string;
    text: string;
    badge: string;
  };
}

const TechnicalDetails: React.FC<TechnicalDetailsProps> = ({ error, colorScheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const timestamp = error.timestamp || new Date().toISOString();
  const requestId = error.requestId || `req_${Math.random().toString(36).substring(2, 15)}`;

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const copyAll = () => {
    const allDetails = [
      `Error Code: ${error.code}`,
      `Message: ${error.message || 'No message provided'}`,
      `Timestamp: ${timestamp}`,
      `Request ID: ${requestId}`,
      error.url ? `URL: ${error.url}` : '',
      error.details ? `Details: ${error.details}` : '',
      error.stackTrace ? `Stack Trace:\n${error.stackTrace}` : '',
    ].filter(Boolean).join('\n');
    handleCopy(allDetails, 'all');
  };

  const DetailRow: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: string;
    fieldKey: string;
    mono?: boolean;
  }> = ({ icon, label, value, fieldKey, mono = false }) => (
    <div className="flex items-start gap-3 py-2.5 px-3 rounded-lg hover:bg-white/60 transition-colors group">
      <div className="flex-shrink-0 mt-0.5 text-gray-400">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-0.5">{label}</p>
        <p className={`text-sm text-gray-800 break-all ${mono ? 'font-mono' : ''}`}>{value}</p>
      </div>
      <button
        onClick={() => handleCopy(value, fieldKey)}
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-gray-100"
        title="Copy to clipboard"
      >
        {copiedField === fieldKey ? (
          <Check className="w-3.5 h-3.5 text-green-500" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-gray-400" />
        )}
      </button>
    </div>
  );

  return (
    <div className={`mt-6 rounded-xl border ${colorScheme.border} overflow-hidden transition-all duration-300`}>
      {/* Toggle Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-3.5 bg-white/50 hover:bg-white/80 transition-colors"
      >
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-600">Technical Details</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${colorScheme.badge}`}>
            Debug Info
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Expandable Content */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-3 bg-gray-50/80 border-t border-gray-100">
          {/* Copy All Button */}
          <div className="flex justify-end mb-2">
            <button
              onClick={copyAll}
              className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 px-3 py-1.5 rounded-lg hover:bg-white transition-colors"
            >
              {copiedField === 'all' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-green-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy All</span>
                </>
              )}
            </button>
          </div>

          {/* Detail Rows */}
          <div className="space-y-0.5">
            <DetailRow
              icon={<Hash className="w-4 h-4" />}
              label="Error Code"
              value={String(error.code)}
              fieldKey="code"
              mono
            />
            {error.message && (
              <DetailRow
                icon={<FileText className="w-4 h-4" />}
                label="Message"
                value={error.message}
                fieldKey="message"
              />
            )}
            <DetailRow
              icon={<Clock className="w-4 h-4" />}
              label="Timestamp"
              value={new Date(timestamp).toLocaleString('en-US', {
                dateStyle: 'medium',
                timeStyle: 'long',
              })}
              fieldKey="timestamp"
            />
            <DetailRow
              icon={<Hash className="w-4 h-4" />}
              label="Request ID"
              value={requestId}
              fieldKey="requestId"
              mono
            />
            {error.url && (
              <DetailRow
                icon={<Globe className="w-4 h-4" />}
                label="Request URL"
                value={error.url}
                fieldKey="url"
                mono
              />
            )}
            {error.details && (
              <DetailRow
                icon={<FileText className="w-4 h-4" />}
                label="Additional Details"
                value={error.details}
                fieldKey="details"
              />
            )}
          </div>

          {/* Stack Trace */}
          {error.stackTrace && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Stack Trace</p>
                <button
                  onClick={() => handleCopy(error.stackTrace || '', 'stack')}
                  className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {copiedField === 'stack' ? (
                    <Check className="w-3 h-3 text-green-500" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
              <pre className="text-xs font-mono text-gray-600 bg-gray-900 text-gray-300 rounded-lg p-4 overflow-x-auto max-h-48 scrollbar-thin">
                {error.stackTrace}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TechnicalDetails;
