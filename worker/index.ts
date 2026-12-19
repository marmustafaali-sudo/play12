const SESSION_COOKIE_NAME = 'play12_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days
const PBKDF2_ITERATIONS = 100_000;
const VALID_CATEGORIES = new Set([
  'games',
  'tools',
  'productivity',
  'education',
  'lifestyle',
  'finance',
]);

interface UserRow {
  id: string;
  email: string;
  name: string;
  handle: string;
  password_hash: string;
  karma: number;
  created_at: string;
}

interface AppRow {
  id: string;
  owner_user_id: string | null;
  name: string;
  package_id: string;
  developer_name: string;
  developer_handle: string;
  category: string;
  description_tr: string;
  description_en: string;
  google_group_url: string;
  play_web_url: string;
  play_android_url: string;
  accent_color: string;
  testers_count: number;
  target_testers: number;
  current_day: number;
  target_days: number;
  karma_reward: number;
  created_at: string;
}

interface MembershipRow {
  id: string;
  app_id: string;
  user_id: string;
  days_completed: number;
  checkin_dates: string;
  joined_at: string;
}

interface FeedbackRow {
  id: string;
  app_id: string;
  user_id: string | null;
  author_handle: string;
  note: string;
  device_info: string;
  created_at: string;
}

function json(data: unknown, status = 200, extraHeaders?: HeadersInit): Response {
  const headers = new Headers({
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  if (extraHeaders) {
    new Headers(extraHeaders).forEach((value, key) => headers.append(key, value));
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return toHex(new Uint8Array(digest));
}

async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const derived = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  return `${PBKDF2_ITERATIONS}:${toHex(salt)}:${toHex(new Uint8Array(derived))}`;
}

async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split(':');
  if (parts.length !== 3) return false;
  const iterations = Number(parts[0]);
  if (!Number.isFinite(iterations) || iterations < 10_000) return false;

  const salt = fromHex(parts[1]);
  const expected = fromHex(parts[2]);

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const derived = new Uint8Array(
    await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
      keyMaterial,
      expected.byteLength * 8
    )
  );

  if (derived.byteLength !== expected.byteLength) return false;
  return crypto.subtle.timingSafeEqual(derived, expected);
}

function parseCookies(header: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!header) return cookies;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) cookies[key] = decodeURIComponent(val);
  }
  return cookies;
}

function buildSessionCookie(token: string, requestUrl: URL, clear = false): string {
  const secure = requestUrl.protocol === 'https:' ? '; Secure' : '';
  if (clear) {
    return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
  }
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MAX_AGE_SECONDS}${secure}`;
}

function getTodayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function makeHandle(name: string, email: string): string {
  const base = (name || email.split('@')[0] || 'dev')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 14);
  const suffix = toHex(crypto.getRandomValues(new Uint8Array(2)));
  return `@${base || 'dev'}_${suffix}`;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

async function getAuthenticatedUser(request: Request, env: Env): Promise<UserRow | null> {
  const cookies = parseCookies(request.headers.get('cookie'));
  const rawToken = cookies[SESSION_COOKIE_NAME];
  if (!rawToken || rawToken.length < 32) return null;

  const tokenHash = await sha256Hex(rawToken);
  const user = await env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.handle, u.password_hash, u.karma, u.created_at
     FROM sessions s
     INNER JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > datetime('now')
     LIMIT 1`
  )
    .bind(tokenHash)
    .first<UserRow>();

  return user ?? null;
}

async function getUserMemberships(userId: string, env: Env) {
  const { results } = await env.DB.prepare(
    `SELECT id, app_id, user_id, days_completed, checkin_dates, joined_at
     FROM test_memberships
     WHERE user_id = ?`
  )
    .bind(userId)
    .all<MembershipRow>();

  const memberships: Record<
    string,
    { appId: string; joinedAt: string; daysCompleted: number; checkinDates: string[] }
  > = {};

  for (const row of results) {
    let dates: string[] = [];
    try {
      const parsed = JSON.parse(row.checkin_dates);
      if (Array.isArray(parsed)) dates = parsed.map(String);
    } catch {
      dates = [];
    }
    memberships[row.app_id] = {
      appId: row.app_id,
      joinedAt: row.joined_at.slice(0, 10),
      daysCompleted: row.days_completed,
      checkinDates: dates,
    };
  }
  return memberships;
}

async function createSession(userId: string, requestUrl: URL, env: Env): Promise<string> {
  const rawBytes = new Uint8Array(32);
  crypto.getRandomValues(rawBytes);
  const rawToken = toHex(rawBytes);
  const tokenHash = await sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000)
    .toISOString()
    .replace('T', ' ')
    .slice(0, 19);

  await env.DB.prepare(
    'INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)'
  )
    .bind(tokenHash, userId, expiresAt)
    .run();

  return buildSessionCookie(rawToken, requestUrl);
}

