"use client";

import React, { useState, useEffect } from 'react';
import {
  RotateCcw,
  Home,
  LogIn,
  Headphones,
  ArrowLeft,
  RefreshCw,
  Loader2,
  AlertTriangle,
  AlertCircle,
  Info,
} from 'lucide-react';
import { ErrorDetailProps, ActionType, ErrorSeverity, IconVariant } from './types';
import { iconMap } from './AnimatedIcons';
import { minimalIconMap, filledIconMap } from './AlternativeIcons';
import { useErrorTheme, resolveErrorConfig } from './ErrorThemeContext';
import TechnicalDetails from './TechnicalDetails';


const actionIcons: Record<ActionType, React.ReactNode> = {
  retry: <RotateCcw className="w-4 h-4" />,
  goHome: <Home className="w-4 h-4" />,
  login: <LogIn className="w-4 h-4" />,
  contactSupport: <Headphones className="w-4 h-4" />,
  goBack: <ArrowLeft className="w-4 h-4" />,
  refresh: <RefreshCw className="w-4 h-4" />,
};

const severityIcons: Record<ErrorSeverity, React.ReactNode> = {
  critical: <AlertTriangle className="w-4 h-4" />,
  warning: <AlertCircle className="w-4 h-4" />,
  info: <Info className="w-4 h-4" />,
};

const severityLabels: Record<ErrorSeverity, string> = {
  critical: 'Critical Error',
  warning: 'Warning',
  info: 'Information',
};

/** Get icon component based on variant and type */
function getIconComponent(
  iconType: string,
  variant: IconVariant = 'default',
  customIcons?: Record<string, React.ComponentType>,
  overrideIcon?: React.ComponentType
): React.FC {
  // Custom override icon takes highest priority
  if (overrideIcon) return overrideIcon as React.FC;
  // Custom icons map from theme
  if (customIcons?.[iconType]) return customIcons[iconType] as React.FC;
  // Variant-based selection
  switch (variant) {
    case 'minimal':
      return minimalIconMap[iconType] || minimalIconMap['unknown'];
    case 'filled':
      return filledIconMap[iconType] || filledIconMap['unknown'];
    default:
      return iconMap[iconType] || iconMap['unknown'];
  }
}

