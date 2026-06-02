import type { Route } from "@/lib/types";

type ReachedDestinationScreenProps = {
  route: Route;
  onFindAnother: () => void;
};

export function ReachedDestinationScreen({
  route,
  onFindAnother,
}: ReachedDestinationScreenProps) {
  return (
    <section className="flex min-h-[calc(100dvh-85px)] flex-col px-6 pb-6 pt-12 text-center">
      <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-[#54698d]">
        <svg
          aria-hidden="true"
          className="h-24 w-24 text-white"
          fill="none"
          viewBox="0 0 96 96"
        >
          <path
            d="M22 50.5 39.5 68 74 28"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="10"
          />
        </svg>
      </div>

      <h1 className="mt-8 text-3xl font-bold text-[#7f523a]">
        You&apos;ve Arrived!
      </h1>
      <p className="mt-4 text-base leading-7 text-[#4c535d]">
        You are at {route.destination.name}. The room nameplate should be beside
        the door.
      </p>

      <div className="mt-10 rounded-md bg-white p-5 text-left shadow-sm">
        <p className="text-lg font-bold text-[#2b2622]">Route summary</p>
        <div className="mt-4 space-y-4">
          <SummaryRow label="Room" value={route.destination.name} />
          <SummaryRow label="Floor" value={route.destination.floor} />
          <SummaryRow label="Capacity" value={`${route.destination.capacity}`} />
        </div>
      </div>

      <div className="mt-auto pt-8">
        <button
          className="h-16 w-full rounded-md bg-white text-base font-bold text-[#7f523a]"
          onClick={onFindAnother}
          type="button"
        >
          Find Another Room
        </button>
      </div>
    </section>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[#c9c1b6] pb-3 last:border-0 last:pb-0">
      <span className="font-semibold text-[#70675e]">{label}</span>
      <span className="font-bold text-[#2b2622]">{value}</span>
    </div>
  );
}
