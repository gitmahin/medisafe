import { MedicineDetailPage } from "@/src/views/MedicineDetailPage";

export default async function MedicineDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <MedicineDetailPage medicineId={id} />;
}
