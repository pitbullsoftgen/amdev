# Amazon Wave | Premium Rewards Mainframe

A high-performance, futuristic landing page designed for luxury Web3 rewards marketing. Built with a "Universal Database Adapter" architecture to support seamless scaling across Cloudflare and Vercel.

## 🚀 Deployment Strategy

### 1. Cloudflare Pages (D1 SQL)
Ideal for low-latency edge performance.
- **Provider**: Set `DB_PROVIDER=cloudflare`
- **Database**: Bind a D1 Database named `DB`.
- **Initialization**: Run the following in your D1 console:
  ```sql
  CREATE TABLE config (key TEXT PRIMARY KEY, value TEXT);
  INSERT INTO config (key, value) VALUES ('START_NOW_URL', 'https://amazon.com');
  ```

### 2. Vercel (Supabase Postgres)
Ideal for standard serverless workflows.
- **Provider**: Set `DB_PROVIDER=supabase`
- **Environment**: 
  - `SUPABASE_URL`: Your project URL.
  - `SUPABASE_SERVICE_ROLE_KEY`: Your service role API key.
- **Initialization**: Run in Supabase SQL Editor:
  ```sql
  CREATE TABLE config (key TEXT PRIMARY KEY, value TEXT);
  INSERT INTO config (key, value) VALUES ('START_NOW_URL', 'https://amazon.com');
  ```

## 🔐 Admin Access
- **Portal**: `/admin`
- **Default Credentials**: `test` / `root`
- **Functionality**: Global synchronization of the "Start Now" target across all UI components.

## 🎨 Design Philosophy
- **Aesthetic**: Futuristic "Mainframe" UI.
- **Visuals**: Gold Liquid WebGL shaders, 3D CSS transforms, and 256-bit encryption styling.
- **Authenticity**: Premium Amazon branding with high-end luxury accents.