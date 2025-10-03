
"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppState } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";
import { FileUp, Loader2, UploadCloud, X } from "lucide-react";
import * as XLSX from "xlsx";

function normalizeKeys(row: Record<string, any>) {
  const newRow: Record<string, any> = {};
  Object.keys(row).forEach((key) => {
    const normalized = key
      .replace(/\s+/g, "_") // espacios → "_"
      .replace(/\./g, "") // quita puntos
      .toUpperCase(); // mayúsculas
    newRow[normalized] = row[key];
  });
  return newRow;
}

export function ImportForm() {
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const dispatch = useAppDispatch();
  const { pharmacies } = useAppState();
  const router = useRouter();
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
        setFile(selectedFile);
        setFileName(selectedFile.name);
    }
  };

  const handleClearFile = () => {
    setFile(null);
    setFileName("");
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleClearData = () => {
    dispatch({ type: "CLEAR_PRODUCTS" });
    handleClearFile();
    toast({
        title: "Datos Eliminados",
        description: "Todos los productos importados han sido eliminados.",
    });
  }

  const handleImport = async () => {
    if (!file) {
      toast({
        variant: "destructive",
        title: "No se seleccionó ningún archivo",
        description: "Por favor, selecciona un archivo de Excel para importar.",
      });
      return;
    }

    setIsLoading(true);

    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const allProducts: Product[] = [];

          for (const sheetName of workbook.SheetNames) {
            const worksheet = workbook.Sheets[sheetName];
            const jsonRows: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 'A' });
            
            if (jsonRows.length < 2) continue;

            const headerRow = jsonRows[0];
            const header = Object.values(headerRow);
            const dataRows = jsonRows.slice(1);
            
            const pharmacy = pharmacies.find(p => p.name.toLowerCase() === sheetName.toLowerCase());

            const productsInSheet = dataRows.map((row, index) => {
              const productData: any = {};
              const rowValues = Object.values(row);

              header.forEach((colName, i) => {
                  const key = String(colName).trim();
                  productData[key] = rowValues[i];
              });
              
              const normalizedProductData = normalizeKeys(productData);
              
              const product: Product = {
                ...normalizedProductData,
                id: `${pharmacy?.id || sheetName}-${normalizedProductData['CODIGO'] || index}`,
                pharmacy: pharmacy ? pharmacy.id : sheetName, 
              };
              return product;
            });
            
            allProducts.push(...productsInSheet);
          }

          dispatch({ type: "ADD_PRODUCTS", payload: allProducts });

          toast({
            title: "Importación Exitosa",
            description: `${allProducts.length} productos han sido importados de ${workbook.SheetNames.length} sucursales.`,
          });

          router.push("/dashboard/consolidated");

        } catch (error) {
            let message = "Ocurrió un error desconocido al procesar el archivo.";
            if (error instanceof Error) {
                message = error.message;
            }
            toast({
                variant: "destructive",
                title: "Error de importación",
                description: message,
            });
        } finally {
            setIsLoading(false);
        }
      };
      reader.onerror = () => {
        toast({
            variant: "destructive",
            title: "Error de lectura",
            description: "No se pudo leer el archivo seleccionado.",
        });
        setIsLoading(false);
      }
      reader.readAsArrayBuffer(file);

    } catch (error) {
      let message = "Ocurrió un error desconocido.";
      if (error instanceof Error) {
          message = error.message;
      }
      toast({
        variant: "destructive",
        title: "Error de importación",
        description: message,
      });
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full mt-6 bg-card/80 backdrop-blur-sm border-dashed">
      <CardHeader>
        <CardTitle>Importa tus datos</CardTitle>
        <CardDescription>
          Selecciona tu archivo de Excel. Los datos se cargarán directamente.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".xlsx, .xls, .csv"
            disabled={isLoading}
        />
        {!file ? (
             <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
                className="w-full flex flex-col items-center justify-center p-8 border-2 border-dashed border-muted-foreground/30 rounded-lg hover:bg-muted/50 transition-colors"
             >
                <UploadCloud className="h-12 w-12 text-muted-foreground/50" />
                <span className="mt-4 font-semibold text-muted-foreground">Haz clic para seleccionar un archivo</span>
                <span className="text-xs text-muted-foreground/70">XLSX, XLS, o CSV</span>
            </button>
        ) : (
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm font-medium text-muted-foreground truncate">{fileName}</span>
                <Button variant="ghost" size="icon" onClick={handleClearFile} disabled={isLoading}>
                    <X className="h-4 w-4"/>
                </Button>
            </div>
        )}
       
        <div className="flex flex-col sm:flex-row gap-2">
            <Button onClick={handleImport} disabled={isLoading || !file} className="w-full">
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <FileUp />
              )}
              <span>{isLoading ? "Procesando..." : "Importar Archivo"}</span>
            </Button>
            <Button onClick={handleClearData} variant="outline" className="w-full sm:w-auto">
                Limpiar datos
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
