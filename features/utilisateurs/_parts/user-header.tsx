import { InitialsAvatar } from "@/components/ui/initials-avatar";
import type { UserDetail } from "../schemas";

function formatDateLong(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function UserHeader({ user }: { user: UserDetail }) {
  return (
    <div className="flex items-center gap-4 pt-4 md:gap-8">
      <InitialsAvatar
        name={user.nom}
        logoUrl={user.logoUrl}
        className="size-20 shrink-0 rounded-[14px] text-[24px] md:size-48 md:text-[36px]"
      />
      <div className="flex min-w-0 flex-col gap-1 md:gap-3">
        <h1 className="truncate text-[24px] font-semibold leading-8 text-foreground md:text-[30px] md:leading-9">
          {user.nom}
        </h1>
        <p className="text-[14px] font-normal leading-5 text-muted-foreground">
          Créé le {formatDateLong(user.created_at)}
        </p>
      </div>
    </div>
  );
}
