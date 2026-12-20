import type {
  AuthUser,
  FeedbackNote,
  NewAppInput,
  Pack,
  TestApp,
  TesterMembership,
} from '../types';

export class ApiError extends Error {
  code: string;
  status: number;

  constructor(code: string, status: number) {
    super(code);
    this.code = code;
    this.status = status;
  }
}

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    credentials: 'same-origin',
    headers: {
      'content-type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    throw new ApiError(typeof data.error === 'string' ? data.error : 'REQUEST_FAILED', res.status);
  }
  return data as T;
}

export interface AuthResponse {
  user: AuthUser | null;
  memberships: Record<string, TesterMembership>;
}

export function fetchMe(): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/api/auth/me');
}

export function registerAccount(input: {
  email: string;
  password: string;
  name: string;
}): Promise<{ user: AuthUser; memberships: Record<string, TesterMembership> }> {
  return apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function loginAccount(input: {
  email: string;
  password: string;
}): Promise<{ user: AuthUser; memberships: Record<string, TesterMembership> }> {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function logoutAccount(): Promise<{ ok: boolean }> {
  return apiRequest('/api/auth/logout', { method: 'POST' });
}

export function completeMandatorySetup(): Promise<{ user: AuthUser }> {
  return apiRequest('/api/profile/setup-complete', { method: 'POST' });
}

export function fetchApps(): Promise<{ apps: TestApp[]; libraryApps: TestApp[] }> {
  return apiRequest<{ apps: TestApp[]; libraryApps: TestApp[] }>('/api/apps');
}

export function submitNewApp(input: NewAppInput): Promise<{ app: TestApp }> {
  return apiRequest<{ app: TestApp }>('/api/apps', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updateLibraryApp(
  appId: string,
  input: {
    name: string;
    developerName: string;
    packageId: string;
    playWebUrl: string;
    iconUrl: string;
    instructions: string;
    category: string;
  }
): Promise<{ ok: boolean; id: string }> {
  return apiRequest(`/api/apps/${encodeURIComponent(appId)}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export function deleteLibraryApp(appId: string): Promise<{ ok: boolean; id: string }> {
  return apiRequest(`/api/apps/${encodeURIComponent(appId)}`, {
    method: 'DELETE',
  });
}

export function listLibraryApp(appId: string): Promise<{ ok: boolean; appId: string }> {
  return apiRequest(`/api/apps/${encodeURIComponent(appId)}/list`, { method: 'POST' });
}

export function fetchPacks(): Promise<{ packs: Pack[] }> {
  return apiRequest<{ packs: Pack[] }>('/api/packs');
}

export function joinPack(
  packId: string,
  appId: string
): Promise<{ ok: boolean; packId: string; appId: string; count: number }> {
  return apiRequest(`/api/packs/${encodeURIComponent(packId)}/join`, {
    method: 'POST',
    body: JSON.stringify({ appId }),
  });
}

export function completePackTask(
  packId: string,
  appId: string
): Promise<{ karma: number; reputation: number; todayCheckedAppIds: string[] }> {
  return apiRequest(`/api/packs/${encodeURIComponent(packId)}/task-complete`, {
    method: 'POST',
    body: JSON.stringify({ appId }),
  });
}

export function joinAppTest(
  appId: string
): Promise<{ karma: number; testersCount: number; membership: TesterMembership }> {
  return apiRequest(`/api/apps/${encodeURIComponent(appId)}/join`, { method: 'POST' });
}

export function checkinAppTest(
  appId: string
): Promise<{ karma: number; membership: TesterMembership }> {
  return apiRequest(`/api/apps/${encodeURIComponent(appId)}/checkin`, { method: 'POST' });
}

export function postAppFeedback(
  appId: string,
  text: string,
  device: string
): Promise<{ feedback: FeedbackNote }> {
  return apiRequest(`/api/apps/${encodeURIComponent(appId)}/feedback`, {
    method: 'POST',
    body: JSON.stringify({ text, device }),
  });
}
