export { default as ErrorDetail } from './ErrorDetail';
export { AnimatedErrorIcon, iconMap } from './AnimatedIcons';
export { minimalIconMap, filledIconMap } from './AlternativeIcons';
export { getErrorConfig, errorConfigs } from './errorConfig';
export {
  ErrorThemeProvider,
  useErrorTheme,
  resolveErrorConfig,
  serializeTheme,
  parseTheme,
} from './ErrorThemeContext';
export type {
  ApiError,
  ErrorDetailProps,
  ErrorConfig,
  ErrorColorScheme,
  ErrorSeverity,
  ActionType,
  ErrorAction,
  ErrorThemeConfig,
  ErrorCodeOverride,
  ThemeColors,
  IconVariant,
  ResolvedStyles,
} from './types';
