import { notFound } from "next/navigation";
import { DEPOTS, INVENTORY_ITEMS } from "@/lib/data";
import { DepotInventoryTable } from "@/components/depot-inventory-table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function DepotDetailPage({
  params,
}: {
  params: { depotId: string };
}) {
  const depot = DEPOTS.find((d) => d.id === params.depotId);

  if (!depot) {
    notFound();
  }

  // In a real app, you would fetch items for this specific depot
  const items = INVENTORY_ITEMS;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{depot.name} Envanteri</CardTitle>
        <CardDescription>
          Bu depoda bulunan tüm demirbaşların listesi. Toplam {items.length.toLocaleString('tr-TR')} kayıt.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <DepotInventoryTable data={items} />
      </CardContent>
    </Card>
  );
}
