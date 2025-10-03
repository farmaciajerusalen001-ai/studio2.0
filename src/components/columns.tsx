
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const formatNumber = (value: unknown) => {
  if (value === undefined || value === null || value === "")
    return <div className="text-right font-medium">-</div>;

  const amount = parseFloat(String(value));
  if (isNaN(amount))
    return <div className="text-right font-medium">{String(value)}</div>;

  return (
    <div className="text-right font-medium">{amount.toLocaleString()}</div>
  );
};

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "CODIGO",
    header: "Código",
  },
  {
    accessorKey: "DESCRIPCION",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Descripción
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("DESCRIPCION")}</div>
    ),
  },
  {
    accessorKey: "FAMILIA",
    header: "Laboratorio",
    cell: ({ row }) => (
      <Badge variant="secondary">{row.getValue("FAMILIA")}</Badge>
    ),
  },
  {
    accessorKey: "EXISTENCIA",
    id: "EXISTENCIA",
    header: () => <div className="text-right">Existencia</div>,
    cell: ({ row }) => formatNumber(row.getValue("EXISTENCIA")),
  },
  {
    accessorKey: "VTA_PROMMENSUAL",
    id: "VTA_PROMMENSUAL",
    header: () => <div className="text-right">Vta.Prom.Mensual</div>,
    cell: ({ row }) => formatNumber(row.getValue("VTA_PROMMENSUAL")),
  },
  {
    accessorKey: "A_PEDIR",
    id: "A_PEDIR",
    header: () => <div className="text-right">A Pedir</div>,
    cell: ({ row }) => formatNumber(row.getValue("A_PEDIR")),
  },
  {
    accessorKey: "VALOR_UNIT",
    id: "VALOR_UNIT",
    header: () => <div className="text-right">Valor Unit.</div>,
    cell: ({ row }) => formatNumber(row.getValue("VALOR_UNIT")),
  },
  {
    accessorKey: "UNI_MED",
    header: "Uni.Med",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const product = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(product.CODIGO)}
            >
              Copiar Código
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Ver detalles</DropdownMenuItem>
            <DropdownMenuItem>Editar producto</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
