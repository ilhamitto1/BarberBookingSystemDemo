import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "İdarə paneli",
  description: "Salon rezervlərinin idarə olunması",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
