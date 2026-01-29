import { getDatabase } from '../lib/db';

export default async function handler(req: any, res: any) {
  try {
    const db = getDatabase(process.env);

    if (req.method === 'GET') {
      const settings = await db.getSettings();
      return res.status(200).json({ ...settings, provider: db.getType() });
    }

    if (req.method === 'POST') {
      const body = req.body;
      await db.saveSettings(body);
      return res.status(200).json({ success: true });
    }

    return res.status(405).end();
  } catch (error: any) {
    const isConfigError = error.message === 'DATABASE_NOT_CONFIGURED';
    return res.status(isConfigError ? 503 : 500).json({ 
      error: error.message,
      code: isConfigError ? 'DATABASE_NOT_CONFIGURED' : 'INTERNAL_ERROR'
    });
  }
}