import { INVENTORY_ITEMS } from "@/lib/data";
import { DepotInventoryTable } from "@/components/depot-inventory-table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function GlobalInventoryPage() {
  const items = INVENTORY_ITEMS;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Genel Envanter</CardTitle>
        <CardDescription>
          Tüm depolardaki demirbaşları arayın ve yönetin.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <DepotInventoryTable data={items} isGlobal={true} />
      </CardContent>
    </Card>
  );
}
