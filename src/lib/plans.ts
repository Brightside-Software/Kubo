import type { Plan } from "@prisma/client";

const GB = 1024 ** 3;
export const PAYMENTS_ENABLED = false;

// null = sur mesure (défini au cas par cas)
export const PLANS: Record<Plan, { teams: number | null; webhooks: number | null; storage: number | null; customMessages: boolean }> = {
  FREE: { teams: 3, webhooks: 1, storage: 1 * GB, customMessages: false },
  BASIC: { teams: 25, webhooks: 5, storage: 50 * GB, customMessages: true },
  ULTRA: { teams: 50, webhooks: 10, storage: 250 * GB, customMessages: true },
  ENTERPRISE: { teams: null, webhooks: null, storage: null, customMessages: true },
};

/** Offre expirée : seules les teams les plus anciennes restent modifiables. */
export function editableTeamIds(plan: Plan, teams: { id: string; createdAt: Date }[]) {
  const sorted = [...teams].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  return new Set(sorted.slice(0, PLANS[plan].teams ?? sorted.length).map((t) => t.id));
}
