import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';

// Load env from .env.local if not provided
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

async function main() {
  console.log('Supabase URL:', url);
  console.log('Anon key present:', Boolean(anon));

  // Basic select from challenges
  const ch = await supabase
    .from('challenges')
    .select('id,title')
    .limit(3);
  if (ch.error) {
    console.error('Challenges select error:', ch.error.message);
    process.exit(1);
  }
  console.log(`[OK] Challenges read: ${ch.data?.length ?? 0} rows`);

  // Basic insert and cleanup in submissions
  const testPayload = {
    challenge_id: ch.data && ch.data.length ? ch.data[0].id : null,
    user_email: 'diagnostic@careersync.com',
    user_name: 'Diagnostic Runner',
    code: '// test',
    status: 'pending',
    result_message: 'diagnostic',
  };

  if (!testPayload.challenge_id) {
    console.log('[INFO] No challenges found; skipping submissions insert test.');
  } else {
    const ins = await supabase
      .from('submissions')
      .insert(testPayload)
      .select('id')
      .single();
    if (ins.error) {
      console.error('Submissions insert error:', ins.error.message);
      process.exit(1);
    }
    console.log('[OK] Submissions insert succeeded, id:', ins.data?.id);

    const del = await supabase.from('submissions').delete().eq('id', ins.data?.id);
    if (del.error) {
      console.error('Cleanup delete error:', del.error.message);
      process.exit(1);
    }
    console.log('[OK] Cleanup delete succeeded');
  }

  console.log('Supabase connectivity looks good.');
}

main().catch((e) => {
  console.error('Unexpected error:', e);
  process.exit(1);
});