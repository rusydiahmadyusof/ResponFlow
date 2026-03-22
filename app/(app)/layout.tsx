import { AppShell } from "@/components/app-shell";
import { ensureUserProfile } from "@/lib/billing/profile";
import { getServerDictionary } from "@/lib/i18n/server";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await ensureUserProfile();
  const { locale, dict } = await getServerDictionary();

  return (
    <AppShell
      locale={locale}
      nav={dict.nav}
      shell={dict.shell}
      auth={dict.auth}
      localeLabels={dict.locale}
    >
      {children}
    </AppShell>
  );
}
