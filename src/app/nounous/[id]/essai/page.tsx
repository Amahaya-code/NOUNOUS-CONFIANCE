import { requireRole } from "@/lib/auth";
import { TrialRequestForm } from "@/components/trial-request-form";

export default async function TrialRequestPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("PARENT");
  const { id } = await params;
  return <TrialRequestForm nannyId={id} />;
}
