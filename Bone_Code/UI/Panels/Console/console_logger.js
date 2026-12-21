export function createLogEntry(level, source, payload, isDevelopMode) {
  if (!isDevelopMode) return null;

  return {
    level,
    source,
    payload,
    timestamp: new Date().toISOString()
  };
}