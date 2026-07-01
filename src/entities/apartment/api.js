import { supabase } from '../../shared/api/supabaseClient';

export async function fetchApartments() {
  const { data, error } = await supabase
    .from('apartments')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}

export async function fetchApartmentById(id) {
  const { data, error } = await supabase
    .from('apartments')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function fetchApartmentsByUserId(userId) {
  const { data, error } = await supabase
    .from('apartments')
    .select('*')
    .eq('user_id_who_book', userId)
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}

export async function bookApartment({ apartmentId, userId }) {
  const { error } = await supabase
    .from('apartments')
    .update({ is_book: true, user_id_who_book: userId })
    .eq('id', apartmentId);

  if (error) throw error;
}

export async function unbookApartment(apartmentId) {
  const { error } = await supabase
    .from('apartments')
    .update({ is_book: false, user_id_who_book: null })
    .eq('id', apartmentId);

  if (error) throw error;
}
