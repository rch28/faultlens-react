import { ErrorConfig } from './types';

export const errorConfigs: Record<string | number, ErrorConfig> = {
  400: {
    title: 'Bad Request',
    description: 'The server couldn\'t understand your request. Please check your input and try again.',
    severity: 'warning',
    iconType: 'badRequest',
    colorScheme: {
      primary: '#F59E0B',
      bg: 'bg-amber-50',
      gradient: 'from-amber-50 via-orange-50 to-yellow-50',
      border: 'border-amber-200',
      iconBg: 'bg-amber-100',
      text: 'text-amber-800',
      badge: 'bg-amber-100 text-amber-700',
    },
    actions: [
      { type: 'goBack', label: 'Go Back', variant: 'primary' },
      { type: 'retry', label: 'Try Again', variant: 'outline' },
    ],
    suggestion: 'Double-check the form fields or URL parameters for any typos or invalid values.',
  },

  401: {
    title: 'Unauthorized',
    description: 'You need to sign in to access this resource. Your session may have expired.',
    severity: 'warning',
    iconType: 'unauthorized',
    colorScheme: {
      primary: '#8B5CF6',
      bg: 'bg-violet-50',
      gradient: 'from-violet-50 via-purple-50 to-fuchsia-50',
      border: 'border-violet-200',
      iconBg: 'bg-violet-100',
      text: 'text-violet-800',
      badge: 'bg-violet-100 text-violet-700',
    },
    actions: [
      { type: 'login', label: 'Sign In', variant: 'primary' },
      { type: 'goHome', label: 'Go Home', variant: 'outline' },
    ],
    suggestion: 'Try signing in again. If the problem persists, clear your browser cookies.',
  },

  403: {
    title: 'Access Denied',
    description: 'You don\'t have permission to access this resource. Contact your administrator if you believe this is an error.',
    severity: 'critical',
    iconType: 'forbidden',
    colorScheme: {
      primary: '#EF4444',
      bg: 'bg-red-50',
      gradient: 'from-red-50 via-rose-50 to-pink-50',
      border: 'border-red-200',
      iconBg: 'bg-red-100',
      text: 'text-red-800',
      badge: 'bg-red-100 text-red-700',
    },
    actions: [
      { type: 'goBack', label: 'Go Back', variant: 'primary' },
      { type: 'contactSupport', label: 'Contact Support', variant: 'outline' },
    ],
    suggestion: 'You may need elevated permissions. Reach out to your team admin for access.',
  },

  404: {
    title: 'Not Found',
    description: 'The page or resource you\'re looking for doesn\'t exist or may have been moved.',
    severity: 'info',
    iconType: 'notFound',
    colorScheme: {
      primary: '#3B82F6',
      bg: 'bg-blue-50',
      gradient: 'from-blue-50 via-indigo-50 to-sky-50',
      border: 'border-blue-200',
      iconBg: 'bg-blue-100',
      text: 'text-blue-800',
      badge: 'bg-blue-100 text-blue-700',
    },
    actions: [
      { type: 'goHome', label: 'Go Home', variant: 'primary' },
      { type: 'goBack', label: 'Go Back', variant: 'outline' },
    ],
    suggestion: 'Check the URL for typos, or use the navigation to find what you\'re looking for.',
  },

  408: {
    title: 'Request Timeout',
    description: 'The server took too long to respond. This might be due to high traffic or a slow connection.',
    severity: 'warning',
    iconType: 'timeout',
    colorScheme: {
      primary: '#F59E0B',
      bg: 'bg-amber-50',
      gradient: 'from-amber-50 via-yellow-50 to-orange-50',
      border: 'border-amber-200',
      iconBg: 'bg-amber-100',
      text: 'text-amber-800',
      badge: 'bg-amber-100 text-amber-700',
    },
    actions: [
      { type: 'retry', label: 'Retry Request', variant: 'primary' },
      { type: 'goHome', label: 'Go Home', variant: 'outline' },
    ],
    suggestion: 'Check your internet connection and try again. The server might be experiencing high load.',
  },

  429: {
    title: 'Too Many Requests',
    description: 'You\'ve sent too many requests in a short period. Please wait a moment before trying again.',
    severity: 'warning',
    iconType: 'rateLimit',
    colorScheme: {
      primary: '#F97316',
      bg: 'bg-orange-50',
      gradient: 'from-orange-50 via-amber-50 to-yellow-50',
      border: 'border-orange-200',
      iconBg: 'bg-orange-100',
      text: 'text-orange-800',
      badge: 'bg-orange-100 text-orange-700',
    },
    actions: [
      { type: 'retry', label: 'Try Again Later', variant: 'primary' },
      { type: 'goHome', label: 'Go Home', variant: 'outline' },
    ],
    suggestion: 'Wait 30-60 seconds before making another request. Rate limits reset automatically.',
  },

  500: {
    title: 'Internal Server Error',
    description: 'Something went wrong on our end. Our team has been notified and is working on a fix.',
    severity: 'critical',
    iconType: 'serverError',
    colorScheme: {
      primary: '#EF4444',
      bg: 'bg-red-50',
      gradient: 'from-red-50 via-rose-50 to-orange-50',
      border: 'border-red-200',
      iconBg: 'bg-red-100',
      text: 'text-red-800',
      badge: 'bg-red-100 text-red-700',
    },
    actions: [
      { type: 'retry', label: 'Try Again', variant: 'primary' },
      { type: 'contactSupport', label: 'Report Issue', variant: 'outline' },
    ],
    suggestion: 'This is a server-side issue. Try again in a few minutes, or contact support if it persists.',
  },

  502: {
    title: 'Bad Gateway',
    description: 'The server received an invalid response from an upstream server. This is usually temporary.',
    severity: 'critical',
    iconType: 'badGateway',
    colorScheme: {
      primary: '#DC2626',
      bg: 'bg-red-50',
      gradient: 'from-red-50 via-rose-50 to-pink-50',
      border: 'border-red-200',
      iconBg: 'bg-red-100',
      text: 'text-red-800',
      badge: 'bg-red-100 text-red-700',
    },
    actions: [
      { type: 'retry', label: 'Retry', variant: 'primary' },
      { type: 'refresh', label: 'Refresh Page', variant: 'outline' },
    ],
    suggestion: 'This is typically a temporary issue. Wait a moment and try refreshing the page.',
  },

  503: {
    title: 'Service Unavailable',
    description: 'The service is temporarily down for maintenance or is overloaded. Please try again shortly.',
    severity: 'warning',
    iconType: 'maintenance',
    colorScheme: {
      primary: '#F59E0B',
      bg: 'bg-amber-50',
      gradient: 'from-amber-50 via-yellow-50 to-orange-50',
      border: 'border-amber-200',
      iconBg: 'bg-amber-100',
      text: 'text-amber-800',
      badge: 'bg-amber-100 text-amber-700',
    },
    actions: [
      { type: 'retry', label: 'Try Again', variant: 'primary' },
      { type: 'contactSupport', label: 'Check Status', variant: 'outline' },
    ],
    suggestion: 'The service is under maintenance. Check our status page for updates.',
  },

  504: {
    title: 'Gateway Timeout',
    description: 'The server didn\'t respond in time. This could be due to heavy traffic or network issues.',
    severity: 'warning',
    iconType: 'timeout',
    colorScheme: {
      primary: '#F59E0B',
      bg: 'bg-amber-50',
      gradient: 'from-amber-50 via-orange-50 to-yellow-50',
      border: 'border-amber-200',
      iconBg: 'bg-amber-100',
      text: 'text-amber-800',
      badge: 'bg-amber-100 text-amber-700',
    },
    actions: [
      { type: 'retry', label: 'Retry', variant: 'primary' },
      { type: 'refresh', label: 'Refresh Page', variant: 'outline' },
    ],
    suggestion: 'This is usually temporary. Try again in a few seconds.',
  },

  network: {
    title: 'Network Error',
    description: 'Unable to connect to the server. Please check your internet connection and try again.',
    severity: 'critical',
    iconType: 'networkError',
    colorScheme: {
      primary: '#6366F1',
      bg: 'bg-indigo-50',
      gradient: 'from-indigo-50 via-blue-50 to-violet-50',
      border: 'border-indigo-200',
      iconBg: 'bg-indigo-100',
      text: 'text-indigo-800',
      badge: 'bg-indigo-100 text-indigo-700',
    },
    actions: [
      { type: 'retry', label: 'Retry Connection', variant: 'primary' },
      { type: 'refresh', label: 'Refresh Page', variant: 'outline' },
    ],
    suggestion: 'Check your Wi-Fi or mobile data connection. Try disabling VPN if you\'re using one.',
  },

  unknown: {
    title: 'Something Went Wrong',
    description: 'An unexpected error occurred. Please try again or contact support if the issue persists.',
    severity: 'info',
    iconType: 'unknown',
    colorScheme: {
      primary: '#6B7280',
      bg: 'bg-gray-50',
      gradient: 'from-gray-50 via-slate-50 to-zinc-50',
      border: 'border-gray-200',
      iconBg: 'bg-gray-100',
      text: 'text-gray-800',
      badge: 'bg-gray-100 text-gray-700',
    },
    actions: [
      { type: 'retry', label: 'Try Again', variant: 'primary' },
      { type: 'goHome', label: 'Go Home', variant: 'outline' },
    ],
    suggestion: 'If this keeps happening, please contact our support team with the error details below.',
  },
};

export function getErrorConfig(code: number | string): ErrorConfig {
  const config = errorConfigs[code];
  if (config) return config;
  return errorConfigs['unknown'];
}
