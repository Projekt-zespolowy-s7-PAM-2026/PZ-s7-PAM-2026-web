const ROLE_CLAIM_URI = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

export interface JwtPayload {
  sub?: string;
  exp?: number;
  email?: string;
  name?: string;
  role?: string | string[];
  roles?: string[];
}

export function decodeJwt(token: string): JwtPayload | null {
  try {
    const part = token.split('.')[1];
    if (!part) return null;

    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    const bytes = Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));

    return JSON.parse(new TextDecoder().decode(bytes)) as JwtPayload;
  } catch {
    return null;
  }
}

export function isExpired(payload: JwtPayload): boolean {
  if (typeof payload.exp !== 'number') return false;
  return payload.exp * 1000 <= Date.now();
}

export function getRoles(payload: JwtPayload): string[] {
  const raw: unknown =
    payload.roles ?? payload.role ?? (payload as Record<string, unknown>)[ROLE_CLAIM_URI] ?? [];
  const list = Array.isArray(raw) ? raw : [raw];

  return list.filter((role): role is string => typeof role === 'string');
}
