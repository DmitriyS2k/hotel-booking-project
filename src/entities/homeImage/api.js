import { supabase } from '../../shared/api/supabaseClient';

export async function fetchHomeImages() {
  const { data, error } = await supabase
    .from('home_images')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}
