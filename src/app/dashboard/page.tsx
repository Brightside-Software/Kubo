import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { createProject } from "./actions";

export default async function Overview() {
  const user = await requireUser();
  const t = await getTranslations("app");
  const [projects, recent] = await Promise.all([
    db.project.findMany({ where: { members: { some: { userId: user.id } } }, orderBy: { createdAt: "asc" } }),
    db.recentFolder.findMany({
      where: { userId: user.id, folder: { project: { members: { some: { userId: user.id } } } } },
      include: { folder: { include: { project: true } } }, orderBy: { openedAt: "desc" }, take: 4,
    }),
  ]);
  const card = "rounded-xl border border-neutral-800 bg-neutral-950 p-4";
  return (
    <main className="mx-auto grid max-w-4xl gap-8 p-8">
      <header className="flex justify-between">
        <h1 className="text-2xl font-semibold">{t("hello", { name: user.name })}</h1>
        <Link href="/dashboard/billing" className="underline">{t("billing")}</Link>
      </header>
      <section className="grid gap-3">
        <h2 className="font-semibold">{t("recent")}</h2>
        {recent.length === 0 && <p className="text-neutral-500">{t("noRecent")}</p>}
        {recent.map(({ folder }) => <div key={folder.id} className={card}>{folder.name} · {folder.project.name}</div>)}
      </section>
      <section className="grid gap-3">
        <h2 className="font-semibold">{t("projects")}</h2>
        {projects.length === 0 && <p className="text-neutral-500">{t("empty")}</p>}
        {projects.map((p) => <div key={p.id} className={card}>{p.name} <span className="text-neutral-500">/{p.slug}</span></div>)}
        <form action={createProject} className="flex gap-2">
          <input name="name" required maxLength={60} aria-label={t("name")} placeholder={t("name")} className="h-11 flex-1 rounded-lg border border-neutral-800 bg-black px-3" />
          <button className="h-11 rounded-lg bg-white px-4 font-semibold text-black">{t("create")}</button>
        </form>
      </section>
    </main>
  );
}
