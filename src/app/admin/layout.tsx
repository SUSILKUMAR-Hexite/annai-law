import type { Metadata } from "next";
import AdminGate from "@/components/blog/admin/AdminGate";

export const metadata: Metadata = {
  title: "Blog admin | Annai College of Law",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminGate>{children}</AdminGate>;
}
