import { supabase } from '../../shared/api/supabaseClient';

export async function findUserByCredentials(name, password) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('name', name)
    .eq('password', password)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function registerUser(user) {
  const { data, error } = await supabase
    .from('users')
    .insert(user)
    .select()
    .single();

  if (error) throw error;
  return data;
}
