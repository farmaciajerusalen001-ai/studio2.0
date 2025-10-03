
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { useAppState } from "@/lib/store";
import {
  LayoutDashboard,
  Boxes,
  FileText,
  ChevronRight,
  Replace,
  Library,
  FileUp,
} from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";

export function SidebarNav() {
  const pathname = usePathname();
  const { pharmacies } = useAppState();
  const [isPharmaciesOpen, setIsPharmaciesOpen] = useState(true);

  const isActive = (path: string) => pathname === path;
  const isProductsActive = (slug: string) => pathname === `/dashboard/products/${slug}`;

  return (
    <>
      <SidebarHeader>
        {/* Can be used for a logo or title if needed */}
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/")}
              tooltip="Importar"
            >
              <Link href="/">
                <FileUp />
                <span>Importar</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/dashboard")}
              tooltip="Dashboard"
            >
              <Link href="/dashboard">
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/dashboard/consolidated")}
              tooltip="Consolidado"
            >
              <Link href="/dashboard/consolidated">
                <Library />
                <span>Consolidado</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <Collapsible open={isPharmaciesOpen} onOpenChange={setIsPharmaciesOpen}>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                 <SidebarMenuButton tooltip="Sucursales" className="justify-between">
                    <div className="flex items-center gap-2">
                        <Boxes />
                        <span>Sucursales</span>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform duration-200 ${isPharmaciesOpen ? 'rotate-90' : ''}`} />
                 </SidebarMenuButton>
              </CollapsibleTrigger>
            </SidebarMenuItem>
            <CollapsibleContent>
                 <div className="ml-7 pl-2 border-l">
                    {pharmacies.map((store) => (
                    <SidebarMenuItem key={store.id}>
                        <SidebarMenuButton
                        asChild
                        size="sm"
                        isActive={isProductsActive(store.id)}
                        className="h-8"
                        >
                        <Link href={`/dashboard/products/${store.id}`}>
                            <span>{store.name}</span>
                        </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    ))}
                </div>
            </CollapsibleContent>
          </Collapsible>


          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/dashboard/conversion")}
              tooltip="Conversión de Unidades"
            >
              <Link href="/dashboard/conversion">
                <Replace />
                <span>Conversión de Unidades</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/dashboard/reports")}
              tooltip="Reportes"
            >
              <Link href="/dashboard/reports">
                <FileText />
                <span>Reportes</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <div className="p-2 text-center text-xs text-sidebar-foreground/60">
          PharmaCentral v1.0
        </div>
      </SidebarFooter>
    </>
  );
}
