export { default as ErrorDetail } from './components/errors/ErrorDetail';
export { AnimatedErrorIcon, iconMap } from './components/errors/AnimatedIcons';
export { minimalIconMap, filledIconMap } from './components/errors/AlternativeIcons';
export { getErrorConfig, errorConfigs } from './components/errors/errorConfig';
export {
  ErrorThemeProvider,
  useErrorTheme,
  resolveErrorConfig,
  serializeTheme,
  parseTheme,
} from './components/errors/ErrorThemeContext';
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
} from './components/errors/types';
