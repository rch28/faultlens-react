import React, { useState, useCallback } from 'react';
import { ErrorDetail, errorConfigs } from './errors';
import type { ApiError } from './errors/types';
import ThemeBuilder from './ThemeBuilder';
import { toast } from 'sonner';
import {
  AlertTriangle,
  Code2,
  Eye,
  Layers,
  Zap,
  Settings,
  ChevronRight,
  Github,
  BookOpen,
  Package,
  Sparkles,
  Monitor,
  Smartphone,
  ToggleLeft,
  ToggleRight,
  Copy,
  Check,
  Paintbrush,
  Palette,
} from 'lucide-react';

// ── Sample error data ───────────────────────────────────────────────

const sampleErrors: Record<string | number, ApiError> = {
  400: {
    code: 400,
    message: "The server couldn't understand your request. Please check your input and try again.",
    details: 'Validation failed: "email" field must be a valid email address. Received: "not-an-email"',
    requestId: 'req_abc123def456',
    timestamp: new Date().toISOString(),
    url: 'POST /api/v1/users',
    stackTrace: `ValidationError: Invalid request body\n  at validateRequest (/app/middleware/validate.ts:42:11)\n  at processRequest (/app/handlers/users.ts:18:5)\n  at Router.handle (/app/router.ts:156:12)`,
  },
  401: {
    code: 401,
    message: 'You need to sign in to access this resource. Your session may have expired.',
    details: 'JWT token expired at 2026-03-22T04:30:00Z. Token lifetime: 3600s.',
    requestId: 'req_jwt789exp012',
    timestamp: new Date().toISOString(),
    url: 'GET /api/v1/dashboard',
  },
  403: {
    code: 403,
    message: "You don't have permission to access this resource.",
    details: 'Required role: "admin". Current role: "viewer". Resource: /settings/billing',
    requestId: 'req_perm345xyz678',
    timestamp: new Date().toISOString(),
    url: 'PUT /api/v1/settings/billing',
  },
  404: {
    code: 404,
    message: "The page or resource you're looking for doesn't exist or may have been moved.",
    details: 'Resource not found: /api/v1/projects/proj_nonexistent',
    requestId: 'req_nf901ghi234',
    timestamp: new Date().toISOString(),
    url: 'GET /api/v1/projects/proj_nonexistent',
  },
  408: {
    code: 408,
    message: 'The server took too long to respond. This might be due to high traffic.',
    details: 'Request timed out after 30000ms. Gateway timeout threshold: 30s.',
    requestId: 'req_to567jkl890',
    timestamp: new Date().toISOString(),
    url: 'GET /api/v1/reports/generate',
  },
  429: {
    code: 429,
    message: "You've sent too many requests. Please wait before trying again.",
    details: 'Rate limit exceeded: 100 requests per minute. Retry after: 45 seconds.',
    requestId: 'req_rl123mno456',
    timestamp: new Date().toISOString(),
    url: 'POST /api/v1/search',
  },
  500: {
    code: 500,
    message: 'Something went wrong on our end. Our team has been notified.',
    details: 'Internal database connection pool exhausted. Max connections: 100.',
    requestId: 'req_se789pqr012',
    timestamp: new Date().toISOString(),
    url: 'POST /api/v1/orders',
    stackTrace: `DatabaseError: Connection pool exhausted\n  at Pool.acquire (/app/db/pool.ts:89:15)\n  at QueryRunner.connect (/app/db/runner.ts:23:18)\n  at OrderService.create (/app/services/orders.ts:45:12)\n  at OrderController.post (/app/controllers/orders.ts:28:8)`,
  },
  502: {
    code: 502,
    message: 'The server received an invalid response from an upstream server.',
    details: 'Upstream service "payment-gateway" returned malformed response. Status: 0.',
    requestId: 'req_bg345stu678',
    timestamp: new Date().toISOString(),
    url: 'POST /api/v1/payments/process',
  },
  503: {
    code: 503,
    message: 'The service is temporarily down for maintenance.',
    details: 'Scheduled maintenance window: 2026-03-22 05:00-06:00 UTC. ETA: 25 minutes.',
    requestId: 'req_mt901vwx234',
    timestamp: new Date().toISOString(),
    url: 'GET /api/v1/status',
  },
  504: {
    code: 504,
    message: "The server didn't respond in time. This could be due to heavy traffic.",
    details: 'Gateway timeout after 60s waiting for upstream response from analytics service.',
    requestId: 'req_gt567yza890',
    timestamp: new Date().toISOString(),
    url: 'GET /api/v1/analytics/dashboard',
  },
  network: {
    code: 'network',
    message: 'Unable to connect to the server. Please check your internet connection.',
    details: 'fetch failed: net::ERR_INTERNET_DISCONNECTED',
    requestId: 'req_net123bcd456',
    timestamp: new Date().toISOString(),
    url: 'GET /api/v1/health',
  },
  unknown: {
    code: 'unknown',
    message: 'An unexpected error occurred.',
    details: 'Unhandled promise rejection in async operation.',
    requestId: 'req_unk789efg012',
    timestamp: new Date().toISOString(),
    stackTrace: `Error: Unexpected token < in JSON at position 0\n  at JSON.parse (<anonymous>)\n  at Response.json (fetch.ts:42:15)\n  at async fetchData (api.ts:28:18)`,
  },
};

