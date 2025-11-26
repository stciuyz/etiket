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
import { Progress } from "@/components/ui/progress";
import { UploadCloud, File, List, CheckCircle, AlertCircle, XCircle, Warehouse } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEPOTS } from "@/lib/data";
import { Label } from "@/components/ui/label";


const steps = ["Yapılandırma", "Sütun Eşleştir", "Önizleme ve Onay", "İçe Aktar"];

export default function ImportPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [selectedDepot, setSelectedDepot] = useState("");
  const [progress, setProgress] = useState(0);
  const [isImporting, setIsImporting] = useState(false);
  const [importResult, setImportResult] = useState<any>(null);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };
  
  const handleImport = () => {
    setIsImporting(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsImporting(false);
          setImportResult({
            added: 1502,
            updated: 301,
            skipped: 55,
            errors: 12,
            duration: "45.7s",
          });
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };
  
  const resetWizard = () => {
    setCurrentStep(0);
    setFile(null);
    setSelectedDepot("");
    setProgress(0);
    setImportResult(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight">Veri İçe Aktarma Sihirbazı</h1>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
             <CardTitle>Adım {currentStep + 1}: {steps[currentStep]}</CardTitle>
             <div className="text-sm text-muted-foreground">{currentStep + 1} / {steps.length}</div>
          </div>
          <Progress value={(currentStep + 1) * 25} className="mt-2" />
        </CardHeader>
        <CardContent className="min-h-[350px] flex items-center justify-center">
          {currentStep === 0 && (
            <div className="flex flex-col items-center gap-6 text-center w-full max-w-lg">
              <div className="w-full grid gap-4">
                 <div className="space-y-2 text-left">
                    <Label>1. Hedef Depoyu Seçin</Label>
                    <Select value={selectedDepot} onValueChange={setSelectedDepot}>
                        <SelectTrigger className="w-full">
                        <SelectValue placeholder="İçe aktarma yapılacak depoyu seçin..." />
                        </SelectTrigger>
                        <SelectContent>
                        {DEPOTS.map((depot) => (
                            <SelectItem key={depot.id} value={depot.id}>
                                <div className="flex items-center gap-2">
                                    <Warehouse className="h-4 w-4 text-muted-foreground" />
                                    <span>{depot.name}</span>
                                </div>
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2 text-left">
                    <Label>2. Veri Dosyasını Yükleyin</Label>
                    <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="w-10 h-10 mb-4 text-muted-foreground" />
                            <p className="mb-2 text-sm text-muted-foreground">
                                <span className="font-semibold">Yüklemek için tıklayın</span> veya dosyayı sürükleyip bırakın
                            </p>
                            <p className="text-xs text-muted-foreground">XLSX, XLS, veya CSV</p>
                        </div>
                        <Input id="file-upload" type="file" className="hidden" onChange={handleFileChange} accept=".xlsx,.xls,.csv"/>
                    </label>
                 </div>
              </div>
              {file && (
                <div className="flex items-center gap-2 text-sm font-semibold p-3 bg-muted rounded-md">
                  <File className="w-4 h-4 text-primary" />
                  {file.name}
                </div>
              )}
            </div>
          )}
          {currentStep === 1 && (
             <div className="text-center">
               <List className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold">Sütun Eşleştirme</h3>
              <p className="text-muted-foreground">Bu ekranda dosya sütunları ile sistem alanları eşleştirilecektir. (UI Mockup)</p>
             </div>
          )}
          {currentStep === 2 && (
             <div className="text-center">
               <CheckCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold">Önizleme ve Onay</h3>
              <p className="text-muted-foreground">İçe aktarma işlemi öncesi son kontrol. (UI Mockup)</p>
             </div>
          )}
          {currentStep === 3 && (
            <div className="w-full max-w-md text-center">
              {isImporting ? (
                 <>
                   <h3 className="text-lg font-semibold">İçe Aktarılıyor...</h3>
                   <p className="text-muted-foreground mb-4">Lütfen bekleyin, bu işlem biraz sürebilir.</p>
                   <Progress value={progress} className="w-full" />
                 </>
              ) : importResult ? (
                 <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-primary flex items-center justify-center gap-2"><CheckCircle/>İçe Aktarma Tamamlandı!</h3>
                    <div className="grid grid-cols-2 gap-4 text-left p-4 rounded-lg border">
                      <div className="font-semibold flex items-center gap-2"><CheckCircle className="text-green-500" />Eklendi:</div> <div>{importResult.added}</div>
                      <div className="font-semibold flex items-center gap-2"><CheckCircle className="text-blue-500" />Güncellendi:</div> <div>{importResult.updated}</div>
                      <div className="font-semibold flex items-center gap-2"><AlertCircle className="text-yellow-500" />Atlandı:</div> <div>{importResult.skipped}</div>
                      <div className="font-semibold flex items-center gap-2"><XCircle className="text-red-500" />Hatalı:</div> <div>{importResult.errors}</div>
                      <div className="font-semibold">Süre:</div> <div>{importResult.duration}</div>
                    </div>
                    <Button onClick={resetWizard}>Yeni Bir İçe Aktarma Başlat</Button>
                 </div>
              ) : (
                <div>
                  <h3 className="text-lg font-semibold">İçe Aktarmayı Başlat</h3>
                  <p className="text-muted-foreground mb-4">Hazır olduğunuzda, aşağıdaki butona tıklayarak içe aktarma işlemini başlatın.</p>
                  <Button onClick={handleImport}>İçe Aktarmayı Başlat</Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handleBack} disabled={currentStep === 0 || isImporting || !!importResult}>
            Geri
          </Button>
          {currentStep < 2 ? (
            <Button onClick={handleNext} disabled={!file || !selectedDepot}>
              İleri
            </Button>
          ) : currentStep === 2 && (
             <Button onClick={handleNext}>
              Onayla ve Devam Et
            </Button>
          )
          }
        </CardFooter>
      </Card>
    </div>
  );
}