function serializeUser(user: UserRow) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    handle: user.handle,
    karma: user.karma,
  };
}

async function readJsonBody<T>(request: Request): Promise<T | null> {
  try {
    return (await request.json()) as T;
  } catch {
    return null;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method.toUpperCase();

    if (!pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    try {
      // GET /api/health
      if (pathname === '/api/health' && method === 'GET') {
        return json({ ok: true, db: 'd1', today: getTodayUtc() });
      }

      // GET /api/auth/me
      if (pathname === '/api/auth/me' && method === 'GET') {
        const user = await getAuthenticatedUser(request, env);
        if (!user) {
          return json({ user: null, memberships: {} });
        }
        const memberships = await getUserMemberships(user.id, env);
        return json({ user: serializeUser(user), memberships });
      }

      // POST /api/auth/register
      if (pathname === '/api/auth/register' && method === 'POST') {
        const body = await readJsonBody<{ email?: string; password?: string; name?: string }>(
          request
        );
        const email = body?.email?.trim().toLowerCase() ?? '';
        const password = body?.password ?? '';
        const name = body?.name?.trim() ?? '';

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return json({ error: 'INVALID_EMAIL' }, 400);
        }
        if (password.length < 6 || password.length > 128) {
          return json({ error: 'PASSWORD_TOO_SHORT' }, 400);
        }
        if (name.length < 2 || name.length > 48) {
          return json({ error: 'INVALID_NAME' }, 400);
        }

        const existing = await env.DB.prepare('SELECT id FROM users WHERE email = ? LIMIT 1')
          .bind(email)
          .first<{ id: string }>();
        if (existing) {
          return json({ error: 'EMAIL_EXISTS' }, 409);
        }

        const id = crypto.randomUUID();
        const handle = makeHandle(name, email);
        const passwordHash = await hashPassword(password);

        await env.DB.prepare(
          'INSERT INTO users (id, email, name, handle, password_hash, karma) VALUES (?, ?, ?, ?, ?, 30)'
        )
          .bind(id, email, name, handle, passwordHash)
          .run();

        const cookie = await createSession(id, url, env);
        console.log(JSON.stringify({ event: 'user_registered', userId: id }));

        return json(
          {
            user: { id, email, name, handle, karma: 30 },
            memberships: {},
          },
          201,
          { 'set-cookie': cookie }
        );
      }

      // POST /api/auth/login
      if (pathname === '/api/auth/login' && method === 'POST') {
        const body = await readJsonBody<{ email?: string; password?: string }>(request);
        const email = body?.email?.trim().toLowerCase() ?? '';
        const password = body?.password ?? '';

        if (!email || !password) {
          return json({ error: 'INVALID_CREDENTIALS' }, 400);
        }

        const user = await env.DB.prepare(
          'SELECT id, email, name, handle, password_hash, karma, created_at FROM users WHERE email = ? LIMIT 1'
        )
          .bind(email)
          .first<UserRow>();

        if (!user) {
          return json({ error: 'INVALID_CREDENTIALS' }, 401);
        }

        const valid = await verifyPassword(password, user.password_hash);
        if (!valid) {
          return json({ error: 'INVALID_CREDENTIALS' }, 401);
        }

        const cookie = await createSession(user.id, url, env);
        const memberships = await getUserMemberships(user.id, env);
        console.log(JSON.stringify({ event: 'user_logged_in', userId: user.id }));

        return json(
          { user: serializeUser(user), memberships },
          200,
          { 'set-cookie': cookie }
        );
      }

      // POST /api/auth/logout
      if (pathname === '/api/auth/logout' && method === 'POST') {
        const cookies = parseCookies(request.headers.get('cookie'));
        const rawToken = cookies[SESSION_COOKIE_NAME];
        if (rawToken) {
          const tokenHash = await sha256Hex(rawToken);
          await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(tokenHash).run();
        }
        return json({ ok: true }, 200, { 'set-cookie': buildSessionCookie('', url, true) });
      }

      // PATCH /api/profile
      if (pathname === '/api/profile' && method === 'PATCH') {
        const user = await getAuthenticatedUser(request, env);
        if (!user) return json({ error: 'AUTH_REQUIRED' }, 401);

        const body = await readJsonBody<{ name?: string }>(request);
        const name = body?.name?.trim() ?? '';
        if (name.length < 2 || name.length > 48) {
          return json({ error: 'INVALID_NAME' }, 400);
        }

        await env.DB.prepare('UPDATE users SET name = ? WHERE id = ?').bind(name, user.id).run();
        return json({ user: { ...serializeUser(user), name } });
      }

      // GET /api/apps
      if (pathname === '/api/apps' && method === 'GET') {
        const user = await getAuthenticatedUser(request, env);
        const [appsRes, feedbacksRes] = await Promise.all([
          env.DB.prepare('SELECT * FROM apps ORDER BY created_at DESC LIMIT 100').all<AppRow>(),
          env.DB.prepare(
            'SELECT id, app_id, user_id, author_handle, note, device_info, created_at FROM feedback_notes ORDER BY created_at DESC LIMIT 300'
          ).all<FeedbackRow>(),
        ]);

        const fbByApp = new Map<
          string,
          Array<{ id: string; author: string; text: string; device: string; createdAt: string }>
        >();
        for (const fb of feedbacksRes.results) {
          const list = fbByApp.get(fb.app_id) ?? [];
          list.push({
            id: fb.id,
            author: fb.author_handle,
            text: fb.note,
            device: fb.device_info,
            createdAt: fb.created_at.slice(0, 10),
          });
          fbByApp.set(fb.app_id, list);
        }

        const apps = appsRes.results.map((row) => ({
          id: row.id,
          name: row.name,
          packageId: row.package_id,
          developerName: row.developer_name,
          developerHandle: row.developer_handle,
          category: row.category,
          descriptionTr: row.description_tr,
          descriptionEn: row.description_en,
          googleGroupUrl: row.google_group_url,
          playWebUrl: row.play_web_url,
          playAndroidUrl: row.play_android_url,
          accentColor: row.accent_color,
          testersCount: row.testers_count,
          targetTesters: row.target_testers,
          currentDay: row.current_day,
          targetDays: row.target_days,
          karmaReward: row.karma_reward,
          createdAt: row.created_at,
          isOwn: Boolean(user && row.owner_user_id === user.id),
          feedbacks: fbByApp.get(row.id) ?? [],
        }));

        return json({ apps });
      }

      // POST /api/apps
      if (pathname === '/api/apps' && method === 'POST') {
        const user = await getAuthenticatedUser(request, env);
        if (!user) return json({ error: 'AUTH_REQUIRED' }, 401);

        const body = await readJsonBody<{
          name?: string;
          packageId?: string;
          developerName?: string;
          category?: string;
          descriptionTr?: string;
          descriptionEn?: string;
          googleGroupUrl?: string;
          playWebUrl?: string;
          playAndroidUrl?: string;
          accentColor?: string;
        }>(request);

        const name = body?.name?.trim() ?? '';
        const packageId = body?.packageId?.trim() ?? '';
        const developerName = (body?.developerName?.trim() || user.name).slice(0, 60);
        const category = VALID_CATEGORIES.has(body?.category ?? '') ? body!.category! : 'tools';
        const descriptionTr = (body?.descriptionTr?.trim() || body?.descriptionEn?.trim() || name).slice(0, 500);
        const descriptionEn = (body?.descriptionEn?.trim() || body?.descriptionTr?.trim() || name).slice(0, 500);
        const googleGroupUrl = body?.googleGroupUrl?.trim() ?? '';
        const playWebUrl = body?.playWebUrl?.trim() ?? '';
        const playAndroidUrl = body?.playAndroidUrl?.trim() || playWebUrl;
        const accentColor = /^#[0-9a-fA-F]{6}$/.test(body?.accentColor ?? '')
          ? body!.accentColor!
          : '#10b981';

        const pkgValid = /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)+$/.test(packageId);
        if (!name || !pkgValid || !isValidHttpUrl(googleGroupUrl) || !isValidHttpUrl(playWebUrl)) {
          return json({ error: 'INVALID_APP_DATA' }, 400);
        }

        const id = `app-${crypto.randomUUID()}`;
        const createdAt = new Date().toISOString().replace('T', ' ').slice(0, 19);

        await env.DB.prepare(
          `INSERT INTO apps (
            id, owner_user_id, name, package_id, developer_name, developer_handle, category,
            description_tr, description_en, google_group_url, play_web_url, play_android_url,
            accent_color, testers_count, target_testers, current_day, target_days, karma_reward, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 12, 1, 14, 15, ?)`
        )
          .bind(
            id,
            user.id,
            name,
            packageId,
            developerName,
            user.handle,
            category,
            descriptionTr,
            descriptionEn,
            googleGroupUrl,
            playWebUrl,
            playAndroidUrl,
            accentColor,
            createdAt
          )
          .run();

        console.log(JSON.stringify({ event: 'app_submitted', appId: id, userId: user.id }));

        return json(
          {
            app: {
              id,
              name,
              packageId,
              developerName,
              developerHandle: user.handle,
              category,
              descriptionTr,
              descriptionEn,
              googleGroupUrl,
              playWebUrl,
              playAndroidUrl,
              accentColor,
              testersCount: 1,
              targetTesters: 12,
              currentDay: 1,
              targetDays: 14,
              karmaReward: 15,
              createdAt,
              isOwn: true,
              feedbacks: [],
            },
          },
          201
        );
      }

      // Dynamic /api/apps/:id/(join|checkin|feedback)
      const appActionMatch = pathname.match(/^\/api\/apps\/([^/]+)\/(join|checkin|feedback)$/);
      if (appActionMatch && method === 'POST') {
        const user = await getAuthenticatedUser(request, env);
        if (!user) return json({ error: 'AUTH_REQUIRED' }, 401);

        const appId = decodeURIComponent(appActionMatch[1]);
        const action = appActionMatch[2];

        const app = await env.DB.prepare(
          'SELECT id, name, karma_reward, testers_count FROM apps WHERE id = ? LIMIT 1'
        )
          .bind(appId)
          .first<{ id: string; name: string; karma_reward: number; testers_count: number }>();

        if (!app) {
          return json({ error: 'APP_NOT_FOUND' }, 404);
        }

        const today = getTodayUtc();

        if (action === 'join') {
          const existing = await env.DB.prepare(
            'SELECT id FROM test_memberships WHERE app_id = ? AND user_id = ? LIMIT 1'
          )
            .bind(appId, user.id)
            .first<{ id: string }>();

          if (existing) {
            return json({ error: 'ALREADY_JOINED' }, 409);
          }

          const membershipId = crypto.randomUUID();
          const initialDates = JSON.stringify([today]);

          await env.DB.batch([
            env.DB.prepare(
              'INSERT INTO test_memberships (id, app_id, user_id, days_completed, checkin_dates) VALUES (?, ?, ?, 1, ?)'
            ).bind(membershipId, appId, user.id, initialDates),
            env.DB.prepare(
              'UPDATE apps SET testers_count = testers_count + 1 WHERE id = ?'
            ).bind(appId),
            env.DB.prepare('UPDATE users SET karma = karma + ? WHERE id = ?').bind(
              app.karma_reward,
              user.id
            ),
          ]);

          return json({
            karma: user.karma + app.karma_reward,
            testersCount: app.testers_count + 1,
            membership: {
              appId,
              joinedAt: today,
              daysCompleted: 1,
              checkinDates: [today],
            },
          });
        }

        if (action === 'checkin') {
          const membership = await env.DB.prepare(
            'SELECT id, days_completed, checkin_dates, joined_at FROM test_memberships WHERE app_id = ? AND user_id = ? LIMIT 1'
          )
            .bind(appId, user.id)
            .first<MembershipRow>();

          if (!membership) {
            return json({ error: 'NOT_JOINED' }, 400);
          }

          let dates: string[] = [];
          try {
            const parsed = JSON.parse(membership.checkin_dates);
            if (Array.isArray(parsed)) dates = parsed.map(String);
          } catch {
            dates = [];
          }

          if (dates.includes(today)) {
            return json({ error: 'ALREADY_CHECKED_IN' }, 409);
          }

          const nextDates = [...dates, today];
          const nextDays = Math.min(14, membership.days_completed + 1);

          await env.DB.batch([
            env.DB.prepare(
              'UPDATE test_memberships SET days_completed = ?, checkin_dates = ? WHERE id = ?'
            ).bind(nextDays, JSON.stringify(nextDates), membership.id),
            env.DB.prepare('UPDATE users SET karma = karma + 5 WHERE id = ?').bind(user.id),
          ]);

          return json({
            karma: user.karma + 5,
            membership: {
              appId,
              joinedAt: membership.joined_at.slice(0, 10),
              daysCompleted: nextDays,
              checkinDates: nextDates,
            },
          });
        }

        if (action === 'feedback') {
          const body = await readJsonBody<{ text?: string; device?: string }>(request);
          const text = body?.text?.trim().slice(0, 500) ?? '';
          const device = (body?.device?.trim() || 'Android Device').slice(0, 80);

          if (!text) {
            return json({ error: 'EMPTY_FEEDBACK' }, 400);
          }

          const fbId = `fb-${crypto.randomUUID()}`;
          await env.DB.prepare(
            'INSERT INTO feedback_notes (id, app_id, user_id, author_handle, note, device_info) VALUES (?, ?, ?, ?, ?, ?)'
          )
            .bind(fbId, appId, user.id, user.handle, text, device)
            .run();

          return json(
            {
              feedback: {
                id: fbId,
                author: user.handle,
                text,
                device,
                createdAt: today,
              },
            },
            201
          );
        }
      }

      return json({ error: 'NOT_FOUND' }, 404);
    } catch (err) {
      console.error(
        JSON.stringify({
          event: 'api_error',
          path: pathname,
          method,
          message: err instanceof Error ? err.message : String(err),
        })
      );
      return json({ error: 'INTERNAL_ERROR' }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
