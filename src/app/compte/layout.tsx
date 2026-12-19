import type { ReactNode } from "react";
import { requireRole } from "@/lib/auth";

export default async function ParentAreaLayout({ children }: { children: ReactNode }) {
  await requireRole("PARENT");
  return children;
}
