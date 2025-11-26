"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertTriangle, XCircle, RefreshCw, Loader } from "lucide-react";
import { HEALTH_STATUSES } from "@/lib/data";
import type { HealthStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusConfig: Record<HealthStatus['status'], { icon: React.ReactNode; variant: "success" | "warning" | "destructive", color: string }> = {
  OK: { icon: <CheckCircle2 className="text-green-500" />, variant: "success", color: 'text-green-500' },
  Warning: { icon: <AlertTriangle className="text-yellow-500" />, variant: "warning", color: 'text-yellow-500' },
  Error: { icon: <XCircle className="text-red-500" />, variant: "destructive", color: 'text-red-500' },
};

type StatusKey = keyof typeof statusConfig;


export default function HealthPage() {
  const [statuses, setStatuses] = useState<HealthStatus[]>(HEALTH_STATUSES);
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const handleRerunCheck = (component: string) => {
    setLoading(prev => ({ ...prev, [component]: true }));

    // Simulate a network request
    setTimeout(() => {
      setStatuses(prevStatuses =>
        prevStatuses.map(s => {
          if (s.component === component) {
            const possibleStatuses: StatusKey[] = ["OK", "Warning", "Error"];
            const newStatus = possibleStatuses[Math.floor(Math.random() * possibleStatuses.length)];
            let newDetails = "";
            switch(newStatus) {
                case "OK": newDetails = s.details.replace(/[^.]*\./, "İşlem başarılı."); break;
                case "Warning": newDetails = s.details.replace(/[^.]*\./, "Servis yavaş yanıt veriyor."); break;
                case "Error": newDetails = s.details.replace(/[^.]*\./, "Bağlantı kurulamadı."); break;
            }

            return {
              ...s,
              status: newStatus,
              details: newDetails,
              lastChecked: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            };
          }
          return s;
        })
      );
      setLoading(prev => ({ ...prev, [component]: false }));
    }, 1000 + Math.random() * 1000); // Random delay
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight">Sistem Sağlığı</h1>
        <Button onClick={() => Object.keys(loading).length === 0 && statuses.forEach(s => handleRerunCheck(s.component))} disabled={Object.values(loading).some(Boolean)}>
           <RefreshCw className={cn("mr-2 h-4 w-4", Object.values(loading).some(Boolean) && "animate-spin")} />
            Tümünü Yeniden Kontrol Et
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {statuses.map((item) => {
          const config = statusConfig[item.status];
          const isLoading = loading[item.component];
          return (
            <Card key={item.component}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base font-medium">
                  {item.component}
                </CardTitle>
                <div className={cn(config.color, "transition-transform duration-300", isLoading && "animate-pulse")}>
                    {React.cloneElement(config.icon as React.ReactElement, { className: "h-5 w-5"})}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant={config.variant}>{item.status}</Badge>
                  <span className="text-xs text-muted-foreground">
                    Son kontrol: {item.lastChecked}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4 min-h-[40px]">{item.details}</p>
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2" onClick={() => handleRerunCheck(item.component)} disabled={isLoading}>
                  {isLoading ? <Loader className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                  {isLoading ? 'Kontrol ediliyor...' : 'Tekrar Kontrol Et'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
