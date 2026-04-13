import React from 'react';

export interface ApiError {
  code: number | string;
  message?: string;
  details?: string;
  requestId?: string;
  timestamp?: string;
  stackTrace?: string;
  url?: string;
}

export type ErrorSeverity = 'critical' | 'warning' | 'info';

export type ActionType = 'retry' | 'goHome' | 'login' | 'contactSupport' | 'goBack' | 'refresh';

export interface ErrorAction {
  type: ActionType;
  label: string;
  variant: 'primary' | 'secondary' | 'outline';
  icon?: string;
}

export interface ErrorColorScheme {
  primary: string;
  bg: string;
  gradient: string;
  border: string;
  iconBg: string;
  text: string;
  badge: string;
}

export interface ErrorConfig {
  title: string;
  description: string;
  severity: ErrorSeverity;
  iconType: string;
  colorScheme: ErrorColorScheme;
  actions: ErrorAction[];
  suggestion?: string;
}

// ── Theme System Types ──────────────────────────────────────────────

export interface ThemeColors {
  primary?: string;
  background?: string;
  backgroundEnd?: string;
  border?: string;
  text?: string;
  badgeBg?: string;
  badgeText?: string;
}

export interface ErrorCodeOverride {
  title?: string;
  description?: string;
  suggestion?: string;
  severity?: ErrorSeverity;
  iconType?: string;
  customIcon?: React.ComponentType;
  colors?: ThemeColors;
  actions?: ErrorAction[];
}

export type IconVariant = 'default' | 'minimal' | 'filled';

export interface ErrorThemeConfig {
  /** Name of this theme for display/export */
  name?: string;
  /** Global icon variant to use */
  iconVariant?: IconVariant;
  /** Global border radius override (CSS value) */
  borderRadius?: string;
  /** Per-error-code overrides */
  overrides?: Record<string | number, ErrorCodeOverride>;
  /** Custom icon components keyed by iconType name */
  customIcons?: Record<string, React.ComponentType>;
}

/** Resolved styles computed from theme + defaults, used internally */
export interface ResolvedStyles {
  headerBg: string;
  headerGradient: string;
  borderColor: string;
  titleColor: string;
  badgeBg: string;
  badgeText: string;
  primaryColor: string;
  primaryShadow: string;
  suggestionBg: string;
  /** When true, use inline styles instead of Tailwind classes */
  useInlineStyles: boolean;
}

export interface ErrorDetailProps {
  error: ApiError;
  onRetry?: () => void;
  onGoHome?: () => void;
  onGoBack?: () => void;
  onLogin?: () => void;
  onContactSupport?: () => void;
  onRefresh?: () => void;
  showTechnicalDetails?: boolean;
  compact?: boolean;
  className?: string;
  /** Direct theme prop (takes priority over context) */
  theme?: ErrorThemeConfig;
}
