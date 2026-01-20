import React, { useState, useCallback } from 'react';
import { convertToRawUrl } from '../utils/githubUtils';
import { Input } from './Input';
import { ArrowRight, Copy, Check, Trash2, ExternalLink, FileCode, Image as ImageIcon, Loader2 } from 'lucide-react';

export const Converter: React.FC = () => {
  const [inputUrl, setInputUrl] = useState('');
  const [outputUrl, setOutputUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  // Preview State
  const [previewType, setPreviewType] = useState<'image' | 'code' | 'unknown' | null>(null);
  const [previewContent, setPreviewContent] = useState<string | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);

  const getFileType = (url: string) => {
    const cleanUrl = url.split('?')[0];
    const ext = cleanUrl.split('.').pop()?.toLowerCase();
    const imageExts = ['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'ico', 'bmp'];
    const codeExts = ['js', 'jsx', 'ts', 'tsx', 'html', 'css', 'json', 'md', 'txt', 'yml', 'yaml', 'xml', 'py', 'rb', 'go', 'rs', 'c', 'cpp', 'h', 'sh', 'bat', 'env', 'gitignore', 'java', 'php', 'sql', 'vue', 'lock', 'toml'];
    
    if (imageExts.includes(ext || '')) return 'image';
    if (codeExts.includes(ext || '')) return 'code';
    return 'unknown';
  };

  const fetchPreview = async (url: string) => {
    setIsPreviewLoading(true);
    setPreviewContent(null);
    try {
        const res = await fetch(url);
        if (res.ok) {
            const text = await res.text();
            setPreviewContent(text.length > 5000 ? text.slice(0, 5000) + '\n... [TRUNCATED]' : text);
        } else {
             setPreviewType('unknown');
        }
    } catch (e) {
        console.error("Preview fetch failed", e);
        setPreviewType('unknown');
    } finally {
        setIsPreviewLoading(false);
    }
  };

  const handleConvert = useCallback(() => {
    setError(null);
    setCopied(false);
    setOutputUrl('');
    setPreviewType(null);
    setPreviewContent(null);

    if (!inputUrl) {
        setError("Please enter a valid GitHub URL.");
        return;
    }

    try {
      const raw = convertToRawUrl(inputUrl);
      
      // UX smoothing delay
      setTimeout(() => {
          setOutputUrl(raw);
          const type = getFileType(raw);
          setPreviewType(type);
          
          if (type === 'image') {
              setPreviewContent(raw);
          } else if (type === 'code') {
              fetchPreview(raw);
          }
      }, 300);

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Unknown system error occurred.');
      }
    }
  }, [inputUrl]);

  const handleClear = useCallback(() => {
      setInputUrl('');
      setOutputUrl('');
      setError(null);
      setCopied(false);
      setPreviewType(null);
      setPreviewContent(null);
  }, []);

  const handleCopy = useCallback(async () => {
    if (!outputUrl) return;
    try {
      await navigator.clipboard.writeText(outputUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  }, [outputUrl]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleConvert();
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-8 animate-fade-in">
        {/* Input Section */}
        <div className="space-y-6">
            <div className="space-y-1">
                <h2 className="text-xl font-semibold text-term-text tracking-tight">Enter GitHub File URL</h2>
                <p className="text-sm text-term-muted">Paste a blob link (e.g. github.com/user/repo/blob/main/img.png)</p>
            </div>

            <Input
                placeholder="https://github.com/..."
                value={inputUrl}
                onChange={(e) => {
                    setInputUrl(e.target.value);
                    if (error) setError(null);
                }}
                onKeyDown={handleKeyDown}
                error={error}
                autoFocus
            />

            <div className="flex items-center gap-4">
                <button
                    onClick={handleConvert}
                    disabled={!inputUrl}
                    className={`
                        relative flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
                        ${!inputUrl 
                            ? 'bg-term-border text-term-muted cursor-not-allowed' 
                            : 'bg-term-accent hover:bg-term-accentHover text-white shadow-lg shadow-term-accent/20 active:translate-y-0.5'
                        }
                    `}
                >
                    <span>Execute</span>
                    <ArrowRight size={16} />
                </button>

                {(inputUrl || outputUrl || error) && (
                    <button
                        onClick={handleClear}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm text-term-muted hover:text-term-error hover:bg-term-error/10 transition-colors"
                    >
                        <Trash2 size={16} />
                        <span>Clear</span>
                    </button>
                )}
            </div>
        </div>

        {/* Output Section */}
        {outputUrl && (
            <div className="animate-slide-up space-y-6 border-t border-term-border pt-8">
                <div className="flex items-center gap-2 text-term-success text-sm font-semibold tracking-wide uppercase">
                    <Check size={14} className="stroke-[3]" />
                    <span>Conversion Successful</span>
                </div>

                <div className="bg-black/30 border border-term-border rounded-xl p-1">
                    <div className="flex items-center justify-between p-3 gap-4">
                        <div className="flex-1 font-mono text-sm text-term-text truncate opacity-90">
                            {outputUrl}
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="relative">
                                <button
                                    onClick={handleCopy}
                                    className="p-2 hover:bg-term-card rounded-md text-term-muted hover:text-white transition-colors relative group"
                                    title="Copy to clipboard"
                                >
                                    {copied ? <Check size={18} className="text-term-success" /> : <Copy size={18} />}
                                </button>
                                
                                {copied && (
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-term-text text-term-bg text-xs font-bold rounded shadow-lg whitespace-nowrap animate-fade-in">
                                        Copied!
                                    </div>
                                )}
                            </div>

                            <a
                                href={outputUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 hover:bg-term-card rounded-md text-term-muted hover:text-white transition-colors"
                                title="Open in new tab"
                            >
                                <ExternalLink size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Preview Panel */}
                {(previewType || isPreviewLoading) && (
                    <div className="space-y-3">
                         <div className="flex items-center gap-2 text-xs font-bold text-term-muted uppercase tracking-wider">
                            {previewType === 'image' ? <ImageIcon size={12} /> : <FileCode size={12} />}
                            <span>Preview Output</span>
                         </div>
                         
                         <div className="bg-term-card/40 border border-term-border rounded-xl p-4 overflow-hidden relative min-h-[120px] flex items-center justify-center">
                            {isPreviewLoading ? (
                                <div className="flex flex-col items-center gap-3 text-term-accent">
                                    <Loader2 className="animate-spin" size={24} />
                                    <span className="text-xs font-mono">FETCHING_BYTES...</span>
                                </div>
                            ) : (
                                <>
                                    {previewType === 'image' && previewContent && (
                                        <div className="relative group">
                                            {/* Transparency Grid Background for images */}
                                            <div className="absolute inset-0 bg-[url('https://raw.githubusercontent.com/checker-bg.png')] opacity-10 rounded-lg -z-10"></div>
                                            <img 
                                                src={previewContent} 
                                                alt="Preview" 
                                                className="max-w-full h-auto max-h-[300px] rounded-lg shadow-xl border border-term-border"
                                            />
                                        </div>
                                    )}
                                    {previewType === 'code' && previewContent && (
                                        <div className="w-full text-left self-start">
                                            <pre className="text-xs sm:text-sm font-mono text-term-text/80 whitespace-pre overflow-x-auto max-h-[300px] scrollbar-thin scrollbar-thumb-term-border scrollbar-track-transparent">
                                                {previewContent}
                                            </pre>
                                        </div>
                                    )}
                                    {previewType === 'unknown' && (
                                        <div className="text-term-muted text-sm italic">
                                            Preview not available for this file type.
                                        </div>
                                    )}
                                </>
                            )}
                         </div>
                    </div>
                )}
            </div>
        )}
    </div>
  );
};