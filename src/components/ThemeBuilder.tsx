import React, { useState, useCallback, useMemo } from 'react';
import {
  Palette,
  Type,
  Layers,
  Download,
  Upload,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Paintbrush,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { ErrorDetail, errorConfigs, serializeTheme, parseTheme } from './errors';
import type { ErrorThemeConfig, ThemeColors, IconVariant, ErrorCodeOverride, ApiError } from './errors/types';
import { toast } from 'sonner';

// ── Preset Themes ───────────────────────────────────────────────────

const presetThemes: Record<string, ErrorThemeConfig> = {
  default: { name: 'Default', iconVariant: 'default', borderRadius: '1rem' },
  midnight: {
    name: 'Midnight',
    iconVariant: 'minimal',
    borderRadius: '0.75rem',
    overrides: {
      404: { colors: { primary: '#6366F1', background: '#EEF2FF', backgroundEnd: '#E0E7FF', border: '#C7D2FE', text: '#4338CA', badgeBg: '#E0E7FF', badgeText: '#4338CA' } },
      500: { colors: { primary: '#7C3AED', background: '#F5F3FF', backgroundEnd: '#EDE9FE', border: '#DDD6FE', text: '#6D28D9', badgeBg: '#EDE9FE', badgeText: '#6D28D9' } },
      401: { colors: { primary: '#2563EB', background: '#EFF6FF', backgroundEnd: '#DBEAFE', border: '#BFDBFE', text: '#1D4ED8', badgeBg: '#DBEAFE', badgeText: '#1D4ED8' } },
      403: { colors: { primary: '#7C3AED', background: '#F5F3FF', backgroundEnd: '#EDE9FE', border: '#DDD6FE', text: '#6D28D9', badgeBg: '#EDE9FE', badgeText: '#6D28D9' } },
    },
  },
  sunset: {
    name: 'Sunset',
    iconVariant: 'filled',
    borderRadius: '1.5rem',
    overrides: {
      404: { colors: { primary: '#EA580C', background: '#FFF7ED', backgroundEnd: '#FFEDD5', border: '#FED7AA', text: '#C2410C', badgeBg: '#FFEDD5', badgeText: '#C2410C' }, title: 'Oops! Page Not Found' },
      500: { colors: { primary: '#DC2626', background: '#FEF2F2', backgroundEnd: '#FEE2E2', border: '#FECACA', text: '#B91C1C', badgeBg: '#FEE2E2', badgeText: '#B91C1C' }, title: 'Server Meltdown' },
      401: { colors: { primary: '#D97706', background: '#FFFBEB', backgroundEnd: '#FEF3C7', border: '#FDE68A', text: '#B45309', badgeBg: '#FEF3C7', badgeText: '#B45309' } },
      403: { colors: { primary: '#DC2626', background: '#FEF2F2', backgroundEnd: '#FEE2E2', border: '#FECACA', text: '#B91C1C', badgeBg: '#FEE2E2', badgeText: '#B91C1C' } },
    },
  },
  forest: {
    name: 'Forest',
    iconVariant: 'minimal',
    borderRadius: '0.5rem',
    overrides: {
      404: { colors: { primary: '#059669', background: '#ECFDF5', backgroundEnd: '#D1FAE5', border: '#A7F3D0', text: '#047857', badgeBg: '#D1FAE5', badgeText: '#047857' }, title: 'Lost in the Woods' },
      500: { colors: { primary: '#B45309', background: '#FFFBEB', backgroundEnd: '#FEF3C7', border: '#FDE68A', text: '#92400E', badgeBg: '#FEF3C7', badgeText: '#92400E' } },
      401: { colors: { primary: '#0D9488', background: '#F0FDFA', backgroundEnd: '#CCFBF1', border: '#99F6E4', text: '#0F766E', badgeBg: '#CCFBF1', badgeText: '#0F766E' } },
      403: { colors: { primary: '#DC2626', background: '#FEF2F2', backgroundEnd: '#FEE2E2', border: '#FECACA', text: '#B91C1C', badgeBg: '#FEE2E2', badgeText: '#B91C1C' } },
    },
  },
  monochrome: {
    name: 'Monochrome',
    iconVariant: 'minimal',
    borderRadius: '0.75rem',
    overrides: {
      404: { colors: { primary: '#374151', background: '#F9FAFB', backgroundEnd: '#F3F4F6', border: '#D1D5DB', text: '#1F2937', badgeBg: '#E5E7EB', badgeText: '#374151' } },
      500: { colors: { primary: '#1F2937', background: '#F9FAFB', backgroundEnd: '#F3F4F6', border: '#D1D5DB', text: '#111827', badgeBg: '#E5E7EB', badgeText: '#1F2937' } },
      401: { colors: { primary: '#4B5563', background: '#F9FAFB', backgroundEnd: '#F3F4F6', border: '#D1D5DB', text: '#374151', badgeBg: '#E5E7EB', badgeText: '#4B5563' } },
      403: { colors: { primary: '#374151', background: '#F9FAFB', backgroundEnd: '#F3F4F6', border: '#D1D5DB', text: '#1F2937', badgeBg: '#E5E7EB', badgeText: '#374151' } },
    },
  },
};

// ── Sample error for preview ────────────────────────────────────────

const previewError: ApiError = {
  code: 404,
  message: "The page or resource you're looking for doesn't exist or may have been moved.",
  details: 'Resource not found: /api/v1/projects/proj_nonexistent',
  requestId: 'req_theme_preview',
  timestamp: new Date().toISOString(),
  url: 'GET /api/v1/projects/proj_nonexistent',
};

// ── Color Picker Row ────────────────────────────────────────────────

const ColorRow: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  description?: string;
}> = ({ label, value, onChange, description }) => (
  <div className="flex items-center gap-3 py-2">
    <div className="relative flex-shrink-0">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-8 rounded-lg border border-gray-200 cursor-pointer appearance-none bg-transparent [&::-webkit-color-swatch-wrapper]:p-0.5 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0"
      />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-semibold text-gray-700">{label}</p>
      {description && <p className="text-[10px] text-gray-400">{description}</p>}
    </div>
    <input
      type="text"
      value={value}
      onChange={(e) => {
        const v = e.target.value;
        if (/^#[0-9a-fA-F]{0,6}$/.test(v)) onChange(v);
      }}
      className="w-20 text-xs font-mono px-2 py-1 rounded-md border border-gray-200 bg-gray-50 text-gray-600 focus:outline-none focus:ring-1 focus:ring-violet-300"
    />
  </div>
);

// ── Main ThemeBuilder Component ─────────────────────────────────────

interface ThemeBuilderProps {
  onRetry?: () => void;
  onGoHome?: () => void;
  onGoBack?: () => void;
  onLogin?: () => void;
  onContactSupport?: () => void;
  onRefresh?: () => void;
}

const ThemeBuilder: React.FC<ThemeBuilderProps> = ({
  onRetry,
  onGoHome,
  onGoBack,
  onLogin,
  onContactSupport,
  onRefresh,
}) => {
  const [theme, setTheme] = useState<ErrorThemeConfig>({ name: 'Custom Theme', iconVariant: 'default', borderRadius: '1rem', overrides: {} });
  const [previewCode, setPreviewCode] = useState<string | number>(404);
  const [expandedCode, setExpandedCode] = useState<string | number | null>(404);
  const [copiedJson, setCopiedJson] = useState(false);
  const [importMode, setImportMode] = useState(false);
  const [importJson, setImportJson] = useState('');
  const [showPresets, setShowPresets] = useState(false);

  const errorCodes: (string | number)[] = [400, 401, 403, 404, 408, 429, 500, 502, 503, 504, 'network', 'unknown'];

  // Get or create override for a code
  const getOverride = useCallback(
    (code: string | number): ErrorCodeOverride => {
      return theme.overrides?.[code] || {};
    },
    [theme]
  );

  const getColors = useCallback(
    (code: string | number): ThemeColors => {
      const defaultConfig = errorConfigs[code] || errorConfigs['unknown'];
      const override = theme.overrides?.[code];
      return {
        primary: override?.colors?.primary || defaultConfig.colorScheme.primary,
        background: override?.colors?.background || '#FFFFFF',
        backgroundEnd: override?.colors?.backgroundEnd || '#F9FAFB',
        border: override?.colors?.border || '#E5E7EB',
        text: override?.colors?.text || defaultConfig.colorScheme.primary,
        badgeBg: override?.colors?.badgeBg || '#F3F4F6',
        badgeText: override?.colors?.badgeText || defaultConfig.colorScheme.primary,
      };
    },
    [theme]
  );

  const updateTheme = useCallback((updates: Partial<ErrorThemeConfig>) => {
    setTheme((prev) => ({ ...prev, ...updates }));
  }, []);

  const updateOverride = useCallback(
    (code: string | number, updates: Partial<ErrorCodeOverride>) => {
      setTheme((prev) => ({
        ...prev,
        overrides: {
          ...prev.overrides,
          [code]: { ...(prev.overrides?.[code] || {}), ...updates },
        },
      }));
    },
    []
  );

  const updateColor = useCallback(
    (code: string | number, key: keyof ThemeColors, value: string) => {
      setTheme((prev) => ({
        ...prev,
        overrides: {
          ...prev.overrides,
          [code]: {
            ...(prev.overrides?.[code] || {}),
            colors: {
              ...(prev.overrides?.[code]?.colors || {}),
              [key]: value,
            },
          },
        },
      }));
    },
    []
  );

  const resetCode = useCallback((code: string | number) => {
    setTheme((prev) => {
      const newOverrides = { ...prev.overrides };
      delete newOverrides[code];
      return { ...prev, overrides: newOverrides };
    });
    toast.success(`Reset ${code} to defaults`);
  }, []);

  const resetAll = useCallback(() => {
    setTheme({ name: 'Custom Theme', iconVariant: 'default', borderRadius: '1rem', overrides: {} });
    toast.success('Theme reset to defaults');
  }, []);

  const applyPreset = useCallback((key: string) => {
    setTheme({ ...presetThemes[key] });
    setShowPresets(false);
    toast.success(`Applied "${presetThemes[key].name}" preset`);
  }, []);

  const exportedJson = useMemo(() => serializeTheme(theme), [theme]);

  const handleCopyJson = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(exportedJson);
      setCopiedJson(true);
      toast.success('Theme JSON copied to clipboard!');
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  }, [exportedJson]);

  const handleImport = useCallback(() => {
    const parsed = parseTheme(importJson);
    if (parsed) {
      setTheme(parsed);
      setImportMode(false);
      setImportJson('');
      toast.success('Theme imported successfully!');
    } else {
      toast.error('Invalid JSON. Please check the format.');
    }
  }, [importJson]);

  const previewErrorObj: ApiError = useMemo(
    () => ({
      ...previewError,
      code: previewCode,
      message: errorConfigs[previewCode]?.description || previewError.message,
    }),
    [previewCode]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      {/* ── Left Panel: Controls ──────────────────────────────────── */}
      <div className="xl:col-span-5 space-y-5">
        {/* Theme Name & Global Settings */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Paintbrush className="w-4 h-4 text-violet-500" />
              Theme Settings
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowPresets(!showPresets)}
                className="text-xs font-medium text-violet-600 hover:text-violet-800 px-2 py-1 rounded-md hover:bg-violet-50 transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Presets
              </button>
              <button
                onClick={resetAll}
                className="text-xs font-medium text-gray-500 hover:text-gray-700 px-2 py-1 rounded-md hover:bg-gray-50 transition-colors flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Presets Dropdown */}
          {showPresets && (
            <div className="px-4 py-3 border-b border-gray-100 bg-violet-50/50">
              <p className="text-xs font-medium text-gray-500 mb-2">Quick Start Presets</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(presetThemes).map(([key, preset]) => (
                  <button
                    key={key}
                    onClick={() => applyPreset(key)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-violet-200 bg-white text-violet-700 hover:bg-violet-100 transition-colors"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 space-y-4">
            {/* Theme Name */}
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">Theme Name</label>
              <input
                type="text"
                value={theme.name || ''}
                onChange={(e) => updateTheme({ name: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300"
                placeholder="My Custom Theme"
              />
            </div>

            {/* Icon Variant */}
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-2 block">Icon Variant</label>
              <div className="grid grid-cols-3 gap-2">
                {(['default', 'minimal', 'filled'] as IconVariant[]).map((variant) => (
                  <button
                    key={variant}
                    onClick={() => updateTheme({ iconVariant: variant })}
                    className={`px-3 py-2.5 text-xs font-semibold rounded-xl border-2 transition-all duration-200 capitalize ${
                      theme.iconVariant === variant
                        ? 'border-violet-500 bg-violet-50 text-violet-700 shadow-sm'
                        : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>

            {/* Border Radius */}
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">
                Border Radius: <span className="text-violet-600 font-mono">{theme.borderRadius}</span>
              </label>
              <input
                type="range"
                min="0"
                max="32"
                step="1"
                value={parseInt(theme.borderRadius || '16')}
                onChange={(e) => updateTheme({ borderRadius: `${e.target.value}px` })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-violet-500"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Sharp</span>
                <span>Rounded</span>
              </div>
            </div>
          </div>
        </div>

        {/* Per-Code Customization */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-violet-500" />
              Error Code Overrides
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Customize colors and text per error code</p>
          </div>

          <div className="divide-y divide-gray-100 max-h-[480px] overflow-y-auto">
            {errorCodes.map((code) => {
              const isExpanded = expandedCode === code;
              const defaultCfg = errorConfigs[code] || errorConfigs['unknown'];
              const override = getOverride(code);
              const colors = getColors(code);
              const hasOverride = !!theme.overrides?.[code] && Object.keys(theme.overrides[code]).length > 0;

              return (
                <div key={String(code)}>
                  {/* Code Header */}
                  <button
                    onClick={() => {
                      setExpandedCode(isExpanded ? null : code);
                      setPreviewCode(code);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50/50 transition-colors"
                  >
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${defaultCfg.colorScheme.badge}`}>
                      {String(code)}
                    </span>
                    <span className="text-sm font-medium text-gray-700 flex-1 text-left">
                      {override.title || defaultCfg.title}
                    </span>
                    {hasOverride && (
                      <span className="w-2 h-2 rounded-full bg-violet-500 flex-shrink-0" />
                    )}
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </button>

                  {/* Expanded Panel */}
                  {isExpanded && (
                    <div className="px-4 pb-4 bg-gray-50/30">
                      <div className="flex justify-end mb-2">
                        <button
                          onClick={() => resetCode(code)}
                          className="text-[10px] font-medium text-gray-400 hover:text-gray-600 flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Reset
                        </button>
                      </div>

                      {/* Text Overrides */}
                      <div className="mb-4 space-y-2">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Type className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-xs font-bold text-gray-600">Text</span>
                        </div>
                        <input
                          type="text"
                          value={override.title || ''}
                          onChange={(e) => updateOverride(code, { title: e.target.value || undefined })}
                          placeholder={defaultCfg.title}
                          className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-violet-200"
                        />
                        <textarea
                          value={override.description || ''}
                          onChange={(e) => updateOverride(code, { description: e.target.value || undefined })}
                          placeholder={defaultCfg.description}
                          rows={2}
                          className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-violet-200 resize-none"
                        />
                        <input
                          type="text"
                          value={override.suggestion || ''}
                          onChange={(e) => updateOverride(code, { suggestion: e.target.value || undefined })}
                          placeholder={defaultCfg.suggestion || 'Suggestion text...'}
                          className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-violet-200"
                        />
                      </div>

                      {/* Color Overrides */}
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <Palette className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-xs font-bold text-gray-600">Colors</span>
                        </div>
                        <div className="space-y-0.5">
                          <ColorRow label="Primary" value={colors.primary || '#3B82F6'} onChange={(v) => updateColor(code, 'primary', v)} description="Buttons & accents" />
                          <ColorRow label="Background" value={colors.background || '#FFFFFF'} onChange={(v) => updateColor(code, 'background', v)} description="Header start" />
                          <ColorRow label="Background End" value={colors.backgroundEnd || '#F9FAFB'} onChange={(v) => updateColor(code, 'backgroundEnd', v)} description="Header end" />
                          <ColorRow label="Border" value={colors.border || '#E5E7EB'} onChange={(v) => updateColor(code, 'border', v)} description="Card border" />
                          <ColorRow label="Title Text" value={colors.text || '#1F2937'} onChange={(v) => updateColor(code, 'text', v)} description="Heading color" />
                          <ColorRow label="Badge BG" value={colors.badgeBg || '#F3F4F6'} onChange={(v) => updateColor(code, 'badgeBg', v)} description="Severity badge" />
                          <ColorRow label="Badge Text" value={colors.badgeText || '#374151'} onChange={(v) => updateColor(code, 'badgeText', v)} description="Badge label" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Export / Import */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-violet-500" />
              Export / Import
            </h3>
            <div className="flex gap-1">
              <button
                onClick={() => setImportMode(false)}
                className={`text-xs font-medium px-2 py-1 rounded-md transition-colors ${
                  !importMode ? 'bg-violet-100 text-violet-700' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <Download className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setImportMode(true)}
                className={`text-xs font-medium px-2 py-1 rounded-md transition-colors ${
                  importMode ? 'bg-violet-100 text-violet-700' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {!importMode ? (
            <div className="p-4">
              <div className="relative">
                <pre className="text-[11px] font-mono text-gray-600 bg-gray-900 text-gray-300 rounded-xl p-4 overflow-auto max-h-64 scrollbar-thin">
                  {exportedJson}
                </pre>
                <button
                  onClick={handleCopyJson}
                  className="absolute top-2 right-2 flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white transition-colors"
                >
                  {copiedJson ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy JSON
                    </>
                  )}
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-2">
                Paste this JSON into your project to use this theme with <code className="text-violet-500">&lt;ErrorThemeProvider&gt;</code> or the <code className="text-violet-500">theme</code> prop.
              </p>
            </div>
          ) : (
            <div className="p-4">
              <textarea
                value={importJson}
                onChange={(e) => setImportJson(e.target.value)}
                placeholder='Paste your theme JSON here...'
                rows={8}
                className="w-full text-[11px] font-mono px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-200 resize-none"
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={handleImport}
                  disabled={!importJson.trim()}
                  className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Import Theme
                </button>
                <button
                  onClick={() => { setImportMode(false); setImportJson(''); }}
                  className="px-3 py-2 text-xs font-medium text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Right Panel: Live Preview ─────────────────────────────── */}
      <div className="xl:col-span-7">
        <div className="sticky top-24 space-y-4">
          {/* Preview Code Selector */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-gray-500">Preview:</span>
            {errorCodes.map((code) => {
              const isActive = String(previewCode) === String(code);
              const defaultCfg = errorConfigs[code] || errorConfigs['unknown'];
              return (
                <button
                  key={String(code)}
                  onClick={() => {
                    setPreviewCode(code);
                    setExpandedCode(code);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                    isActive
                      ? 'bg-violet-500 text-white border-violet-500 shadow-sm'
                      : `${defaultCfg.colorScheme.badge} border-transparent hover:border-gray-200`
                  }`}
                >
                  {String(code)}
                </button>
              );
            })}
          </div>

          {/* Live Preview */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl border border-gray-200 p-4 sm:p-8 min-h-[500px] flex items-center justify-center">
            <div className="w-full" key={`${previewCode}-${theme.iconVariant}-${theme.borderRadius}-${JSON.stringify(theme.overrides?.[previewCode]?.colors)}`}>
              <ErrorDetail
                error={previewErrorObj}
                onRetry={onRetry}
                onGoHome={onGoHome}
                onGoBack={onGoBack}
                onLogin={onLogin}
                onContactSupport={onContactSupport}
                onRefresh={onRefresh}
                showTechnicalDetails={false}
                theme={theme}
              />
            </div>
          </div>

          {/* Usage Code Snippet */}
          <div className="bg-gray-900 rounded-xl p-4 overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500 font-mono">Usage with theme</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    `import { ErrorDetail, ErrorThemeProvider } from './components/errors';\n\nconst theme = ${exportedJson};\n\n// Option A: Provider\n<ErrorThemeProvider theme={theme}>\n  <ErrorDetail error={error} onRetry={retry} />\n</ErrorThemeProvider>\n\n// Option B: Direct prop\n<ErrorDetail error={error} theme={theme} onRetry={retry} />`
                  );
                  toast.success('Usage code copied!');
                }}
                className="text-xs text-gray-400 hover:text-white transition-colors flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                Copy
              </button>
            </div>
            <pre className="text-[11px] font-mono text-gray-400 overflow-x-auto leading-relaxed">
              <code>
                <span className="text-violet-400">{'import'}</span>
                <span className="text-gray-300">{' { ErrorDetail, ErrorThemeProvider } '}</span>
                <span className="text-violet-400">{'from'}</span>
                <span className="text-emerald-400">{" './components/errors'"}</span>
                <span className="text-gray-500">;</span>
                {'\n\n'}
                <span className="text-violet-400">{'const'}</span>
                <span className="text-blue-300">{' theme'}</span>
                <span className="text-gray-500">{' = '}</span>
                <span className="text-amber-300">{`{ name: "${theme.name || 'Custom'}", ... }`}</span>
                <span className="text-gray-500">;</span>
                {'\n\n'}
                <span className="text-gray-500">{'// Option A: Context Provider'}</span>
                {'\n'}
                <span className="text-gray-300">{'<'}</span>
                <span className="text-blue-300">{'ErrorThemeProvider'}</span>
                <span className="text-violet-400">{' theme'}</span>
                <span className="text-gray-500">{'='}</span>
                <span className="text-gray-300">{'{theme}>'}</span>
                {'\n  '}
                <span className="text-gray-300">{'<'}</span>
                <span className="text-blue-300">{'ErrorDetail'}</span>
                <span className="text-violet-400">{' error'}</span>
                <span className="text-gray-500">{'='}</span>
                <span className="text-gray-300">{'{error} />'}</span>
                {'\n'}
                <span className="text-gray-300">{'</'}</span>
                <span className="text-blue-300">{'ErrorThemeProvider'}</span>
                <span className="text-gray-300">{'>'}</span>
                {'\n\n'}
                <span className="text-gray-500">{'// Option B: Direct prop'}</span>
                {'\n'}
                <span className="text-gray-300">{'<'}</span>
                <span className="text-blue-300">{'ErrorDetail'}</span>
                <span className="text-violet-400">{' error'}</span>
                <span className="text-gray-500">{'='}</span>
                <span className="text-gray-300">{'{error}'}</span>
                <span className="text-violet-400">{' theme'}</span>
                <span className="text-gray-500">{'='}</span>
                <span className="text-gray-300">{'{theme} />'}</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeBuilder;
