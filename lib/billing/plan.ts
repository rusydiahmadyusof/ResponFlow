import { z } from "zod";

export const planKeys = ["free", "pilot", "pro"] as const;
export type Plan = (typeof planKeys)[number];

export const planSchema = z.enum(planKeys);

/** Max active leads per plan (soft limit enforced in app). */
export const PLAN_LEAD_LIMITS: Record<Plan, number> = {
  free: 75,
  pilot: 2000,
  pro: 50000,
};

export function parsePlan(raw: string | null | undefined): Plan {
  const p = planSchema.safeParse(raw);
  return p.success ? p.data : "free";
}

export function leadLimitForPlan(plan: Plan): number {
  return PLAN_LEAD_LIMITS[plan];
}
