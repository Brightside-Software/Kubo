import { db } from "./db";

export const slugify = (name: string) =>
  name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";

/** cube, cube-1, cube-2... La contrainte @unique reste la garantie finale. */
export async function freeSlug(name: string) {
  const base = slugify(name);
  const taken = new Set((await db.project.findMany({ where: { slug: { startsWith: base } }, select: { slug: true } })).map((p) => p.slug));
  let slug = base;
  for (let i = 1; taken.has(slug); i++) slug = `${base}-${i}`;
  return slug;
}
