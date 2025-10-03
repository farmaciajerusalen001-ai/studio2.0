import { ConversionTool } from "@/components/conversion-tool";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ConversionPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Unit Conversion Tool
        </h1>
        <p className="text-muted-foreground">
          Intelligently convert product units with automatic calculations.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Convert Units</CardTitle>
          <CardDescription>
            Select a product, choose the target unit, and define the
            equivalence to see the result.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ConversionTool />
        </CardContent>
      </Card>
    </div>
  );
}
