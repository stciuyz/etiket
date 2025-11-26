import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Warehouse, BarChart3, Clock, ArrowRight } from "lucide-react";
import { DEPOTS } from "@/lib/data";

export default function DepotsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Depolar</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {DEPOTS.map((depot) => (
          <Card key={depot.id} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{depot.name}</span>
                <Warehouse className="h-5 w-5 text-muted-foreground" />
              </CardTitle>
              <CardDescription>Depo ID: {depot.id}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between gap-4">
               <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BarChart3 className="h-4 w-4" />
                  <span>
                    {depot.itemCount.toLocaleString("tr-TR")} adet ürün
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>
                    Son Aktarım: {depot.lastImport}
                  </span>
                </div>
              </div>
              <Button asChild className="mt-4 w-full">
                <Link href={`/depots/${depot.id}`}>
                  Envanteri Görüntüle <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
