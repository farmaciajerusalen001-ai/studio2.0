"use client";

import { useState, useMemo } from "react";
import { useAppState } from "@/lib/store";
import { ALL_UNITS, Product, unitGroups } from "@/lib/types";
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
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export function ConversionTool() {
  const { products } = useAppState();
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [targetUnit, setTargetUnit] = useState<string>("");
  const [equivalence, setEquivalence] = useState<number>(1);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId),
    [products, selectedProductId]
  );

  const getUnitGroup = (unit: string) => {
    for (const groupName in unitGroups) {
      const key = groupName as keyof typeof unitGroups;
      if (unitGroups[key].includes(unit as any)) {
        return unitGroups[key];
      }
    }
    return ALL_UNITS;
  };

  const coherentUnits = useMemo(() => {
    if (!selectedProduct) return [];
    return getUnitGroup(selectedProduct.unit);
  }, [selectedProduct]);

  const convertedQuantity = useMemo(() => {
    if (!selectedProduct || !targetUnit || !equivalence) return 0;
    
    // This is a simplified logic. A real scenario might need to know conversion direction.
    // Example: 1 Caja = 12 Tabletas.
    // If current is Caja and target is Tableta, we multiply.
    // If current is Tableta and target is Caja, we divide.
    // For now, we assume a simple multiplication for demonstration.
    return selectedProduct.quantity * equivalence;
  }, [selectedProduct, targetUnit, equivalence]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="product-select">Product</Label>
        <Select
          onValueChange={(value) => {
            setSelectedProductId(value);
            setTargetUnit("");
          }}
        >
          <SelectTrigger id="product-select">
            <SelectValue placeholder="Select a product..." />
          </SelectTrigger>
          <SelectContent>
            {products.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedProduct && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-4">
            <div className="space-y-2">
              <Label>From</Label>
              <Input
                value={`${selectedProduct.quantity} ${selectedProduct.unit}`}
                disabled
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="target-unit">To</Label>
              <Select value={targetUnit} onValueChange={setTargetUnit}>
                <SelectTrigger id="target-unit">
                  <SelectValue placeholder="Target Unit..." />
                </SelectTrigger>
                <SelectContent>
                  {coherentUnits.map((unit) => (
                    <SelectItem key={unit} value={unit} disabled={unit === selectedProduct.unit}>
                      {unit}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="equivalence">Equivalence</Label>
              <Input
                id="equivalence"
                type="number"
                placeholder={`e.g., 1 ${selectedProduct.unit} = X ${targetUnit}`}
                value={equivalence}
                onChange={(e) => setEquivalence(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="flex items-center justify-center">
            <Button>
              Calculate Conversion
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          
          <Card className="text-center bg-secondary">
            <CardContent className="p-6">
                <Label className="text-muted-foreground">Result</Label>
                <p className="text-3xl font-bold font-headline tracking-tight">
                    {convertedQuantity.toLocaleString()} {targetUnit}
                </p>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
