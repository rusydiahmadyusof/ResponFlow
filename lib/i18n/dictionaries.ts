import type { Locale } from "@/lib/i18n/config";

export type AppDictionary = {
  nav: {
    dashboard: string;
    leads: string;
    followUp: string;
    templates: string;
    billing: string;
    team: string;
  };
  shell: { menu: string; brand: string };
  auth: { logout: string; signingOut: string };
  locale: { label: string; en: string; bm: string };
  leads: {
    title: string;
    subtitle: string;
    newLead: string;
    stage: string;
    allStages: string;
    search: string;
    searchPlaceholder: string;
    apply: string;
    reset: string;
    colName: string;
    colPhone: string;
    colStage: string;
    colFollowUp: string;
    colUpdated: string;
    demoBadge: string;
    emptyFiltered: string;
    emptyFilteredHint: string;
    createFirst: string;
    importCsv: string;
    exportCsv: string;
    downloadTemplate: string;
    backToList: string;
    detailHelp: string;
    openWhatsApp: string;
  };
  stages: Record<string, string>;
  followUp: {
    title: string;
    subtitle: string;
    bucketOverdue: string;
    bucketToday: string;
    bucketUpcoming: string;
    overdueDesc: string;
    todayDesc: string;
    upcomingDesc: string;
    leadCount: string;
    leadCountPlural: string;
    emptyBucket: string;
    followUpLabel: string;
    recordFollowUp: string;
    timezoneNote: string;
    bucketLabelOverdue: string;
    bucketLabelToday: string;
    bucketLabelUpcoming: string;
    leadSingular: string;
    leadPlural: string;
    formNextFollowUp: string;
    formClearFollowUp: string;
    formStage: string;
    formSave: string;
    formCancel: string;
    formClose: string;
    formUpdated: string;
    formSaving: string;
    formOpenLead: string;
    openWhatsApp: string;
  };
  dashboard: {
    title: string;
    signedInAs: string;
    countsNote: string;
    kpiTitle: string;
    kpiSubtitle: string;
    kpiEmpty: string;
    kpiEmptyHint: string;
    kpiQueueLink: string;
    kpiRateSuffix: string;
    kpiDownload: string;
    overdueCard: string;
    overdueHint: string;
    todayCard: string;
    todayHint: string;
    wonCard: string;
    wonHint: string;
    lostCard: string;
    lostHint: string;
    demoTitle: string;
    demoBody: string;
    demoButton: string;
    demoSuccess: string;
    demoError: string;
  };
  importPage: {
    title: string;
    back: string;
    intro: string;
    pickFile: string;
    submit: string;
    uploading: string;
    resultOk: string;
    resultErrors: string;
  };
  billing: {
    title: string;
    subtitle: string;
    planLabel: string;
    usedOfLimit: string;
    remaining: string;
    progressAria: string;
    planFree: string;
    planPilot: string;
    planPro: string;
    pilotBlurb: string;
    contactCta: string;
    limitNote: string;
    emailDigestTitle: string;
    emailDigestBody: string;
    emailDigestStatusOn: string;
    emailDigestStatusOff: string;
    emailDigestTurnOn: string;
    emailDigestTurnOff: string;
    emailDigestScheduleNote: string;
  };
  team: {
    title: string;
    subtitle: string;
    sectionMembers: string;
    sectionSwitch: string;
    sectionInvite: string;
    roleOwner: string;
    roleMember: string;
    badgeYou: string;
    colUser: string;
    colRole: string;
    remove: string;
    switchLabel: string;
    switchSubmit: string;
    inviteIntro: string;
    inviteGenerate: string;
    inviteLinkLabel: string;
    inviteNote: string;
    joinTitle: string;
    joinIntro: string;
    joinMissingToken: string;
    joinSubmit: string;
    joinBack: string;
    copyHint: string;
  };
};

const enStages: AppDictionary["stages"] = {
  new: "New",
  contacted: "Contacted",
  follow_up: "Follow-up",
  won: "Won",
  lost: "Lost",
};

