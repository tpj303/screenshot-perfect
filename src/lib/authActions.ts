import { supabase } from "@/integrations/supabase/client";
import type { QueryClient } from "@tanstack/react-query";
export async function verifiedUser() {
  const { data, error } = await supabase.auth.getUser();
  return error ? null : data.user;
}
export async function clearAndSignOut(queryClient: QueryClient) {
  await queryClient.cancelQueries();
  queryClient.clear();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
