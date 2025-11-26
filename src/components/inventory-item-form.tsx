"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { InventoryItem } from "@/lib/types";

const formSchema = z.object({
  id: z.string(),
  depotId: z.string(),
  depotName: z.string(),
  A: z.string().min(1, "Taşınır listesi gereklidir."),
  B: z.string().min(1, "Taşınır tanımı gereklidir."),
  C: z.string().min(1, "Marka gereklidir."),
  D: z.string().min(1, "Model gereklidir."),
  E: z.string().min(1, "Seri No gereklidir."),
  F: z.string(),
  G: z.string(),
  H: z.string().min(1, "Künye No gereklidir."),
  I: z.coerce.number().min(0, "Fiyat negatif olamaz."),
  J: z.string().min(1, "Zimmet sahibi gereklidir."),
});

type InventoryItemFormProps = {
  item: InventoryItem | null;
  onSubmit: (data: InventoryItem) => void;
  onCancel: () => void;
};

export function InventoryItemForm({ item, onSubmit, onCancel }: InventoryItemFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: item || {
      id: `item-${Date.now()}`,
      depotId: 'depot-1', // Default or should be passed in
      depotName: 'Ankara Merkez Depo', // Default or should be passed in
      A: "",
      B: "",
      C: "",
      D: "",
      E: "",
      F: "Sermaye Gideri",
      G: "",
      H: "",
      I: 0,
      J: "",
    },
  });

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values as InventoryItem);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="B"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Taşınır Tanımı</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: Dizüstü Bilgisayar" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="C"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Marka</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: Dell" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="D"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Model</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: Latitude 7420" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="E"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Seri Numarası</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: SN123456" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="H"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Künye Numarası</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: KNY98765" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="I"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fiyat (₺)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="J"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Zimmet Sahibi</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: Ali Yılmaz" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="A"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Taşınır Listesi (Kategori)</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: Elektronik" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="G"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sicil Numarası</FormLabel>
                <FormControl>
                  <Input placeholder="Opsiyonel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="F"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bütçe Türü</FormLabel>
                <FormControl>
                  <Input placeholder="Örn: Sermaye Gideri" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            İptal
          </Button>
          <Button type="submit">{item ? 'Değişiklikleri Kaydet' : 'Demirbaş Ekle'}</Button>
        </div>
      </form>
    </Form>
  );
}