const bmStages: AppDictionary["stages"] = {
  new: "Baharu",
  contacted: "Dihubungi",
  follow_up: "Susulan",
  won: "Menang",
  lost: "Kalah",
};

export const dictionaries: Record<Locale, AppDictionary> = {
  en: {
    nav: {
      dashboard: "Dashboard",
      leads: "Leads",
      followUp: "Follow-up",
      templates: "Templates",
      billing: "Billing",
      team: "Team",
    },
    shell: { menu: "Menu", brand: "ResponFlow" },
    auth: { logout: "Log out", signingOut: "Signing out…" },
    locale: { label: "Language", en: "English", bm: "BM" },
    leads: {
      title: "Leads",
      subtitle:
        "Your pipeline — filter by stage or search by name or phone.",
      newLead: "New lead",
      stage: "Stage",
      allStages: "All stages",
      search: "Search",
      searchPlaceholder: "Name or phone",
      apply: "Apply",
      reset: "Reset",
      colName: "Name",
      colPhone: "Phone",
      colStage: "Stage",
      colFollowUp: "Follow-up",
      colUpdated: "Updated",
      demoBadge: "Demo",
      emptyFiltered: "No leads match your filters.",
      emptyFilteredHint: "Try resetting search or",
      createFirst: "create your first lead",
      importCsv: "Import CSV",
      exportCsv: "Export CSV",
      downloadTemplate: "Download CSV template",
      backToList: "← Back to leads",
      detailHelp:
        "Update stage, follow-up, and contact details. Changes save to your workspace only.",
      openWhatsApp: "Open in WhatsApp",
    },
    stages: enStages,
    followUp: {
      title: "Follow-up queue",
      subtitle:
        "Buckets use Asia/Kuala_Lumpur midnights. Won/Lost stages are excluded.",
      bucketOverdue: "Overdue",
      bucketToday: "Due today",
      bucketUpcoming: "Upcoming",
      overdueDesc:
        "Follow-ups that were due before today — needs attention first.",
      todayDesc: "Scheduled for today in your local business day boundary.",
      upcomingDesc: "Scheduled from tomorrow onward.",
      leadCount: "lead",
      leadCountPlural: "leads",
      emptyBucket: "Nothing here — you're clear.",
      followUpLabel: "Follow-up",
      recordFollowUp: "Record follow-up…",
      timezoneNote: "Buckets use",
      bucketLabelOverdue: "Overdue bucket",
      bucketLabelToday: "Due today bucket",
      bucketLabelUpcoming: "Upcoming bucket",
      leadSingular: "lead",
      leadPlural: "leads",
      formNextFollowUp: "Next follow-up",
      formClearFollowUp: "Clear follow-up date (no reminder)",
      formStage: "Stage (optional)",
      formSave: "Save",
      formCancel: "Cancel",
      formClose: "Close",
      formUpdated: "Updated.",
      formSaving: "Saving…",
      formOpenLead: "Open lead",
      openWhatsApp: "Open in WhatsApp",
    },
    dashboard: {
      title: "Dashboard",
      signedInAs: "Signed in as",
      countsNote:
        "Follow-up counts exclude won/lost and use Asia/Kuala_Lumpur day boundaries, matching the follow-up queue.",
      kpiTitle: "Follow-up KPI (pilot)",
      kpiSubtitle:
        "On-time = marked complete at or before the scheduled follow-up time. Rate uses completions that had a due date (up to 5,000 most recent).",
      kpiEmpty: "No scored completions yet. Use",
      kpiEmptyHint: "→ Record follow-up.",
      kpiQueueLink: "Follow-up queue",
      kpiRateSuffix: "on-time",
      kpiDownload: "Download KPI events (CSV)",
      overdueCard: "Overdue follow-ups",
      overdueHint: "Open queue — overdue section",
      todayCard: "Due today",
      todayHint: "Open queue — due today",
      wonCard: "Won",
      wonHint: "Leads in Won stage",
      lostCard: "Lost",
      lostHint: "Leads in Lost stage",
      demoTitle: "Sample data (pilot)",
      demoBody:
        "Load Malaysian SME-style demo leads to explore the queue and dashboard. Rows are tagged Demo and can be deleted anytime.",
      demoButton: "Load / reset demo leads",
      demoSuccess: "Demo leads loaded.",
      demoError: "Could not load demo leads.",
    },
    importPage: {
      title: "Import leads (CSV)",
      back: "← Back to leads",
      intro:
        "Use the template header row. Stage must be: new, contacted, follow_up, won, or lost. follow_up_at accepts ISO date-time or YYYY-MM-DD.",
      pickFile: "CSV file",
      submit: "Import",
      uploading: "Importing…",
      resultOk: "Imported successfully.",
      resultErrors: "Some rows failed:",
    },
    billing: {
      title: "Billing & plan",
      subtitle:
        "Your workspace lead limit depends on your plan. Upgrades are applied by the team (pilot) or billing (future).",
      planLabel: "Current plan",
      usedOfLimit: "Leads used",
      remaining: "Remaining",
      progressAria: "Lead usage versus plan limit",
      planFree: "Free",
      planPilot: "Pilot",
      planPro: "Pro",
      pilotBlurb:
        "Need a higher limit for your pilot? Contact us and we can move you to Pilot or Pro after verification.",
      contactCta: "Request upgrade",
      limitNote:
        "Limits apply to all leads in your active workspace (including demo rows). Remove leads or upgrade to add more.",
      emailDigestTitle: "Daily email digest",
      emailDigestBody:
        "Get a short summary of overdue and due-today follow-ups for your active workspace. Uses the same Asia/Kuala_Lumpur day boundaries as the app.",
      emailDigestStatusOn: "Digest is on",
      emailDigestStatusOff: "Digest is off",
      emailDigestTurnOn: "Turn on digest",
      emailDigestTurnOff: "Turn off digest",
      emailDigestScheduleNote:
        "Sending is triggered by a scheduled job (e.g. Vercel Cron) with your deployment secrets. At most once every 12 hours per account.",
    },
    team: {
      title: "Team & workspace",
      subtitle:
        "Share one lead pipeline with teammates. Owners can invite; everyone in the workspace can view and edit shared leads.",
      sectionMembers: "Members",
      sectionSwitch: "Active workspace",
      sectionInvite: "Invite teammate",
      roleOwner: "Owner",
      roleMember: "Member",
      badgeYou: "You",
      colUser: "User ID",
      colRole: "Role",
      remove: "Remove",
      switchLabel: "Workspace",
      switchSubmit: "Switch",
      inviteIntro:
        "Generate a one-time link (valid 7 days). Send it to someone who already has an account — they open it while signed in to join as a member.",
      inviteGenerate: "Generate invite link",
      inviteLinkLabel: "Invite link",
      inviteNote:
        "Members use the same lead limit as the workspace owner’s plan.",
      joinTitle: "Join workspace",
      joinIntro:
        "Accept an invite to join a shared workspace. You stay signed in as yourself.",
      joinMissingToken:
        "Missing or invalid token in the URL. Ask the owner for a new invite link.",
      joinSubmit: "Accept & switch to workspace",
      joinBack: "← Back to team",
      copyHint: "Copy this URL and send it securely (e.g. WhatsApp).",
    },
  },
  bm: {
    nav: {
      dashboard: "Papan pemuka",
      leads: "Prospek",
      followUp: "Susulan",
      templates: "Templat",
      billing: "Bil",
      team: "Pasukan",
    },
    shell: { menu: "Menu", brand: "ResponFlow" },
    auth: { logout: "Log keluar", signingOut: "Sedang log keluar…" },
    locale: { label: "Bahasa", en: "English", bm: "BM" },
    leads: {
      title: "Prospek",
      subtitle:
        "Pipeline anda — tapis mengikut peringkat atau cari nama/telefon.",
      newLead: "Prospek baharu",
      stage: "Peringkat",
      allStages: "Semua peringkat",
      search: "Cari",
      searchPlaceholder: "Nama atau telefon",
      apply: "Guna",
      reset: "Set semula",
      colName: "Nama",
      colPhone: "Telefon",
      colStage: "Peringkat",
      colFollowUp: "Susulan",
      colUpdated: "Dikemas kini",
      demoBadge: "Demo",
      emptyFiltered: "Tiada prospek sepadan dengan tapisan.",
      emptyFilteredHint: "Cuba set semula carian atau",
      createFirst: "cipta prospek pertama anda",
      importCsv: "Import CSV",
      exportCsv: "Eksport CSV",
      downloadTemplate: "Muat turun templat CSV",
      backToList: "← Kembali ke prospek",
      detailHelp:
        "Kemas kini peringkat, susulan, dan butiran hubungan. Perubahan disimpan untuk akaun anda sahaja.",
      openWhatsApp: "Buka di WhatsApp",
    },
    stages: bmStages,
    followUp: {
      title: "Baris susulan",
      subtitle:
        "Kumpulan menggunakan tengah malam Asia/Kuala_Lumpur. Peringkat Menang/Kalah tidak disertakan.",
      bucketOverdue: "Lewat",
      bucketToday: "Hari ini",
      bucketUpcoming: "Akan datang",
      overdueDesc:
        "Susulan yang sepatutnya sebelum hari ini — utamakan tindakan.",
      todayDesc: "Dijadualkan untuk hari ini mengikut hari perniagaan setempat.",
      upcomingDesc: "Dijadualkan dari esok dan seterusnya.",
      leadCount: "prospek",
      leadCountPlural: "prospek",
      emptyBucket: "Tiada apa di sini — anda bersih.",
      followUpLabel: "Susulan",
      recordFollowUp: "Rekod susulan…",
      timezoneNote: "Kumpulan menggunakan",
      bucketLabelOverdue: "Kumpulan lewat",
      bucketLabelToday: "Kumpulan hari ini",
      bucketLabelUpcoming: "Kumpulan akan datang",
      leadSingular: "prospek",
      leadPlural: "prospek",
      formNextFollowUp: "Susulan seterusnya",
      formClearFollowUp: "Kosongkan tarikh susulan (tiada peringatan)",
      formStage: "Peringkat (pilihan)",
      formSave: "Simpan",
      formCancel: "Batal",
      formClose: "Tutup",
      formUpdated: "Dikemas kini.",
      formSaving: "Menyimpan…",
      formOpenLead: "Buka prospek",
      openWhatsApp: "Buka di WhatsApp",
    },
    dashboard: {
      title: "Papan pemuka",
      signedInAs: "Log masuk sebagai",
      countsNote:
        "Kiraan susulan mengecualikan menang/kalah dan menggunakan sempadan hari Asia/Kuala_Lumpur, sama seperti baris susulan.",
      kpiTitle: "KPI susulan (pilot)",
      kpiSubtitle:
        "Tepat pada masa = ditanda selesai pada atau sebelum masa susulan yang dijadual. Kadar menggunakan penyiapan yang ada tarikh (sehingga 5,000 terkini).",
      kpiEmpty: "Tiada rekod skor lagi. Guna",
      kpiEmptyHint: "→ Rekod susulan.",
      kpiQueueLink: "Baris susulan",
      kpiRateSuffix: "tepat pada masa",
      kpiDownload: "Muat turun KPI (CSV)",
      overdueCard: "Susulan lewat",
      overdueHint: "Buka baris — bahagian lewat",
      todayCard: "Jatuh tempo hari ini",
      todayHint: "Buka baris — hari ini",
      wonCard: "Menang",
      wonHint: "Prospek peringkat Menang",
      lostCard: "Kalah",
      lostHint: "Prospek peringkat Kalah",
      demoTitle: "Data sampel (pilot)",
      demoBody:
        "Muat prospek demo gaya SME Malaysia untuk cuba baris dan papan pemuka. Baris ditanda Demo dan boleh dipadam bila-bila masa.",
      demoButton: "Muat / set semula prospek demo",
      demoSuccess: "Prospek demo dimuatkan.",
      demoError: "Gagal memuat prospek demo.",
    },
    importPage: {
      title: "Import prospek (CSV)",
      back: "← Kembali ke prospek",
      intro:
        "Guna baris pengepala templat. Peringkat mestilah: new, contacted, follow_up, won, atau lost. follow_up_at terima ISO date-time atau YYYY-MM-DD.",
      pickFile: "Fail CSV",
      submit: "Import",
      uploading: "Sedang import…",
      resultOk: "Import berjaya.",
      resultErrors: "Beberapa baris gagal:",
    },
    billing: {
      title: "Bil & pelan",
      subtitle:
        "Had prospek ruang kerja anda bergantung pada pelan. Naik taraf dilakukan oleh pasukan (pilot) atau bil (akan datang).",
      planLabel: "Pelan semasa",
      usedOfLimit: "Prospek digunakan",
      remaining: "Baki",
      progressAria: "Penggunaan prospek berbanding had pelan",
      planFree: "Percuma",
      planPilot: "Perintis",
      planPro: "Pro",
      pilotBlurb:
        "Perlukan had lebih tinggi untuk perintis anda? Hubungi kami untuk beralih ke Perintis atau Pro selepas pengesahan.",
      contactCta: "Minta naik taraf",
      limitNote:
        "Had merangkumi semua prospek dalam ruang kerja aktif (termasuk demo). Padam prospek atau naik taraf untuk tambah lagi.",
      emailDigestTitle: "Ringkasan e-mel harian",
      emailDigestBody:
        "Terima ringkasan prospek lewat dan jatuh tempo hari ini untuk ruang kerja aktif anda. Menggunakan sempadan hari Asia/Kuala_Lumpur seperti dalam aplikasi.",
      emailDigestStatusOn: "Ringkasan dihidupkan",
      emailDigestStatusOff: "Ringkasan dimatikan",
      emailDigestTurnOn: "Hidupkan ringkasan",
      emailDigestTurnOff: "Matikan ringkasan",
      emailDigestScheduleNote:
        "Penghantaran dijalankan oleh tugas berjadual (cth. Vercel Cron) dengan rahsia deployment. Maksimum sekali setiap 12 jam bagi setiap akaun.",
    },
    team: {
      title: "Pasukan & ruang kerja",
      subtitle:
        "Kongsi satu pipeline prospek. Pemilik boleh jemput; ahli ruang kerja boleh lihat dan edit prospek bersama.",
      sectionMembers: "Ahli",
      sectionSwitch: "Ruang kerja aktif",
      sectionInvite: "Jemput ahli",
      roleOwner: "Pemilik",
      roleMember: "Ahli",
      badgeYou: "Anda",
      colUser: "ID pengguna",
      colRole: "Peranan",
      remove: "Buang",
      switchLabel: "Ruang kerja",
      switchSubmit: "Tukar",
      inviteIntro:
        "Jana pautan sekali guna (sah 7 hari). Hantar kepada seseorang yang sudah ada akaun — mereka buka semasa log masuk untuk sertai sebagai ahli.",
      inviteGenerate: "Jana pautan jemputan",
      inviteLinkLabel: "Pautan jemputan",
      inviteNote: "Ahli menggunakan had prospek yang sama seperti pelan pemilik ruang kerja.",
      joinTitle: "Sertai ruang kerja",
      joinIntro:
        "Terima jemputan untuk ruang kerja bersama. Anda kekal log masuk sebagai diri sendiri.",
      joinMissingToken:
        "Token tiada atau tidak sah dalam URL. Minta pautan baharu daripada pemilik.",
      joinSubmit: "Terima & tukar ruang kerja",
      joinBack: "← Kembali ke pasukan",
      copyHint: "Salin URL ini dan hantar dengan selamat (cth. WhatsApp).",
    },
  },
};

export function getDictionary(locale: Locale): AppDictionary {
  return dictionaries[locale];
}
