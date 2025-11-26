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
import { DatePicker } from "@/components/ui/date-picker";
import { useAuth } from "@/context/auth-context";

export default function SettingsPage() {
  const { toast } = useToast();
  const { user } = useAuth();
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
  
  const handleAddUser = () => {
      toast({
        title: "Kullanıcı Eklendi",
        description: "Yeni kullanıcı başarıyla sisteme eklendi.",
      });
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight">Ayarlar</h1>
      <Tabs defaultValue="depots">
        <TabsList className={`grid w-full ${user?.role === 'admin' ? 'grid-cols-4' : 'grid-cols-1'}`}>
          <TabsTrigger value="depots">Depo Ayarları</TabsTrigger>
          {user?.role === 'admin' && (
            <>
              <TabsTrigger value="users">Kullanıcılar</TabsTrigger>
              <TabsTrigger value="printing">Yazdırma Şablonları</TabsTrigger>
              <TabsTrigger value="purge">Kalıcı Silme</TabsTrigger>
            </>
          )}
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
        {user?.role === 'admin' && (
        <>
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Yeni Kullanıcı Ekle</CardTitle>
                <CardDescription>
                  Sisteme yeni bir kullanıcı ekleyin ve rolünü belirleyin.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-posta Adresi</Label>
                  <Input id="email" type="email" placeholder="kullanici@example.com" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="password">Geçici Parola</Label>
                  <Input id="password" type="password" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="role-select">Kullanıcı Rolü</Label>
                    <Select defaultValue="user">
                        <SelectTrigger id="role-select">
                        <SelectValue placeholder="Bir rol seçin..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="user">User</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Oturum Başlangıç Tarihi</Label>
                    <DatePicker />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-date">Oturum Bitiş Tarihi</Label>
                    <DatePicker />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleAddUser}>Kullanıcı Ekle</Button>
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
        </>
        )}
      </Tabs>
    </div>
  );
}
