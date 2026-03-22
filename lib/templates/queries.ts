import { createClient } from "@/lib/supabase/server";
import type { TemplateLang } from "@/lib/templates/validation";

export type MessageTemplate = {
  id: string;
  title: string;
  body: string;
  lang: TemplateLang;
  created_at: string;
  updated_at: string;
};

export async function listTemplates(): Promise<MessageTemplate[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("message_templates")
    .select("id,title,body,lang,created_at,updated_at")
    .eq("owner_id", user.id)
    .order("updated_at", { ascending: false });

  if (error || !data) return [];
  return data as MessageTemplate[];
}

export async function getTemplate(
  id: string,
): Promise<MessageTemplate | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("message_templates")
    .select("id,title,body,lang,created_at,updated_at")
    .eq("id", id)
    .eq("owner_id", user.id)
    .maybeSingle();

  if (error || !data) return null;
  return data as MessageTemplate;
}
