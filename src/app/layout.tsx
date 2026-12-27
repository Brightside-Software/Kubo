import "./globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { cookies } from "next/headers";

export const metadata = { title: "Kubo" };

async function setLocale(data: FormData) {
  "use server";
  (await cookies()).set("locale", data.get("locale") === "fr" ? "fr" : "en", { maxAge: 31536000 });
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={await getLocale()}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <form action={setLocale} className="fixed bottom-3 right-3 flex gap-1 text-xs">
          {["en", "fr"].map((l) => (
            <button key={l} name="locale" value={l} className="rounded border border-neutral-800 px-3 py-2 uppercase">{l}</button>
          ))}
        </form>
      </body>
    </html>
  );
}
