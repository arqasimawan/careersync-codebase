import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';

let url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
let anon = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

if (!url || !anon) {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    const getVal = (key) => {
      const m = content.match(new RegExp(`^\\s*${key}\\s*=\\s*(.+)`, 'm'));
      return m ? m[1].trim().replace(/^"|"$/g, '') : undefined;
    };
    url = url || getVal('VITE_SUPABASE_URL');
    anon = anon || getVal('VITE_SUPABASE_ANON_KEY');
  }
}

if (!url || !anon) {
  console.error('Missing Supabase URL or anon key. Ensure .env.local has VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  process.exit(1);
}

const supabase = createClient(url, anon);

const ADMIN_EMAIL = 'admin@careersync.com';
const ADMIN_PASSWORD = 'admin123';
const ADMIN_NAME = 'Admin User';

async function seedAdminAnon() {
  const { data, error } = await supabase.auth.signUp({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    options: { data: { role: 'admin', name: ADMIN_NAME } },
  });
  if (error) {
    console.error('SignUp error:', error.message);
    process.exit(1);
  }
  console.log('Admin user signup initiated. User ID:', data.user?.id);
  if (!data.session) {
    console.log('Note: Email confirmation may be required before login.');
  }
}

seedAdminAnon().catch((e) => {
  console.error('Unexpected error:', e);
  process.exit(1);
});