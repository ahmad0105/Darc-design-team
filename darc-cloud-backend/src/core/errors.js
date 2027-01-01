/**
 * Operational Error Taxonomy & Centralized Error Resilience (OWASP & Node Best Practices)
 */
import { runInBackground } from './security.js';

export class AppError extends Error {
  constructor(message, statusCode = 500, errorCode = 'INTERNAL_ERROR', isOperational = true) {
    super(message);
    this.name = 'AppError';
    this.status = statusCode;
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.isOperational = isOperational;
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export function inferServiceFromPath(pathname = '') {
  const p = String(pathname || '').toLowerCase();
  if (p.startsWith('/api/auth')) return 'auth';
  if (p.startsWith('/api/tasks')) return 'tasks';
  if (p.startsWith('/api/projects')) return 'projects';
  if (p.startsWith('/api/documents')) return 'documents';
  if (p.startsWith('/api/notifications')) return 'notifications';
  if (p.startsWith('/api/whatsapp')) return 'whatsapp';
  if (p.startsWith('/api/email')) return 'email';
  if (p.startsWith('/api/telemetry')) return 'telemetry';
  if (p.startsWith('/api/users')) return 'users';
  if (p.startsWith('/api/roles')) return 'roles';
  if (p.startsWith('/api/company')) return 'company';
  if (p.startsWith('/api/templates')) return 'templates';
  if (p.startsWith('/api/reminders')) return 'reminders';
  if (p.startsWith('/api/trash') || p.startsWith('/api/restore')) return 'trash';
  if (p.startsWith('/api/vault')) return 'vault';
  if (p.startsWith('/api/bootstrap')) return 'bootstrap';
  if (p.startsWith('/api/audit')) return 'audit';
  if (p.startsWith('/api/suppliers')) return 'suppliers';
  return 'api';
}

export function createErrorHandler() {
  return (err, c) => {
    const requestId = c.get('requestId') || c.req.header('x-request-id') || ('req_' + Math.random().toString(36).slice(2, 11));
    const isSyntax = err instanceof SyntaxError || err.name === 'SyntaxError';
    const isValidation = err.name === 'ValidationError' || isSyntax;
    const status = err.status || err.statusCode || (isValidation ? 400 : 500);
    const isOperational = (err instanceof AppError) || Boolean(err.isOperational) || isSyntax;

    // Operational logging with correlation ID for full traceability
    console.error('[DARC Error]', requestId, status, err.message || err);

    // Automatic capture of 5xx Server Errors into Incident Center across all services
    if (status >= 500 && c?.env) {
      try {
        c.set('incidentCaptured', true);
        const userId = c.get('userId') || 'system_backend';
        const isDemo = Boolean(c.get('isDemo') || (userId && String(userId).startsWith('usr_demo')));
        const reqUrl = c.req?.url ? new URL(c.req.url) : null;
        const method = c.req?.method || 'GET';
        const pathname = reqUrl ? reqUrl.pathname : '/';
        const errText = String(err.message || '').toLowerCase();
        const inferredService = err.service || (
          (errText.includes('supabase') || errText.includes('postgres') || errText.includes('pgrst'))
            ? 'supabase'
            : inferServiceFromPath(pathname)
        );
        const ip = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for')?.split(',')[0]?.trim() || '';
        const country = c.req.header('cf-ipcountry') || c.req.raw?.cf?.country || null;
        const city = c.req.header('cf-ipcity') || c.req.raw?.cf?.city || null;

        const serverIncident = {
          userId,
          isDemo,
          origin: 'backend_worker',
          service: inferredService,
          route: pathname,
          method,
          httpStatus: status,
          endpoint: `${method} ${pathname}`,
          requestId,
          country,
          city,
          ip,
          severity: status >= 503 ? 'critical' : 'high',
          errorType: err.name || 'BackendInternalServerError',
          errorMessage: `[Server ${status}] ${err.message || 'Internal Server Error'} at ${method} ${pathname}`,
          stackTrace: err.stack || 'No server stack trace captured',
          currentView: pathname,
          titleAr: `خطأ خادم (${status}) في خدمة ${inferredService}: ${err.name || 'InternalError'}`,
          titleEn: `Server ${status} (${inferredService}): ${err.name || 'InternalError'} at ${method} ${pathname}`,
          breadcrumbs: [
            { time: new Date().toTimeString().split(' ')[0], category: 'http.request', message: `${method} ${pathname} (Service: ${inferredService}, RequestId: ${requestId})` },
            { time: new Date().toTimeString().split(' ')[0], category: 'error', message: err.message || 'Fatal Server Exception' }
          ]
        };

        const recordPromise = import('../features/telemetry/telemetry.service.js')
          .then(m => m.recordErrorIncident(c.env, serverIncident))
          .catch(e => console.warn('[ErrorHandler] Failed to auto-record server incident:', e.message));

        runInBackground(c, recordPromise);
      } catch (logErr) {
        console.warn('[ErrorHandler] Interceptor error:', logErr.message);
      }
    }

    let message = isOperational
      ? (err.message || 'حدث خطأ أثناء معالجة الطلب.')
      : 'حدث خطأ داخلي في الخادم.';

    if (isSyntax) {
      message = 'تنسيق البيانات المُرسلة غير صالح (Invalid JSON body).';
    }

    const errorCode = err.errorCode || (
      status === 400 ? 'VALIDATION_ERROR' :
      status === 401 ? 'UNAUTHORIZED' :
      status === 403 ? 'FORBIDDEN' :
      status === 404 ? 'NOT_FOUND' :
      status === 413 ? 'PAYLOAD_TOO_LARGE' :
      status === 429 ? 'RATE_LIMITED' : 'INTERNAL_SERVER_ERROR'
    );

    c.header('X-Request-Id', requestId);
    return c.json({
      error: message,
      code: errorCode,
      requestId
    }, status);
  };
}
