import { createClient } from "@/lib/supabase/server";

export type LeadNote = {
  id: string;
  body: string;
  created_at: string;
  author_id: string;
};

export async function listNotesForLead(leadId: string): Promise<LeadNote[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("lead_notes")
    .select("id,body,created_at,author_id")
    .eq("lead_id", leadId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as LeadNote[];
}
