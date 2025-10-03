
"use client";

import { useAppState } from "@/lib/store";
import { ProductDataTable } from "@/components/product-data-table";
import { columns } from "@/components/columns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export default function ConsolidatedPage() {
  const { products, pharmacies } = useAppState();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const handleGenerateConsolidated = () => {
    // TODO: Implement AI consolidation logic
    alert("Próximamente: ¡Esta función usará IA para procesar y consolidar los datos importados!");
  };

  if (!isClient) {
    // Render a placeholder or null on the server to avoid hydration mismatch
    return null;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Consolidado de Productos
          </h1>
          <p className="text-muted-foreground">
            Un resumen de todos los productos importados, agrupados por sucursal.
          </p>
        </div>
        <Button onClick={handleGenerateConsolidated} disabled={products.length === 0}>
            <Sparkles className="mr-2 h-4 w-4" />
            Generar Consolidado con IA
        </Button>
      </div>
      
      {pharmacies.length === 0 && products.length > 0 && (
         <Card>
            <CardHeader>
                <CardTitle>Todos los Productos Importados</CardTitle>
            </CardHeader>
            <CardContent>
                <ProductDataTable columns={columns} data={products} />
            </CardContent>
         </Card>
      )}

      {pharmacies.map((pharmacy) => {
        const pharmacyProducts = products.filter(
          (p) => p.pharmacy === pharmacy.id
        );
        if (pharmacyProducts.length === 0) return null;
        return (
          <Card key={pharmacy.id}>
            <CardHeader>
              <CardTitle>{pharmacy.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ProductDataTable columns={columns} data={pharmacyProducts} />
            </CardContent>
          </Card>
        );
      })}

      {products.length === 0 && (
        <div className="text-center text-muted-foreground py-12">
            No hay productos importados para mostrar.
        </div>
      )}
    </div>
  );
}
