import { z } from "zod";

export const templateLangs = ["bm", "en"] as const;
export type TemplateLang = (typeof templateLangs)[number];

export const templateUpsertSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  body: z.string().trim().min(1, "Message is required"),
  lang: z.enum(templateLangs),
});
