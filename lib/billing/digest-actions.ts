"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function setDigestPreference(formData: FormData): Promise<void> {
  const raw = formData.get("enabled");
  const enabled = raw === "true";

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_digest_enabled", {
    p_enabled: enabled,
  });

  if (error) {
    console.error("set_digest_enabled:", error.message);
    return;
  }

  revalidatePath("/billing");
}
