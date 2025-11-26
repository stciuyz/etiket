"use client";

import * as React from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ListFilter,
  Printer,
  FileDown,
  MoreHorizontal,
  PlusCircle,
  Pencil,
  Trash2,
  Filter,
  X,
} from "lucide-react";
import type { InventoryItem } from "@/lib/types";
import { normalizeTurkish } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { InventoryItemForm } from "@/components/inventory-item-form";
import { Badge } from "@/components/ui/badge";

type DepotInventoryTableProps = {
  data: InventoryItem[];
  isGlobal?: boolean;
};

const ALL_COLUMNS = {
    depotName: { label: "Depo", visible: true, filterable: true },
    A: { label: "Taşınır Listesi", visible: true, filterable: true },
    B: { label: "Taşınır Tanımı", visible: true, filterable: true },
    C: { label: "Marka", visible: true, filterable: true },
    D: { label: "Model", visible: true, filterable: true },
    E: { label: "Seri No", visible: true, filterable: true },
    F: { label: "Bütçe Türü", visible: false, filterable: true },
    G: { label: "Sicil No", visible: false, filterable: true },
    H: { label: "Künye No", visible: true, filterable: true },
    I: { label: "Fiyat", visible: true, filterable: false }, // Fiyat için metin araması mantıksız
    J: { label: "Zimmet Sahibi", visible: true, filterable: true },
};

const FILTERABLE_COLUMNS = Object.entries(ALL_COLUMNS)
    .filter(([, val]) => val.filterable)
    .map(([key]) => key);


