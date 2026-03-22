"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

type LogoutButtonProps = {
  logoutLabel?: string;
  signingOutLabel?: string;
};

export function LogoutButton(props: LogoutButtonProps = {}) {
  const {
    logoutLabel = "Log out",
    signingOutLabel = "Signing out…",
  } = props;
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push("/login");
        router.refresh();
      }}
      className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
    >
      {pending ? signingOutLabel : logoutLabel}
    </button>
  );
}
