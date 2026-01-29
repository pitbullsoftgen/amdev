/**
 * Universal Database Adapter (D1 + Supabase)
 */

export interface AppSettings {
  affiliate_link: string;
}

export interface DatabaseAdapter {
  getSettings(): Promise<AppSettings>;
  saveSettings(settings: Partial<AppSettings>): Promise<void>;
  getType(): string;
}

class D1Adapter implements DatabaseAdapter {
  constructor(private d1: any) {}
  
  async getSettings(): Promise<AppSettings> {
    const result = await this.d1.prepare('SELECT affiliate_link FROM settings WHERE id = 1').first();
    return { affiliate_link: result?.affiliate_link || 'https://amazon.com' };
  }

  async saveSettings(settings: Partial<AppSettings>): Promise<void> {
    if (settings.affiliate_link) {
      await this.d1.prepare('UPDATE settings SET affiliate_link = ? WHERE id = 1').bind(settings.affiliate_link).run();
    }
  }

  getType() { return 'Cloudflare D1'; }
}

class SupabaseAdapter implements DatabaseAdapter {
  constructor(private url: string, private key: string) {}
  private get endpoint() { return `${this.url}/rest/v1/settings`; }

  async getSettings(): Promise<AppSettings> {
    try {
      const res = await fetch(`${this.endpoint}?id=eq.1&select=affiliate_link`, {
        headers: { 
          'apikey': this.key, 
          'Authorization': `Bearer ${this.key}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        if (res.status === 404 || errorData.code === 'PGRST116' || errorData.message?.includes('relation "settings" does not exist')) {
          throw new Error('SCHEMA_MISSING: Table "settings" not found in Supabase.');
        }
        throw new Error(`SUPABASE_API_ERROR: ${res.status} ${errorData.message || ''}`);
      }

      const data = await res.json();
      if (!data || data.length === 0) {
        throw new Error('ROW_MISSING: Table exists but Row ID 1 is missing. Run the INSERT SQL command.');
      }
      return { affiliate_link: data[0].affiliate_link || 'https://amazon.com' };
    } catch (e: any) {
      console.error('Supabase getSettings diagnostic:', e.message);
      throw e;
    }
  }

  async saveSettings(settings: Partial<AppSettings>): Promise<void> {
    try {
      const res = await fetch(`${this.endpoint}?id=eq.1`, {
        method: 'PATCH',
        headers: { 
          'apikey': this.key, 
          'Authorization': `Bearer ${this.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(settings)
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(`SUPABASE_WRITE_ERROR: ${res.status} ${errorData.message || ''}`);
      }
    } catch (e: any) {
      console.error('Supabase saveSettings diagnostic:', e.message);
      throw e;
    }
  }

  getType() { return 'Supabase Postgres'; }
}

export function getDatabase(env: any): DatabaseAdapter {
  const provider = env.DB_PROVIDER || (typeof process !== 'undefined' ? process.env.DB_PROVIDER : null);

  if (provider === 'cloudflare' && env.DB) {
    return new D1Adapter(env.DB);
  }

  if (provider === 'supabase') {
    const url = env.SUPABASE_URL || (typeof process !== 'undefined' ? process.env.SUPABASE_URL : null);
    const key = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SERVICE_KEY || (typeof process !== 'undefined' ? (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY) : null);
    if (!url || !key) {
      throw new Error('DATABASE_NOT_CONFIGURED: Missing SUPABASE_URL or keys.');
    }
    return new SupabaseAdapter(url, key);
  }

  throw new Error('DATABASE_NOT_CONFIGURED: No DB_PROVIDER specified.');
}