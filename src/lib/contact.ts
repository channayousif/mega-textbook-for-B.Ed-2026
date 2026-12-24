/** Contact form (#1008). The server checks everything again: supabase/functions/contact-submit. */
import { getSupabase } from '@site/src/lib/supabase';

export type ContactMessageRow = {
  id: string; name: string; email: string; message: string; locale: 'en' | 'ur';
  emailed: boolean; answered_at: string | null; created_at: string;
};

async function client() {
  const supabase = await getSupabase();
  if (!supabase) throw new Error('not_configured');
  return supabase;
}

export async function sendContactMessage(input: { name: string; email: string; message: string; locale: 'en' | 'ur'; website: string }): Promise<boolean> {
  try {
    const { data, error } = await (await client()).functions.invoke('contact-submit', { body: input });
    return !error && Boolean((data as { ok?: boolean } | null)?.ok);
  } catch {
    return false;
  }
}

/** Admin only, by row-level security (0064). */
export async function fetchContactMessages(): Promise<ContactMessageRow[]> {
  const { data, error } = await (await client()).from('contact_messages').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) throw error;
  return (data as ContactMessageRow[]) ?? [];
}
export async function setAnswered(id: string, answered: boolean): Promise<void> {
  const { error } = await (await client()).from('contact_messages').update({ answered_at: answered ? new Date().toISOString() : null }).eq('id', id);
  if (error) throw error;
}
export async function deleteContactMessage(id: string): Promise<void> {
  const { error } = await (await client()).from('contact_messages').delete().eq('id', id);
  if (error) throw error;
}