const errorCodes = Object.keys(sampleErrors);

type ActiveTab = 'demo' | 'theme-builder';

const AppLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('demo');
  const [selectedCode, setSelectedCode] = useState<string | number>(404);
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(true);
  const [compact, setCompact] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // ── Action Handlers ─────────────────────────────────────────────

  const handleRetry = useCallback(() => {
    toast.success('Retrying request...', { description: 'Simulating a retry action.' });
  }, []);
  const handleGoHome = useCallback(() => {
    toast.info('Navigating home...', { description: 'In production, this would navigate to the home page.' });
  }, []);
  const handleGoBack = useCallback(() => {
    toast.info('Going back...', { description: 'In production, this would navigate to the previous page.' });
  }, []);
  const handleLogin = useCallback(() => {
    toast.info('Opening login...', { description: 'In production, this would redirect to the login page.' });
  }, []);
  const handleContactSupport = useCallback(() => {
    toast.info('Opening support...', { description: 'In production, this would open a support ticket.' });
  }, []);
  const handleRefresh = useCallback(() => {
    toast.info('Refreshing page...', { description: 'In production, this would reload the current page.' });
  }, []);

  const currentError = sampleErrors[selectedCode];
  const currentConfig = errorConfigs[selectedCode] || errorConfigs['unknown'];

  const getCodeColor = (code: string | number) => {
    const c = errorConfigs[code];
    if (!c) return 'bg-gray-100 text-gray-600 border-gray-200';
    switch (c.severity) {
      case 'critical': return 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100';
      case 'warning': return 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100';
      case 'info': return 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100';
    }
  };

  const getActiveCodeColor = (code: string | number) => {
    const c = errorConfigs[code];
    if (!c) return 'bg-gray-600 text-white border-gray-600 shadow-lg';
    switch (c.severity) {
      case 'critical': return 'bg-red-500 text-white border-red-500 shadow-lg shadow-red-200';
      case 'warning': return 'bg-amber-500 text-white border-amber-500 shadow-lg shadow-amber-200';
      case 'info': return 'bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-200';
      default: return 'bg-gray-600 text-white border-gray-600 shadow-lg';
    }
  };

  const usageCode = `import { ErrorDetail } from './components/errors';

// Basic usage
<ErrorDetail
  error={{
    code: ${selectedCode},
    message: "${currentError?.message || ''}",
  }}
  onRetry={() => refetchData()}
  onGoHome={() => navigate('/')}
  onGoBack={() => navigate(-1)}
  onLogin={() => navigate('/login')}
  onContactSupport={() => openSupportChat()}
/>

// With theme
import { ErrorThemeProvider } from './components/errors';

<ErrorThemeProvider theme={myTheme}>
  <ErrorDetail error={error} onRetry={retry} />
</ErrorThemeProvider>`;

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(usageCode);
    setCopiedCode(true);
    toast.success('Code copied to clipboard!');
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-200">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">ErrorDetail</h1>
                <p className="text-[10px] text-gray-400 -mt-0.5 font-medium tracking-wider uppercase">React Component</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <a href="#features" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                <Layers className="w-4 h-4" />Features
              </a>
              <button
                onClick={() => { setActiveTab('demo'); document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' }); }}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm transition-colors ${activeTab === 'demo' ? 'text-violet-700 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
              >
                <Eye className="w-4 h-4" />Demo
              </button>
              <button
                onClick={() => { setActiveTab('theme-builder'); document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' }); }}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm transition-colors ${activeTab === 'theme-builder' ? 'text-violet-700 font-semibold' : 'text-gray-600 hover:text-gray-900'}`}
              >
                <Paintbrush className="w-4 h-4" />Theme Builder
              </button>
              <a href="#usage" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                <Code2 className="w-4 h-4" />Usage
              </a>
              <span className="ml-2 px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">v2.0.0</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Hero Section ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-100 rounded-full blur-3xl opacity-40" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-100 rounded-full blur-3xl opacity-40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-50 rounded-full blur-3xl opacity-30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 mb-6">
              <Sparkles className="w-4 h-4 text-violet-500" />
              <span className="text-sm font-medium text-violet-700">Themeable API Error States</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6">
              Turn API Errors Into
              <span className="block bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Delightful Experiences
              </span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto mb-8">
              A production-ready React component with a visual theme builder. Customize colors, icons, and text
              per error code, then export your theme as JSON.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => { setActiveTab('demo'); document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-violet-200 hover:shadow-xl hover:shadow-violet-300 transition-all duration-200 active:scale-[0.98]"
              >
                <Eye className="w-5 h-5" />Live Demo
              </button>
              <button
                onClick={() => { setActiveTab('theme-builder'); document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 active:scale-[0.98]"
              >
                <Palette className="w-5 h-5" />Theme Builder
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features Grid ──────────────────────────────────────────── */}
      <section id="features" className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Built for Production</h2>
            <p className="text-gray-500 max-w-lg mx-auto">Every detail is crafted to provide the best developer and user experience.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Zap className="w-5 h-5" />, title: '12 Error Codes', desc: 'Pre-configured for all common HTTP status codes.', color: 'from-amber-500 to-orange-500', shadow: 'shadow-amber-200' },
              { icon: <Sparkles className="w-5 h-5" />, title: '3 Icon Variants', desc: 'Default, Minimal, and Filled animated SVG icon sets.', color: 'from-violet-500 to-purple-500', shadow: 'shadow-violet-200' },
              { icon: <Palette className="w-5 h-5" />, title: 'Full Theming', desc: 'Custom colors, text, icons per code. Context or prop-based.', color: 'from-pink-500 to-rose-500', shadow: 'shadow-pink-200' },
              { icon: <Paintbrush className="w-5 h-5" />, title: 'Visual Builder', desc: 'Design your theme visually and export as JSON.', color: 'from-emerald-500 to-teal-500', shadow: 'shadow-emerald-200' },
              { icon: <Settings className="w-5 h-5" />, title: 'Contextual Actions', desc: 'Smart buttons that change based on error type.', color: 'from-blue-500 to-cyan-500', shadow: 'shadow-blue-200' },
              { icon: <Code2 className="w-5 h-5" />, title: 'TypeScript First', desc: 'Full TypeScript support with proper interfaces.', color: 'from-indigo-500 to-blue-500', shadow: 'shadow-indigo-200' },
              { icon: <Layers className="w-5 h-5" />, title: 'Technical Details', desc: 'Collapsible debug panel with copy buttons.', color: 'from-rose-500 to-pink-500', shadow: 'shadow-rose-200' },
              { icon: <Monitor className="w-5 h-5" />, title: 'Responsive', desc: 'Looks perfect on every screen. Compact mode included.', color: 'from-gray-600 to-gray-800', shadow: 'shadow-gray-300' },
            ].map((f, i) => (
              <div key={i} className="group p-5 rounded-2xl border border-gray-100 hover:border-gray-200 bg-white hover:shadow-lg transition-all duration-300">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white shadow-lg ${f.shadow} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  {f.icon}
                </div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tab Switcher ───────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('demo')}
              className={`px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === 'demo'
                  ? 'border-violet-500 text-violet-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="flex items-center gap-2"><Eye className="w-4 h-4" />Interactive Demo</span>
            </button>
            <button
              onClick={() => setActiveTab('theme-builder')}
              className={`px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === 'theme-builder'
                  ? 'border-violet-500 text-violet-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="flex items-center gap-2">
                <Paintbrush className="w-4 h-4" />
                Theme Builder
                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-gradient-to-r from-violet-500 to-indigo-500 text-white rounded-md">NEW</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Interactive Demo Tab ───────────────────────────────────── */}
      {activeTab === 'demo' && (
        <section id="demo" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Interactive Demo</h2>
              <p className="text-gray-500 max-w-lg mx-auto">Select an error code to see how the component renders. All buttons are fully functional.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Controls */}
              <div className="lg:col-span-4">
                <div className="sticky top-36 space-y-5">
                  {/* Error Code Selector */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-gray-100">
                      <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-gray-400" />Error Codes</h3>
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-2">
                        {errorCodes.map((code) => {
                          const isActive = String(selectedCode) === String(code);
                          return (
                            <button key={code} onClick={() => setSelectedCode(code === 'network' || code === 'unknown' ? code : Number(code))}
                              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-all duration-200 ${isActive ? getActiveCodeColor(code) : getCodeColor(code)}`}
                            >{code}</button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  {/* Options */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-gray-100">
                      <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2"><Settings className="w-4 h-4 text-gray-400" />Options</h3>
                    </div>
                    <div className="p-4 space-y-3">
                      <button onClick={() => setShowTechnicalDetails(!showTechnicalDetails)} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                        <span className="text-sm text-gray-700">Technical Details</span>
                        {showTechnicalDetails ? <ToggleRight className="w-6 h-6 text-violet-500" /> : <ToggleLeft className="w-6 h-6 text-gray-300" />}
                      </button>
                      <button onClick={() => setCompact(!compact)} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                        <span className="text-sm text-gray-700">Compact Mode</span>
                        {compact ? <ToggleRight className="w-6 h-6 text-violet-500" /> : <ToggleLeft className="w-6 h-6 text-gray-300" />}
                      </button>
                    </div>
                  </div>
                  {/* Error Info */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-gray-100">
                      <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2"><BookOpen className="w-4 h-4 text-gray-400" />Error Info</h3>
                    </div>
                    <div className="p-4 space-y-3">
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Title</p>
                        <p className="text-sm font-semibold text-gray-800">{currentConfig.title}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Severity</p>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${currentConfig.severity === 'critical' ? 'bg-red-100 text-red-700' : currentConfig.severity === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                          {currentConfig.severity}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Actions</p>
                        <div className="flex flex-wrap gap-1">
                          {currentConfig.actions.map((a) => (
                            <span key={a.type} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md">{a.label}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Preview */}
              <div className="lg:col-span-8">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl border border-gray-200 p-4 sm:p-8 min-h-[500px] flex items-center justify-center">
                  <div className="w-full" key={`${selectedCode}-${compact}`}>
                    <ErrorDetail
                      error={currentError}
                      onRetry={handleRetry}
                      onGoHome={handleGoHome}
                      onGoBack={handleGoBack}
                      onLogin={handleLogin}
                      onContactSupport={handleContactSupport}
                      onRefresh={handleRefresh}
                      showTechnicalDetails={showTechnicalDetails}
                      compact={compact}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Theme Builder Tab ──────────────────────────────────────── */}
      {activeTab === 'theme-builder' && (
        <section id="builder" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-violet-100 to-indigo-100 border border-violet-200 mb-4">
                <Paintbrush className="w-3.5 h-3.5 text-violet-600" />
                <span className="text-xs font-bold text-violet-700">Visual Theme Builder</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Design Your Error Theme</h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                Customize colors, icon variants, text, and border radius per error code.
                Preview changes live and export your theme as a JSON configuration.
              </p>
            </div>
            <ThemeBuilder
              onRetry={handleRetry}
              onGoHome={handleGoHome}
              onGoBack={handleGoBack}
              onLogin={handleLogin}
              onContactSupport={handleContactSupport}
              onRefresh={handleRefresh}
            />
          </div>
        </section>
      )}

      {/* ── Usage Section ──────────────────────────────────────────── */}
      <section id="usage" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Quick Start</h2>
            <p className="text-gray-400 max-w-lg mx-auto">Drop the component into your project and start handling errors beautifully.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs text-gray-500 ml-2 font-mono">ErrorExample.tsx</span>
                </div>
                <button onClick={handleCopyCode} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-gray-700">
                  {copiedCode ? (<><Check className="w-3.5 h-3.5 text-green-400" /><span className="text-green-400">Copied!</span></>) : (<><Copy className="w-3.5 h-3.5" /><span>Copy</span></>)}
                </button>
              </div>
              <pre className="p-6 text-sm text-gray-300 overflow-x-auto font-mono leading-relaxed"><code>{usageCode}</code></pre>
            </div>
          </div>
        </div>
      </section>

      {/* ── Supported Codes Table ──────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Supported Error Codes</h2>
            <p className="text-gray-500 max-w-lg mx-auto">All common HTTP error codes are pre-configured with unique visuals and actions.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">Code</th>
                    <th className="text-left px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="text-left px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider hidden md:table-cell">Severity</th>
                    <th className="text-left px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Actions</th>
                    <th className="text-right px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">Preview</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {errorCodes.map((code) => {
                    const cfg = errorConfigs[code] || errorConfigs['unknown'];
                    return (
                      <tr key={code} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4"><span className={`inline-flex px-2.5 py-1 rounded-lg text-sm font-bold ${cfg.colorScheme.badge}`}>{code}</span></td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-semibold text-gray-900">{cfg.title}</p>
                          <p className="text-xs text-gray-400 mt-0.5 max-w-xs truncate">{cfg.description}</p>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${cfg.severity === 'critical' ? 'bg-red-100 text-red-700' : cfg.severity === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{cfg.severity}</span>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <div className="flex flex-wrap gap-1">{cfg.actions.map((a) => (<span key={a.type} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md">{a.type}</span>))}</div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => { setSelectedCode(code === 'network' || code === 'unknown' ? code : Number(code)); setCompact(false); setActiveTab('demo'); setTimeout(() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' }), 50); }}
                            className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-800 transition-colors">
                            Preview<ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">ErrorDetail</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                A beautiful, themeable React component for handling API error states with animated icons, contextual actions, and a visual theme builder.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Documentation', icon: <BookOpen className="w-4 h-4" /> },
                  { label: 'API Reference', icon: <Code2 className="w-4 h-4" /> },
                  { label: 'Examples', icon: <Layers className="w-4 h-4" /> },
                  { label: 'Changelog', icon: <Package className="w-4 h-4" /> },
                ].map((item) => (
                  <li key={item.label}>
                    <button onClick={() => toast.info(`${item.label} coming soon!`)} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                      {item.icon}{item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-4">Community</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'GitHub', icon: <Github className="w-4 h-4" /> },
                  { label: 'Discord', icon: <Smartphone className="w-4 h-4" /> },
                  { label: 'Twitter', icon: <Monitor className="w-4 h-4" /> },
                ].map((item) => (
                  <li key={item.label}>
                    <button onClick={() => toast.info(`${item.label} link coming soon!`)} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                      {item.icon}{item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">Built with React, TypeScript & Tailwind CSS</p>
            <p className="text-xs text-gray-500">MIT License</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
