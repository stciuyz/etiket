"use client";

import * as React from "react";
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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ListFilter,
  Printer,
  FileDown,
} from "lucide-react";
import type { InventoryItem } from "@/lib/types";
import { normalizeTurkish } from "@/lib/utils";

type DepotInventoryTableProps = {
  data: InventoryItem[];
};

const ALL_COLUMNS = {
  A: { label: "Taşınır Listesi", visible: true },
  B: { label: "Taşınır Tanımı", visible: true },
  C: { label: "Marka", visible: true },
  D: { label: "Model", visible: true },
  E: { label: "Seri No", visible: true },
  F: { label: "Bütçe Türü", visible: false },
  G: { label: "Sicil No", visible: false },
  H: { label: "Künye No", visible: true },
  I: { label: "Fiyat", visible: true },
  J: { label: "Zimmet Sahibi", visible: true },
};

export function DepotInventoryTable({ data }: DepotInventoryTableProps) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [columnVisibility, setColumnVisibility] = React.useState<Record<string, boolean>>(
    Object.fromEntries(Object.entries(ALL_COLUMNS).map(([key, value]) => [key, value.visible]))
  );
  const [rowSelection, setRowSelection] = React.useState<Record<string, boolean>>({});

  const [page, setPage] = React.useState(1);
  const rowsPerPage = 10;

  const filteredData = React.useMemo(() => {
    const normalizedSearch = normalizeTurkish(searchTerm);
    if (!normalizedSearch) return data;

    return data.filter((item) => {
      return Object.values(item).some((value) =>
        normalizeTurkish(String(value)).includes(normalizedSearch)
      );
    });
  }, [data, searchTerm]);
  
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

  const visibleColumns = React.useMemo(() => 
    Object.keys(columnVisibility).filter(key => columnVisibility[key]),
    [columnVisibility]
  );
  
  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <Input
          placeholder="Tüm sütunlarda ara (Türkçe karakter duyarsız)..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1); // Reset to first page on search
          }}
          className="max-w-sm"
        />
        <div className="flex gap-2">
           {selectedRowCount > 0 && (
             <>
              <Button variant="outline">
                <Printer className="mr-2 h-4 w-4" />
                Yazdır ({selectedRowCount})
              </Button>
              <Button variant="outline">
                <FileDown className="mr-2 h-4 w-4" />
                Dışa Aktar ({selectedRowCount})
              </Button>
             </>
           )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ListFilter className="mr-2 h-4 w-4" /> Sütunlar
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Sütunları Göster/Gizle</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {Object.entries(ALL_COLUMNS).map(([key, { label }]) => (
                <DropdownMenuCheckboxItem
                  key={key}
                  checked={columnVisibility[key]}
                  onCheckedChange={(value) =>
                    setColumnVisibility((prev) => ({ ...prev, [key]: !!value }))
                  }
                >
                  {label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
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
                  {visibleColumns.map(key => (
                     <TableCell key={key}>{item[key]}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={visibleColumns.length + 1} className="h-24 text-center">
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
          <div className="flex items-center space-x-2">
            <p className="text-sm font-medium">Sayfa</p>
            <p className="text-sm font-medium">
              {page} / {totalPages}
            </p>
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
              disabled={page === totalPages}
            >
              <span className="sr-only">Sonraki sayfa</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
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
