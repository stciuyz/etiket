import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Import, Warehouse, BarChart3, Clock, PieChart, BarChart } from "lucide-react";
import { DEPOTS, CATEGORY_DATA } from "@/lib/data";
import { DepotItemSummaryChart } from "@/components/charts/depot-item-summary-chart";
import { CategoryDistributionChart } from "@/components/charts/category-distribution-chart";


export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight">Genel Bakış</h1>
        <div className="flex gap-2">
          <Button asChild>
            <Link href="/import">
              <Import className="mr-2 h-4 w-4" />
              İçe Aktar
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/depots">
              <Warehouse className="mr-2 h-4 w-4" />
              Tüm Depolar
            </Link>
          </Button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {DEPOTS.map((depot) => (
          <Card key={depot.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{depot.name}</span>
                <Warehouse className="h-5 w-5 text-muted-foreground" />
              </CardTitle>
              <CardDescription>Depo ID: {depot.id}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {depot.itemCount.toLocaleString("tr-TR")} adet ürün
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  Son Aktarım: {depot.lastImport}
                </span>
              </div>
              <Button asChild size="sm" className="mt-2">
                <Link href={`/depots/${depot.id}`}>Depoya Git</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5 text-muted-foreground" />
              Depo Doluluk Özeti
            </CardTitle>
            <CardDescription>Depolardaki toplam ürün sayısı.</CardDescription>
          </CardHeader>
          <CardContent>
            <DepotItemSummaryChart data={DEPOTS} />
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5 text-muted-foreground" />
              Kategori Dağılımı
            </CardTitle>
            <CardDescription>Envanterdeki ürünlerin kategorilere göre dağılımı.</CardDescription>
          </CardHeader>
          <CardContent>
             <CategoryDistributionChart data={CATEGORY_DATA} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
