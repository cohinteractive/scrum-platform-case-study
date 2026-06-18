type Severity = 'info' | 'warning' | 'error';

type DiagnosticInput = {
  surface: string;
  featureArea: string;
  action: string;
  severity: Severity;
  userMessage: string;
  technicalCategory: string;
  context?: Record<string, unknown>;
};

type DiagnosticEvent = DiagnosticInput & {
  capturedAt: string;
  context: Record<string, unknown>;
};

const BLOCKED_CONTEXT_KEYS = new Set([
  'token',
  'password',
  'secret',
  'authorization',
  'email',
  'phone',
  'rawMessage',
]);

export function buildDiagnosticEvent(input: DiagnosticInput): DiagnosticEvent {
  return {
    ...input,
    capturedAt: new Date().toISOString(),
    context: sanitizeContext(input.context ?? {}),
  };
}

function sanitizeContext(context: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(context).flatMap(([key, value]) => {
      if (BLOCKED_CONTEXT_KEYS.has(key)) {
        return [[key, '[redacted]']];
      }

      if (typeof value === 'string' && value.length > 240) {
        return [[key, `${value.slice(0, 237)}...`]];
      }

      if (value === undefined) {
        return [];
      }

      return [[key, value]];
    }),
  );
}
