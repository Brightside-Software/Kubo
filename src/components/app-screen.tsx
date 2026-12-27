import { Screen } from "@/components/screen";
import { createProject } from "@/app/dashboard/actions";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { APP_LINKS } from "@/lib/links";
import type screens from "@/screens";

/** Écran protégé : remplace les noms d'exemple par les vrais. */
export async function AppScreen({ name }: { name: keyof typeof screens }) {
  const user = await requireUser();
  if ((name === "V7" || name === "V15") && !(await isStaff(user.id, name))) return <p className="p-8">Accès réservé à l’équipe Kubo.</p>;
  const project = await db.project.findFirst({ where: { members: { some: { userId: user.id } } }, orderBy: { createdAt: "asc" } });
  return <Screen name={name} links={APP_LINKS} swap={{ Roxxor: user.name, ...(project && { Studio: project.name }) }} createProject={createProject} />;
}

async function isStaff(id: string, screen: string) {
  const role = (await db.user.findUnique({ where: { id }, select: { siteRole: true } }))?.siteRole;
  return role === "ADMIN" || role === "DEVELOPER" || (screen === "V15" && role === "WRITER");
}
