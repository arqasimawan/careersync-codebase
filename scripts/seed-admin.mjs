import { createClient } from '@supabase/supabase-js';

const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

if (!url || !serviceKey) {
  console.error('Missing Supabase URL or service role key. Set VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your environment.');
  process.exit(1);
}

const supabase = createClient(url, serviceKey);

const ADMIN_EMAIL = 'admin@careersync.com';
const ADMIN_PASSWORD = 'admin123';
const ADMIN_NAME = 'Admin User';

async function ensureAdmin() {
  const list = await supabase.auth.admin.listUsers({ page: 1, perPage: 200 });
  if (list.error) {
    console.error('Error listing users:', list.error.message);
    process.exit(1);
  }
  const existing = (list.data?.users || []).find((u) => u.email === ADMIN_EMAIL);
  if (existing) {
    console.log('Admin user already exists:', existing.id);
    // Ensure metadata marks role=admin and name
    const upd = await supabase.auth.admin.updateUserById(existing.id, {
      user_metadata: { ...(existing.user_metadata || {}), role: 'admin', name: ADMIN_NAME },
    });
    if (upd.error) {
      console.error('Error updating admin metadata:', upd.error.message);
      process.exit(1);
    }
    console.log('Admin metadata ensured.');
    return;
  }
  const created = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    email_confirm: true,
    user_metadata: { role: 'admin', name: ADMIN_NAME },
  });
  if (created.error) {
    console.error('Error creating admin user:', created.error.message);
    process.exit(1);
  }
  console.log('Admin user created:', created.data?.user?.id);
}

ensureAdmin().catch((e) => {
  console.error('Unexpected error:', e);
  process.exit(1);
});