import { getTranslations } from "next-intl/server";
import { requireUser } from "@/lib/auth";

export default async function Billing() {
  await requireUser();
  const t = await getTranslations("app");
  return (
    <main className="mx-auto max-w-2xl p-8">
      <p role="status" className="rounded-xl border border-blue-500 bg-blue-500/10 p-4">{t("billingSoon")}</p>
    </main>
  );
}
