import type { BuildingContext } from "@/lib/types";

type AppHeaderProps = {
  context: BuildingContext | null;
};

export function AppHeader({ context }: AppHeaderProps) {
  return (
    <header className="border-b border-[#c9c1b6] px-6 pb-4 pt-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7f523a] text-lg font-bold text-white">
            F
          </div>
          <div className="min-w-0">
            <p className="truncate text-lg font-bold">FindMyRoom</p>
            <p className="truncate text-xs font-medium text-[#70675e]">
              {context?.startPointName ?? "Scan an entrance QR code"}
            </p>
          </div>
        </div>
        <div className="h-10 w-10 shrink-0 rounded-sm bg-[#e2ded7]" />
      </div>
    </header>
  );
}
