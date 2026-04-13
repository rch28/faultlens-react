"use client";

import React, { createContext, useContext, useMemo } from 'react';
import { ErrorThemeConfig, ErrorCodeOverride, ErrorConfig, ResolvedStyles, ThemeColors } from './types';
import { getErrorConfig as getDefaultConfig } from './errorConfig';

const ErrorThemeContext = createContext<ErrorThemeConfig | null>(null);

export const useErrorTheme = (): ErrorThemeConfig | null => {
  return useContext(ErrorThemeContext);
};

interface ErrorThemeProviderProps {
  theme: ErrorThemeConfig;
  children: React.ReactNode;
}

export const ErrorThemeProvider: React.FC<ErrorThemeProviderProps> = ({ theme, children }) => {
  return (
    <ErrorThemeContext.Provider value={theme}>
      {children}
    </ErrorThemeContext.Provider>
  );
};

/**
 * Lighten a hex color by a percentage (0-100)
 */
function lightenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + Math.round(255 * percent / 100));
  const g = Math.min(255, ((num >> 8) & 0xff) + Math.round(255 * percent / 100));
  const b = Math.min(255, (num & 0xff) + Math.round(255 * percent / 100));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function hexToRgba(hex: string, alpha: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Resolve a merged ErrorConfig from defaults + theme overrides
 */
export function resolveErrorConfig(
  code: number | string,
  theme?: ErrorThemeConfig | null
): { config: ErrorConfig; override: ErrorCodeOverride | null; resolvedStyles: ResolvedStyles | null } {
  const defaultConfig = getDefaultConfig(code);

  if (!theme?.overrides?.[code]) {
    return { config: defaultConfig, override: null, resolvedStyles: null };
  }

  const override = theme.overrides[code];

  // Merge config
  const mergedConfig: ErrorConfig = {
    ...defaultConfig,
    title: override.title || defaultConfig.title,
    description: override.description || defaultConfig.description,
    suggestion: override.suggestion !== undefined ? override.suggestion : defaultConfig.suggestion,
    severity: override.severity || defaultConfig.severity,
    iconType: override.iconType || defaultConfig.iconType,
    actions: override.actions || defaultConfig.actions,
    colorScheme: defaultConfig.colorScheme,
  };

  // Resolve inline styles from theme colors
  let resolvedStyles: ResolvedStyles | null = null;
  if (override.colors && Object.keys(override.colors).length > 0) {
    const c = override.colors;
    const primary = c.primary || defaultConfig.colorScheme.primary;
    const bg = c.background || lightenColor(primary, 85);
    const bgEnd = c.backgroundEnd || lightenColor(primary, 90);
    const border = c.border || lightenColor(primary, 60);
    const text = c.text || primary;
    const badgeBg = c.badgeBg || lightenColor(primary, 75);
    const badgeText = c.badgeText || primary;

    resolvedStyles = {
      headerBg: bg,
      headerGradient: `linear-gradient(135deg, ${bg}, ${lightenColor(primary, 88)}, ${bgEnd})`,
      borderColor: border,
      titleColor: text,
      badgeBg: badgeBg,
      badgeText: badgeText,
      primaryColor: primary,
      primaryShadow: hexToRgba(primary, 0.25),
      suggestionBg: lightenColor(primary, 90),
      useInlineStyles: true,
    };
  }

  return { config: mergedConfig, override, resolvedStyles };
}

/**
 * Get the icon variant key for a given theme
 */
export function getIconVariant(theme?: ErrorThemeConfig | null): string {
  return theme?.iconVariant || 'default';
}

/**
 * Serialize a theme config to JSON (strips React components)
 */
export function serializeTheme(theme: ErrorThemeConfig): string {
  const serializable: Record<string, unknown> = {
    name: theme.name,
    iconVariant: theme.iconVariant,
    borderRadius: theme.borderRadius,
  };

  if (theme.overrides) {
    const overrides: Record<string, unknown> = {};
    for (const [code, override] of Object.entries(theme.overrides)) {
      const { customIcon, ...rest } = override;
      overrides[code] = rest;
    }
    serializable.overrides = overrides;
  }

  return JSON.stringify(serializable, null, 2);
}

/**
 * Parse a JSON string into a theme config
 */
export function parseTheme(json: string): ErrorThemeConfig | null {
  try {
    const parsed = JSON.parse(json);
    if (typeof parsed !== 'object' || parsed === null) return null;
    return parsed as ErrorThemeConfig;
  } catch {
    return null;
  }
}

export default ErrorThemeContext;
