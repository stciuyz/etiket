import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertTriangle, XCircle, RefreshCw } from "lucide-react";
import { HEALTH_STATUSES } from "@/lib/data";
import type { HealthStatus } from "@/lib/types";

const statusIcons: Record<HealthStatus['status'], React.ReactNode> = {
  OK: <CheckCircle2 className="text-green-500" />,
  Warning: <AlertTriangle className="text-yellow-500" />,
  Error: <XCircle className="text-red-500" />,
};

const statusVariants: Record<HealthStatus['status'], "default" | "secondary" | "destructive"> = {
    OK: 'secondary',
    Warning: 'default',
    Error: 'destructive'
}

export default function HealthPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight">Sistem Sağlığı</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {HEALTH_STATUSES.map((item) => (
          <Card key={item.component}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-medium">
                {item.component}
              </CardTitle>
              {statusIcons[item.status]}
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <Badge variant={statusVariants[item.status]}>{item.status}</Badge>
                <span className="text-xs text-muted-foreground">
                  Son kontrol: {item.lastChecked}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{item.details}</p>
              <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                <RefreshCw className="h-4 w-4" />
                Tekrar Dene
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
