"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SheetContent, SheetRoot, SheetTitle } from "@/components/ui/sheet";
import type { Permissions } from "@/features/auth/permissions";
import { Sidebar } from "./sidebar";
import type { SidebarFooterProps } from "./sidebar/sidebar-footer";

export function MobileSidebar({
  open,
  onOpenChange,
  user,
  permissions,
  incidentsP1Count,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: SidebarFooterProps;
  permissions: Permissions;
  incidentsP1Count?: number;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) onOpenChange(false);
  }, [pathname, onOpenChange]);

  return (
    <SheetRoot open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="w-[280px] max-w-[85vw] md:hidden"
        aria-describedby={undefined}
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Sidebar user={user} permissions={permissions} incidentsP1Count={incidentsP1Count} />
      </SheetContent>
    </SheetRoot>
  );
}
