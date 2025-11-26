"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEPOTS } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();
  const [depotNameToDelete, setDepotNameToDelete] = useState("");
  const [confirmationInput, setConfirmationInput] = useState("");

  const selectedDepot = DEPOTS.find(d => d.id === depotNameToDelete);

  const handlePurge = () => {
    if (selectedDepot && confirmationInput === selectedDepot.name) {
      toast({
        title: "İşlem Başarılı",
        description: `"${selectedDepot.name}" deposundaki tüm veriler kalıcı olarak silindi.`,
      });
      setConfirmationInput("");
      setDepotNameToDelete("");
    } else {
      toast({
        variant: "destructive",
        title: "Hata",
        description: "Depo adı eşleşmiyor. Lütfen doğru adı girin.",
      });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight">Ayarlar</h1>
      <Tabs defaultValue="depots">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="depots">Depo Ayarları</TabsTrigger>
          <TabsTrigger value="printing">Yazdırma Şablonları</TabsTrigger>
          <TabsTrigger value="purge">Kalıcı Silme</TabsTrigger>
        </TabsList>
        <TabsContent value="depots">
          <Card>
            <CardHeader>
              <CardTitle>Depo Görünen Adları</CardTitle>
              <CardDescription>
                Depoların arayüzde görünecek isimlerini düzenleyin.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {DEPOTS.map((depot) => (
                <div key={depot.id} className="flex items-center gap-4">
                  <Label htmlFor={depot.id} className="min-w-[100px] text-right">
                    {depot.id}
                  </Label>
                  <Input id={depot.id} defaultValue={depot.name} />
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button>Değişiklikleri Kaydet</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="printing">
          <Card>
            <CardHeader>
              <CardTitle>Yazdırma Şablonu Eşleştirmeleri</CardTitle>
              <CardDescription>
                Şablon alanlarını veri sütunlarıyla eşleştirin. (UI Mockup)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-center p-8">
                Yazdırma şablonu ayarları burada yer alacak.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="purge">
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">
                Kalıcı Veri Silme
              </CardTitle>
              <CardDescription>
                Bu işlem geri alınamaz. Bir depodaki tüm envanter verilerini
                kalıcı olarak silmek için kullanılır.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="depot-select">Silinecek Depoyu Seçin</Label>
                <Select onValueChange={setDepotNameToDelete} value={depotNameToDelete}>
                  <SelectTrigger id="depot-select">
                    <SelectValue placeholder="Bir depo seçin..." />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPOTS.map((depot) => (
                      <SelectItem key={depot.id} value={depot.id}>
                        {depot.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" disabled={!depotNameToDelete}>
                    Verileri Kalıcı Olarak Sil
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Emin misiniz?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Bu işlem geri alınamaz. "{selectedDepot?.name}"
                      deposundaki tüm veriler kalıcı olarak silinecektir.
                      Devam etmek için lütfen aşağıdaki alana depo adını
                      eksiksiz yazın: <br />
                      <strong className="font-mono mt-2 block">{selectedDepot?.name}</strong>
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <Input
                    value={confirmationInput}
                    onChange={(e) => setConfirmationInput(e.target.value)}
                    placeholder="Onaylamak için depo adını yazın"
                  />
                  <AlertDialogFooter>
                    <AlertDialogCancel>İptal</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handlePurge}
                      disabled={confirmationInput !== selectedDepot?.name}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Onaylıyorum ve Sil
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