export function DepotInventoryTable({ data: initialData, isGlobal = false }: DepotInventoryTableProps) {
  const { toast } = useToast();
  const [inventory, setInventory] = React.useState(initialData);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [filters, setFilters] = React.useState<Record<string, string>>({});
  
  const initialVisibility = React.useMemo(() => Object.fromEntries(
      Object.entries(ALL_COLUMNS).map(([key, value]) => [
          key,
          key === 'depotName' ? isGlobal : value.visible
      ])
  ), [isGlobal]);
  
  const [columnVisibility, setColumnVisibility] = React.useState<Record<string, boolean>>(initialVisibility);
  const [rowSelection, setRowSelection] = React.useState<Record<string, boolean>>({});
  const [page, setPage] = React.useState(1);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState<InventoryItem | null>(null);
  const [itemToDelete, setItemToDelete] = React.useState<string | null>(null);
  const [isBulkDeleteAlertOpen, setIsBulkDeleteAlertOpen] = React.useState(false);

  const visibleColumns = React.useMemo(() => 
    Object.keys(columnVisibility).filter(key => columnVisibility[key]),
    [columnVisibility]
  );

  const rowsPerPage = 10;

  const filteredData = React.useMemo(() => {
    let data = inventory;

    // Apply global search across all visible columns
    if (searchTerm.length >= 4) {
        const normalizedSearch = normalizeTurkish(searchTerm);
        data = data.filter((item) =>
            visibleColumns.some(colKey => {
                const value = item[colKey as keyof InventoryItem];
                return normalizeTurkish(String(value)).includes(normalizedSearch);
            })
        );
    }
    
    // Apply column-specific filters
    const activeFilters = Object.entries(filters).filter(([, value]) => value && value.length >= 4);
    if (activeFilters.length > 0) {
        data = data.filter(item => 
            activeFilters.every(([key, value]) => 
                normalizeTurkish(String(item[key as keyof InventoryItem])).includes(normalizeTurkish(value))
            )
        );
    }

    return data;
  }, [inventory, searchTerm, filters, visibleColumns]);
  
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = filteredData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handleSelectAll = (checked: boolean) => {
    const newSelection: Record<string, boolean> = {};
    if (checked) {
      paginatedData.forEach(item => newSelection[item.id] = true);
    }
    setRowSelection(newSelection);
  };
  
  const handleRowSelect = (id: string, checked: boolean) => {
    setRowSelection(prev => ({...prev, [id]: checked}));
  };

  const selectedRowCount = Object.values(rowSelection).filter(Boolean).length;
  const isPageAllSelected = paginatedData.length > 0 && paginatedData.every(item => rowSelection[item.id]);

  const handleDelete = (itemId: string) => {
    setInventory(prev => prev.filter(item => item.id !== itemId));
    toast({
      title: "Demirbaş Silindi",
      description: "Seçili demirbaş envanterden kaldırıldı.",
    });
    setItemToDelete(null);
  };

  const handleBulkDelete = () => {
    const selectedIds = Object.keys(rowSelection).filter(id => rowSelection[id]);
    setInventory(prev => prev.filter(item => !selectedIds.includes(item.id)));
    toast({
      title: "Toplu Silme Başarılı",
      description: `${selectedIds.length} adet demirbaş envanterden kaldırıldı.`,
    });
    setRowSelection({});
    setIsBulkDeleteAlertOpen(false);
  };

  const handleFormSubmit = (item: InventoryItem) => {
    if (editingItem) {
      // Update
      setInventory(prev => prev.map(i => i.id === item.id ? item : i));
      toast({ title: "Demirbaş Güncellendi", description: `${item.B} başarıyla güncellendi.` });
    } else {
      // Create
      setInventory(prev => [{ ...item, id: `item-${Date.now()}` }, ...prev]);
      toast({ title: "Demirbaş Eklendi", description: `${item.B} envantere eklendi.` });
    }
    setIsFormOpen(false);
    setEditingItem(null);
  };
  
  const openEditForm = (item: InventoryItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const openNewForm = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };
  
  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  }
  
  const clearFilter = (key: string) => {
    setFilters(prev => {
        const newFilters = { ...prev };
        delete newFilters[key];
        return newFilters;
    });
    setPage(1);
  }
  
  const clearAllFilters = () => {
    setFilters({});
    setSearchTerm("");
    setPage(1);
  }

  const activeFilterCount = 
    (searchTerm.length >= 4 ? 1 : 0) + 
    Object.values(filters).filter(v => v && v.length >= 4).length;

  return (
    <div className="space-y-4">
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Demirbaşı Düzenle' : 'Yeni Demirbaş Ekle'}</DialogTitle>
            <DialogDescription>
              Envanterdeki demirbaşın bilgilerini buradan güncelleyebilir veya yeni bir tane ekleyebilirsiniz.
            </DialogDescription>
          </DialogHeader>
          <InventoryItemForm
            item={editingItem}
            onSubmit={handleFormSubmit}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
      
       <AlertDialog open={isBulkDeleteAlertOpen} onOpenChange={setIsBulkDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Emin misiniz?</AlertDialogTitle>
            <AlertDialogDescription>
              Bu işlem geri alınamaz. Seçili {selectedRowCount} adet demirbaşı envanterden kalıcı olarak silecektir.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>İptal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBulkDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              Evet, Hepsini Sil
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <Input
          placeholder="Tüm sütunlarda ara (en az 4 karakter)..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1);
          }}
          className="max-w-sm"
        />
        <div className="flex flex-wrap gap-2">
           <Button onClick={openNewForm}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Yeni Ekle
           </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="relative">
                    <Filter className="mr-2 h-4 w-4" />
                    Filtrele
                    {activeFilterCount > 0 && <Badge variant="secondary" className="absolute -right-2 -top-2 rounded-full h-5 w-5 p-0 justify-center">{activeFilterCount}</Badge>}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[300px]">
                <DropdownMenuLabel>Sütunlara Göre Filtrele (en az 4 krk.)</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {FILTERABLE_COLUMNS.map(key => (
                    <DropdownMenuSub key={key}>
                        <DropdownMenuSubTrigger>{ALL_COLUMNS[key as keyof typeof ALL_COLUMNS].label}</DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                            <div className="p-2">
                               <Input 
                                 placeholder={`${ALL_COLUMNS[key as keyof typeof ALL_COLUMNS].label} için filtrele...`}
                                 value={filters[key] || ""}
                                 onChange={e => handleFilterChange(key, e.target.value)}
                               />
                            </div>
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ListFilter className="mr-2 h-4 w-4" /> Sütunlar
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Sütunları Göster/Gizle</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {Object.entries(ALL_COLUMNS).map(([key, { label }]) => {
                  if (key === 'depotName' && !isGlobal) return null;
                  return (
                    <DropdownMenuCheckboxItem
                        key={key}
                        checked={columnVisibility[key]}
                        onCheckedChange={(value) =>
                            setColumnVisibility((prev) => ({ ...prev, [key]: !!value }))
                        }
                        >
                        {label}
                    </DropdownMenuCheckboxItem>
                  )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
           {activeFilterCount > 0 && <Button variant="ghost" onClick={clearAllFilters}>Filtreleri Temizle</Button>}
        </div>
      </div>
      
      {activeFilterCount > 0 && (
         <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-medium">Aktif Filtreler:</p>
            {searchTerm.length >= 4 && (
                <Badge variant="outline" className="pr-1">
                    Genel Arama: {searchTerm}
                    <button onClick={() => setSearchTerm("")} className="ml-1 rounded-full hover:bg-muted p-0.5"><X className="h-3 w-3"/></button>
                </Badge>
            )}
            {Object.entries(filters).filter(([,value]) => value && value.length >=4).map(([key, value]) => (
                <Badge key={key} variant="outline" className="pr-1">
                    {ALL_COLUMNS[key as keyof typeof ALL_COLUMNS].label}: {value}
                    <button onClick={() => clearFilter(key)} className="ml-1 rounded-full hover:bg-muted p-0.5"><X className="h-3 w-3"/></button>
                </Badge>
            ))}
         </div>
      )}

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox
                  checked={isPageAllSelected}
                  onCheckedChange={(checked) => handleSelectAll(Boolean(checked))}
                  aria-label="Tümünü seç"
                />
              </TableHead>
              {visibleColumns.map(key => (
                 <TableHead key={key}>{ALL_COLUMNS[key as keyof typeof ALL_COLUMNS].label}</TableHead>
              ))}
              <TableHead className="w-[120px] text-right">
                <div className="flex items-center justify-end gap-2">
                  İşlemler
                  {selectedRowCount > 0 && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Printer className="mr-2 h-4 w-4" />
                          Yazdır ({selectedRowCount})
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <FileDown className="mr-2 h-4 w-4" />
                          Dışa Aktar ({selectedRowCount})
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive focus:bg-destructive/10"
                          onClick={() => setIsBulkDeleteAlertOpen(true)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Toplu Sil ({selectedRowCount})
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <TableRow key={item.id} data-state={rowSelection[item.id] && "selected"}>
                  <TableCell>
                    <Checkbox
                      checked={rowSelection[item.id] || false}
                      onCheckedChange={(checked) => handleRowSelect(item.id, Boolean(checked))}
                      aria-label="Satırı seç"
                    />
                  </TableCell>
                  {visibleColumns.map(key => {
                     const cellValue = item[key as keyof InventoryItem];
                     if (key === 'depotName') {
                         return (
                             <TableCell key={key}>
                                 <Link href={`/depots/${item.depotId}`} className="hover:underline text-primary">
                                    {cellValue}
                                 </Link>
                             </TableCell>
                         );
                     }
                     if (key === 'I' && typeof cellValue === 'number') {
                        return <TableCell key={key}>{cellValue.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}</TableCell>
                     }
                     return <TableCell key={key}>{cellValue}</TableCell>
                  })}
                  <TableCell className="text-right">
                     <AlertDialog open={itemToDelete === item.id} onOpenChange={(open) => !open && setItemToDelete(null)}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Menüyü aç</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>İşlemler</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => openEditForm(item)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Düzenle
                            </DropdownMenuItem>
                             <DropdownMenuItem onClick={() => setItemToDelete(item.id)} className="text-destructive focus:text-destructive focus:bg-destructive/10">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Sil
                              </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Emin misiniz?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Bu işlem geri alınamaz. Bu demirbaşı envanterden kalıcı olarak silecektir.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel onClick={() => setItemToDelete(null)}>İptal</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(item.id)}
                              className="bg-destructive hover:bg-destructive/90"
                            >
                              Evet, Sil
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={visibleColumns.length + 2} className="h-24 text-center">
                  Sonuç bulunamadı.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between">
         <div className="text-sm text-muted-foreground">
          {selectedRowCount} / {filteredData.length} satır seçildi.
        </div>
        <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="flex w-[100px] items-center justify-center text-sm font-medium">
            Sayfa {page} / {totalPages}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => setPage(1)}
              disabled={page === 1}
            >
              <span className="sr-only">İlk sayfa</span>
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <span className="sr-only">Önceki sayfa</span>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || totalPages === 0}
            >
              <span className="sr-only">Sonraki sayfa</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages || totalPages === 0}
            >
              <span className="sr-only">Son sayfa</span>
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
