import { getDatabase } from '../../lib/db';

export const onRequest: any = async (context: any) => {
  const { request, env } = context;
  
  try {
    const db = getDatabase(env);

    if (request.method === 'GET') {
      const settings = await db.getSettings();
      return new Response(JSON.stringify({ ...settings, provider: db.getType() }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (request.method === 'POST') {
      const body = await request.json();
      await db.saveSettings(body);
      return new Response(JSON.stringify({ success: true }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(null, { status: 405 });
  } catch (error: any) {
    const isConfigError = error.message === 'DATABASE_NOT_CONFIGURED';
    return new Response(JSON.stringify({ 
      error: error.message,
      code: isConfigError ? 'DATABASE_NOT_CONFIGURED' : 'INTERNAL_ERROR'
    }), { 
      status: isConfigError ? 503 : 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};