"use client";

import { Menu } from "lucide-react";
import { IconButton } from "@/components/ui/icon-button";
import type { Permissions } from "@/features/auth/permissions";
import { NavbarActions } from "./navbar-actions";
import { NavbarSearch } from "./navbar-search";
import { type SidebarMode, SidebarModeMenu } from "./sidebar-mode-menu";

export function Navbar({
  mode,
  onModeChange,
  onOpenMobileMenu,
  permissions,
}: {
  mode: SidebarMode;
  onModeChange: (mode: SidebarMode) => void;
  onOpenMobileMenu: () => void;
  permissions: Permissions;
}) {
  return (
    <header className="sticky top-0 z-20 flex w-full items-center gap-2 border-b border-border bg-background px-3 py-2 md:gap-4 md:px-4">
      <IconButton
        variant="ghost"
        size="md"
        aria-label="Ouvrir le menu"
        className="md:hidden"
        onClick={onOpenMobileMenu}
      >
        <Menu className="!size-5" />
      </IconButton>
      <div className="hidden items-center gap-4 md:flex">
        <SidebarModeMenu mode={mode} onModeChange={onModeChange} />
        <div className="h-4 w-px shrink-0 bg-border" />
      </div>
      <div className="mx-auto flex w-full min-w-0 max-w-[1280px] items-center gap-2 md:gap-4">
        <NavbarSearch permissions={permissions} />
        <div className="flex flex-1 items-center justify-end gap-4">
          <NavbarActions />
        </div>
      </div>
    </header>
  );
}
