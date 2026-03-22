import { getServerDictionary } from "@/lib/i18n/server";
import { JoinInviteForm } from "./join-invite-form";

export default async function TeamJoinPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { dict } = await getServerDictionary();
  const sp = await searchParams;
  const token = typeof sp.token === "string" ? sp.token.trim() : "";

  return <JoinInviteForm token={token} dict={dict.team} />;
}
