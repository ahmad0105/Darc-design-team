// Minimal ambient declarations for Cloudflare Workers, Hono context & browser globals (checkJs)
declare global {
  interface CacheStorage {
    default: Cache;
  }

  interface ErrorConstructor {
    captureStackTrace?(targetObject: object, constructorOpt?: Function): void;
  }

  interface Window {
    _isInternalNav?: boolean;
    _darcBroadcastChannel?: BroadcastChannel;
    webkitAudioContext?: typeof AudioContext;
    getRealtimeDiagnostics?: () => Record<string, unknown>;
  }
}

declare module 'hono' {
  interface ContextVariableMap {
    userId: string;
    roleId: string;
    isDemo: boolean;
    isAdmin: boolean;
    supabase: any;
    mutationDelta: any;
    isImpersonated: boolean;
    impersonatedBy: string | null;
    requestId: string;
    traceId: string;
    sessionSid: string;
    sessionJti: string;
    incidentCaptured: boolean;
    authTime: number;
  }
}

export {};
