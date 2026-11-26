import type { SiteContent } from './site-content';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '') ?? '';
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ?? '';
const BUCKET_NAME = 'site-media';
const ROW_ID = 'main';

export const SUPABASE_SETUP_SQL = `-- Execute este SQL no SQL Editor do seu projeto Supabase:
create table if not exists public.site_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

-- Permissões explícitas para a role anon (chave pública)
grant usage on schema public to anon;
grant all on public.site_content to anon;

drop policy if exists "Leitura publica do conteudo" on public.site_content;
create policy "Leitura publica do conteudo"
  on public.site_content for select
  to anon
  using (true);

drop policy if exists "Escrita publica do conteudo" on public.site_content;
create policy "Escrita publica do conteudo"
  on public.site_content for all
  to anon
  using (true)
  with check (true);

-- Permissões para upload de imagens no bucket site-media
drop policy if exists "Leitura publica de midia" on storage.objects;
create policy "Leitura publica de midia"
  on storage.objects for select
  using (bucket_id = 'site-media');

drop policy if exists "Upload publico de midia" on storage.objects;
create policy "Upload publico de midia"
  on storage.objects for insert
  with check (bucket_id = 'site-media');

drop policy if exists "Atualizacao publica de midia" on storage.objects;
create policy "Atualizacao publica de midia"
  on storage.objects for update
  using (bucket_id = 'site-media');

drop policy if exists "Exclusao publica de midia" on storage.objects;
create policy "Exclusao publica de midia"
  on storage.objects for delete
  using (bucket_id = 'site-media');`;

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

function getHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    ...extra,
  };
}

export async function checkSupabaseConnection(): Promise<{
  ok: boolean;
  reason?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { ok: false, reason: 'Variáveis VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY ausentes.' };
  }
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_content?id=eq.${ROW_ID}&select=id`, {
      headers: getHeaders(),
    });
    if (res.ok) {
      return { ok: true };
    }
    const text = await res.text();
    if (res.status === 404 || text.includes('PGRST205') || text.includes('does not exist')) {
      return { ok: false, reason: 'Tabela site_content ainda não criada no Supabase.' };
    }
    return { ok: false, reason: `Erro HTTP ${res.status}: ${text}` };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : 'Falha de rede' };
  }
}

export async function fetchContentFromSupabase(): Promise<Partial<SiteContent> | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_content?id=eq.${ROW_ID}&select=data`, {
      headers: getHeaders(),
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as { data?: Partial<SiteContent> }[];
    if (Array.isArray(rows) && rows.length > 0 && rows[0]?.data) {
      return rows[0].data;
    }
    return null;
  } catch {
    return null;
  }
}

export async function saveContentToSupabase(content: SiteContent): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_content`, {
      method: 'POST',
      headers: getHeaders({
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      }),
      body: JSON.stringify({
        id: ROW_ID,
        data: content,
        updated_at: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function uploadImageToSupabase(file: File, folder = 'uploads'): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const safeName = file.name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9._-]/g, '_');
    const objectPath = `${folder}/${Date.now()}-${safeName}`;
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET_NAME}/${objectPath}`, {
      method: 'POST',
      headers: getHeaders({
        'Content-Type': file.type || 'application/octet-stream',
        'x-upsert': 'true',
      }),
      body: file,
    });
    if (!res.ok) return null;
    return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${objectPath}`;
  } catch {
    return null;
  }
}
