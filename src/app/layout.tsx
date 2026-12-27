import "./globals.css";

export const metadata = { title: "Kubo", icons: { icon: "/img/kubo-white.png" } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
