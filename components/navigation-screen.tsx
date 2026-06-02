import type { Room, Route } from "@/lib/types";
import RoomIcon from "@/components/room-icon";

type NavigationScreenProps = {
    route: Route;
    room: Room;
    currentStep: number;
    onBack: () => void;
    onLost: () => void;
    onNext: () => void;
};

export function NavigationScreen({ route, room, currentStep, onBack, onLost, onNext }: NavigationScreenProps) {
    const step = route.steps[currentStep];
    const progress = ((currentStep + 1) / route.steps.length) * 100;

    return (
        <section className="flex flex-col px-5 pb-6 pt-4">
            <div className="flex w-full bg-white items-center">
                <div className="pl-4">
                    <RoomIcon />
                </div>
                <div className="rounded-md px-4 py-3 w-full">
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#7f523a]">Going to</p>
                    <p className="text-lg font-bold">{room.name}</p>
                </div>
            </div>

            <div className="mt-5">
                <h1 className="text-3xl font-bold text-[#7f523a]">{step.title}</h1>
                <p className="mt-2 text-base leading-6 text-[#4c535d]">{step.instruction}</p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#c9c1b6] py-4">
                <RoomStat label="Seats" value={`${room.capacity}`} />
                <RoomStat label="Floor" value={room.floor} />
                <RoomStat label="Subsection" value={room.area} />
            </div>

            <div className="mt-6">
                <div className="mb-3 flex items-center justify-between text-sm font-bold text-[#70675e]">
                    <span>
                        Step {currentStep + 1} of {route.steps.length}
                    </span>
                    <span>{route.estimatedMinutes} min</span>
                </div>
                <div className="h-2 rounded-full bg-white">
                    <div className="h-2 rounded-full bg-[#7f523a] transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
                </div>
            </div>

            <div className="mt-5 min-h-59.5 rounded-md border border-[#bbb] bg-[#f2f3f5]">
                <div className="flex min-h-59.5 items-center justify-center text-4xl font-bold text-[#7f523a]">Image</div>
            </div>

            <div className="mt-auto pt-6">
                <div>
                    <p className="text-lg font-bold text-[#2b2622]">{step.landmark ?? step.floor}</p>
                    <p className="mt-2 text-sm leading-6 text-[#4c535d]">{step.placeholderLabel}</p>
                </div>

                <div className="mt-5 grid grid-cols-[0.75fr_1.25fr] gap-3">
                    <button
                        className="h-16 rounded-md bg-white text-base font-bold text-[#7f523a] disabled:opacity-50"
                        disabled={currentStep === 0}
                        onClick={onBack}
                        type="button"
                    >
                        Back
                    </button>
                    <button className="h-16 rounded-md bg-white text-base font-bold text-[#7f523a]" onClick={onNext} type="button">
                        {currentStep === route.steps.length - 1 ? "I Arrived" : "Next Step"}
                    </button>
                </div>
                <button className="mt-3 h-16 w-full rounded-md bg-white text-base font-bold text-[#7f523a]" onClick={onLost} type="button">
                    Lost? Scan Again
                </button>
            </div>
        </section>
    );
}

function RoomStat({ label, value }: { label: string; value: string }) {
    return (
        <div className="min-w-0 rounded-md bg-white px-3 py-3 text-left">
            <p className="text-xs font-bold uppercase text-[#7f523a]">{label}</p>
            <p className="mt-1 truncate text-sm font-bold text-[#2b2622]">{value}</p>
        </div>
    );
}