const ErrorDetail: React.FC<ErrorDetailProps> = ({
  error,
  onRetry,
  onGoHome,
  onGoBack,
  onLogin,
  onContactSupport,
  onRefresh,
  showTechnicalDetails = true,
  compact = false,
  className = '',
  theme: themeProp,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [loadingAction, setLoadingAction] = useState<ActionType | null>(null);

  // Theme from prop takes priority over context
  const contextTheme = useErrorTheme();
  const activeTheme = themeProp || contextTheme;

  // Resolve config with theme overrides
  const { config, override, resolvedStyles } = resolveErrorConfig(error.code, activeTheme);

  // Determine icon variant
  const iconVariant: IconVariant = activeTheme?.iconVariant || 'default';
  const IconComponent = getIconComponent(
    config.iconType,
    iconVariant,
    activeTheme?.customIcons,
    override?.customIcon
  );

  // Border radius from theme
  const borderRadius = activeTheme?.borderRadius || '1rem';

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const actionHandlers: Record<ActionType, (() => void) | undefined> = {
    retry: onRetry,
    goHome: onGoHome,
    goBack: onGoBack,
    login: onLogin,
    contactSupport: onContactSupport,
    refresh: onRefresh,
  };

  const handleAction = async (type: ActionType) => {
    const handler = actionHandlers[type];
    if (!handler) return;
    setLoadingAction(type);
    try {
      await handler();
    } finally {
      setTimeout(() => setLoadingAction(null), 600);
    }
  };

  const getButtonClasses = (variant: 'primary' | 'secondary' | 'outline') => {
    const base = 'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    switch (variant) {
      case 'primary':
        return `${base} text-white shadow-lg hover:shadow-xl active:scale-[0.98]`;
      case 'secondary':
        return `${base} bg-white text-gray-700 border border-gray-200 shadow-sm hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98]`;
      case 'outline':
        return `${base} bg-white/80 text-gray-600 border border-gray-200 hover:bg-white hover:border-gray-300 hover:text-gray-800 active:scale-[0.98]`;
      default:
        return base;
    }
  };

  const rs = resolvedStyles; // shorthand
  const cs = config.colorScheme;

  // ── COMPACT MODE ────────────────────────────────────────────────
  if (compact) {
    const compactClasses = rs?.useInlineStyles
      ? `flex items-center gap-4 p-4 border transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} ${className}`
      : `flex items-center gap-4 p-4 border ${cs.border} bg-gradient-to-r ${cs.gradient} transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} ${className}`;

    const compactStyle = {
      borderRadius,
      ...(rs?.useInlineStyles ? { background: rs.headerGradient, borderColor: rs.borderColor } : {}),
    };

    return (
      <div className={compactClasses} style={compactStyle}>
        <div className="flex-shrink-0 w-10 h-10 [&>svg]:w-full [&>svg]:h-full">
          <IconComponent />
        </div>
        <div className="flex-1 min-w-0">
          <p
            className={rs?.useInlineStyles ? 'text-sm font-semibold' : `text-sm font-semibold ${cs.text}`}
            style={rs?.useInlineStyles ? { color: rs.titleColor } : undefined}
          >
            {error.code} — {config.title}
          </p>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{error.message || config.description}</p>
        </div>
        {config.actions[0] && actionHandlers[config.actions[0].type] && (
          <button
            onClick={() => handleAction(config.actions[0].type)}
            disabled={loadingAction !== null}
            className="flex-shrink-0 text-xs font-medium px-3 py-1.5 bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
            style={{ borderRadius: `calc(${borderRadius} * 0.5)` }}
          >
            {loadingAction === config.actions[0].type ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              config.actions[0].label
            )}
          </button>
        )}
      </div>
    );
  }


  // ── FULL MODE ───────────────────────────────────────────────────
  return (
    <div
      className={`w-full max-w-lg mx-auto transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {/* Main Card */}
      <div
        className={`relative overflow-hidden border bg-white shadow-xl shadow-gray-200/50 ${
          !rs?.useInlineStyles ? cs.border : ''
        }`}
        style={{
          borderRadius,
          ...(rs?.useInlineStyles ? { borderColor: rs.borderColor } : {}),
        }}
      >
        {/* Gradient Background Header */}
        <div
          className={`px-8 pt-10 pb-8 ${!rs?.useInlineStyles ? `bg-gradient-to-br ${cs.gradient}` : ''}`}
          style={rs?.useInlineStyles ? { background: rs.headerGradient } : undefined}
        >
          {/* Severity Badge */}
          <div className="flex justify-center mb-6">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                !rs?.useInlineStyles ? cs.badge : ''
              }`}
              style={
                rs?.useInlineStyles
                  ? { backgroundColor: rs.badgeBg, color: rs.badgeText }
                  : undefined
              }
            >
              {severityIcons[config.severity]}
              {severityLabels[config.severity]}
            </span>
          </div>

          {/* Animated Icon */}
          <div className="flex justify-center mb-6">
            <div
              className={`w-[120px] h-[120px] rounded-full flex items-center justify-center transition-transform duration-700 ${
                isVisible ? 'scale-100' : 'scale-50'
              }`}
            >
              <IconComponent />
            </div>
          </div>

          {/* Error Code */}
          <div className="text-center mb-2">
            <span className="inline-block text-5xl font-black tracking-tight text-gray-800/10 select-none">
              {error.code}
            </span>
          </div>

          {/* Title */}
          <h2
            className={`text-2xl font-bold text-center mb-2 ${!rs?.useInlineStyles ? cs.text : ''}`}
            style={rs?.useInlineStyles ? { color: rs.titleColor } : undefined}
          >
            {config.title}
          </h2>

          {/* Description */}
          <p className="text-center text-gray-600 text-sm leading-relaxed max-w-sm mx-auto">
            {error.message || config.description}
          </p>
        </div>

        {/* Actions & Details Section */}
        <div className="px-8 py-6 bg-white">
          {/* Suggestion */}
          {config.suggestion && (
            <div
              className={`flex items-start gap-3 p-3.5 mb-5 ${!rs?.useInlineStyles ? cs.bg : ''}`}
              style={{
                borderRadius: `calc(${borderRadius} * 0.75)`,
                ...(rs?.useInlineStyles ? { backgroundColor: rs.suggestionBg } : {}),
              }}
            >
              <Info className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-gray-600 leading-relaxed">{config.suggestion}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {config.actions.map((action) => {
              const handler = actionHandlers[action.type];
              if (!handler) return null;
              const isLoading = loadingAction === action.type;
              const isPrimary = action.variant === 'primary';
              const primaryColor = rs?.useInlineStyles ? rs.primaryColor : cs.primary;
              const primaryShadow = rs?.useInlineStyles ? rs.primaryShadow : `${cs.primary}40`;

              return (
                <button
                  key={action.type}
                  onClick={() => handleAction(action.type)}
                  disabled={loadingAction !== null}
                  className={getButtonClasses(action.variant)}
                  style={{
                    borderRadius: `calc(${borderRadius} * 0.75)`,
                    ...(isPrimary
                      ? {
                          backgroundColor: primaryColor,
                          boxShadow: `0 4px 14px ${primaryShadow}`,
                        }
                      : {}),
                  }}
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    actionIcons[action.type]
                  )}
                  {action.label}
                </button>
              );
            })}
          </div>

          {/* Technical Details */}
          {showTechnicalDetails && (
            <TechnicalDetails error={error} colorScheme={config.colorScheme} />
          )}
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div
        className="h-1 mx-8 rounded-b-full opacity-30"
        style={{
          background: `linear-gradient(to right, transparent, ${
            rs?.useInlineStyles ? rs.primaryColor : cs.primary
          }, transparent)`,
        }}
      />
    </div>
  );
};

export default ErrorDetail;
