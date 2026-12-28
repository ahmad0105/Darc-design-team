// Minimal ambient declarations for Cloudflare Workers & Node globals used in plain JS (checkJs)
interface CacheStorage {
  default: Cache;
}

interface ErrorConstructor {
  captureStackTrace?(targetObject: object, constructorOpt?: Function): void;
}

interface Window {
  _isInternalNav?: boolean;
  getRealtimeDiagnostics?: () => Record<string, unknown>;
}
