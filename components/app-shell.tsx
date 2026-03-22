"use client";

import { LogoutButton } from "@/components/logout-button";
import { LocaleToggle } from "@/components/locale-toggle";
import type { AppDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navRoutes = [
  { href: "/dashboard", key: "dashboard" as const },
  { href: "/leads", key: "leads" as const },
  { href: "/follow-up", key: "followUp" as const },
  { href: "/templates", key: "templates" as const },
  { href: "/billing", key: "billing" as const },
  { href: "/team", key: "team" as const },
];

function NavLinks({
  nav,
  onNavigate,
  className,
}: {
  nav: AppDictionary["nav"];
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {navRoutes.map((item) => {
        const label = nav[item.key];
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-emerald-600/15 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200"
                  : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function AppShell({
  children,
  locale,
  nav,
  shell,
  auth,
  localeLabels,
}: {
  children: React.ReactNode;
  locale: Locale;
  nav: AppDictionary["nav"];
  shell: AppDictionary["shell"];
  auth: AppDictionary["auth"];
  localeLabels: AppDictionary["locale"];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-1 bg-zinc-50 dark:bg-zinc-950">
      <aside
        className="hidden w-56 shrink-0 flex-col border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 md:flex"
        aria-label="Main navigation"
      >
        <div className="flex h-14 items-center border-b border-zinc-200 px-4 dark:border-zinc-800">
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-zinc-900 dark:text-zinc-50"
          >
            {shell.brand}
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto p-3">
          <NavLinks nav={nav} className="flex flex-col gap-1" />
        </nav>
        <div className="space-y-2 border-t border-zinc-200 p-3 dark:border-zinc-800">
          <LocaleToggle locale={locale} labels={localeLabels} />
          <LogoutButton
            logoutLabel={auth.logout}
            signingOutLabel={auth.signingOut}
          />
        </div>
      </aside>

      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div
        id="mobile-drawer"
        className={`fixed inset-y-0 left-0 z-50 w-56 max-w-[85vw] transform border-r border-zinc-200 bg-white shadow-lg transition-transform duration-200 ease-out dark:border-zinc-800 dark:bg-zinc-900 md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-14 items-center border-b border-zinc-200 px-4 dark:border-zinc-800">
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            {shell.menu}
          </span>
        </div>
        <nav className="p-3" aria-label="Mobile main navigation">
          <NavLinks
            nav={nav}
            className="flex flex-col gap-1"
            onNavigate={() => setOpen(false)}
          />
        </nav>
        <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">
          <LocaleToggle locale={locale} labels={localeLabels} />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-zinc-200 bg-white/95 px-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/95 md:hidden">
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 dark:border-zinc-700 dark:text-zinc-100"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Open menu</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>
          <div className="min-w-0 flex-1">
            <span className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {shell.brand}
            </span>
          </div>
          <LocaleToggle locale={locale} labels={localeLabels} />
          <LogoutButton
            logoutLabel={auth.logout}
            signingOutLabel={auth.signingOut}
          />
        </header>
        <div className="flex-1 overflow-x-hidden">{children}</div>
      </div>
    </div>
  );
}
