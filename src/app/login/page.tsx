import { getTranslations } from "next-intl/server";
import { LoginButtons } from "@/components/login-buttons";

export default async function LoginPage() {
  const t = await getTranslations("public");
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      <section className="grid place-items-center border-r border-neutral-900 p-10 text-center text-3xl font-semibold">{t("welcome")}</section>
      <section className="flex flex-col items-center justify-center gap-6 p-10">
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
        <LoginButtons google={t("google")} discord={t("discord")} />
      </section>
    </main>
  );
}
