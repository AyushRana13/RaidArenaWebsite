import "../globals.css";

export const metadata = {
  title: "Sanity Studio | Raid Arena",
  description: "Manage your gladiators and scrolls",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
