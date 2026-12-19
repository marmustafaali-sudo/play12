interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  DB?: D1Database;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });

export const onRequestGet = async ({ env }: PagesContext) => {
  if (!env.DB) {
    return json({ mode: 'demo', apps: [] }, 200);
  }

  const { results } = await env.DB.prepare(
    'SELECT * FROM apps ORDER BY created_at DESC LIMIT 100'
  ).all();

  return json({ mode: 'd1', apps: results }, 200);
};

export const onRequestPost = async ({ request, env }: PagesContext) => {
  if (!env.DB) {
    return json({ error: 'D1 database binding is not configured yet.' }, 503);
  }

  const body = (await request.json()) as Record<string, string>;
  if (!body.name || !body.packageId || !body.googleGroupUrl || !body.playWebUrl) {
    return json({ error: 'Missing required app fields.' }, 400);
  }

  const id = crypto.randomUUID();
  await env.DB.prepare(
    `INSERT INTO apps (
      id, name, package_id, developer_name, developer_handle, category,
      description_tr, description_en, google_group_url, play_web_url, play_android_url, accent_color
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      body.name.trim(),
      body.packageId.trim(),
      (body.developerName || 'Indie Dev').trim(),
      (body.developerHandle || '@indiedev').trim(),
      body.category || 'tools',
      (body.descriptionTr || body.descriptionEn || '').trim(),
      (body.descriptionEn || body.descriptionTr || '').trim(),
      body.googleGroupUrl.trim(),
      body.playWebUrl.trim(),
      (body.playAndroidUrl || body.playWebUrl).trim(),
      body.accentColor || '#10b981'
    )
    .run();

  return json({ id, success: true }, 201);
};
