import { z } from "zod";

export const leadStages = [
  "new",
  "contacted",
  "follow_up",
  "won",
  "lost",
] as const;

export type LeadStage = (typeof leadStages)[number];

const optionalTrimmed = z
  .string()
  .optional()
  .transform((v) => {
    if (v == null) return null;
    const t = v.trim();
    return t.length ? t : null;
  });

export const leadCreateSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  phone: z.string().trim().min(1, "Phone is required"),
  source: optionalTrimmed,
  stage: z.enum(leadStages),
  follow_up_at: z
    .string()
    .optional()
    .transform((v) => {
      if (v == null || v === "") return null;
      return v;
    }),
  value_estimate: z
    .string()
    .optional()
    .transform((v) => {
      if (v == null || v.trim() === "") return null;
      const n = Number(v);
      return Number.isFinite(n) ? n : null;
    }),
});

export const leadUpdateSchema = leadCreateSchema.extend({
  id: z.string().uuid(),
});
