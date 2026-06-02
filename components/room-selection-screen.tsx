import type { BuildingContext, Room } from "@/lib/types";
import RoomIcon from "@/components/room-icon";

type RoomSelectionScreenProps = {
    context: BuildingContext;
    rooms: Room[];
    query: string;
    isLoading: boolean;
    onQueryChange: (query: string) => void;
    onRoomSelect: (room: Room) => void;
};

export function RoomSelectionScreen({ context, rooms, query, isLoading, onQueryChange, onRoomSelect }: RoomSelectionScreenProps) {
    return (
        <section className="flex min-h-[calc(100dvh-85px)] flex-col px-5 pb-6 pt-5">
            <div className="rounded-md border border-[#cfc7bd] bg-[#f2f3f5] p-4">
                <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm bg-white">
                        <QrCodeIcon />
                    </div>
                    <div className="min-w-0 text-left">
                        <p className="text-sm font-bold uppercase text-[#7f523a]">Starting point</p>
                        <h1 className="mt-1 truncate text-xl font-bold text-[#2b2622]">{context.startPointName}</h1>
                        <p className="truncate text-sm font-medium text-[#70675e]">{context.buildingName}</p>
                    </div>
                </div>
            </div>

            <label className="mt-5 block">
                <span className="sr-only">Search rooms</span>
                <input
                    className="h-14 w-full rounded-md border border-transparent bg-white px-12 text-base font-semibold text-[#2b2622] shadow-sm outline-none ring-0 placeholder:text-[#8a8178] focus:border-[#7f523a]"
                    onChange={(event) => onQueryChange(event.target.value)}
                    placeholder="Where do you need to go?"
                    type="search"
                    value={query}
                />
            </label>

            <div className="mt-6 grow space-y-4 pb-2">
                {rooms.map((room) => (
                    <button
                        className="flex w-full items-center gap-4 rounded-md border border-[#cfc7bd] bg-[#f2f3f5] p-4 text-left transition active:scale-[0.99]"
                        disabled={isLoading}
                        key={room.id}
                        onClick={() => onRoomSelect(room)}
                        type="button"
                    >
                        <div className="flex h-17.5 w-17.5 shrink-0 items-center justify-center rounded-sm bg-[#ddd8cf] text-[#7f523a]">
                            <RoomIcon />
                        </div>
                        <div className="min-w-0 grow">
                            <p className="truncate text-lg font-bold text-[#2b2622]">{room.name}</p>
                            <p className="mt-1 text-sm font-medium text-[#5d6570]">
                                {room.floor} - {room.area}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-[#7f523a]">Seats {room.capacity}</p>
                        </div>
                    </button>
                ))}

                {rooms.length === 0 && (
                    <div className="rounded-md bg-white p-6 text-center text-sm font-medium text-[#70675e]">No rooms match that search.</div>
                )}
            </div>
        </section>
    );
}

function QrCodeIcon() {
    return (
        <div className="grid h-10 w-10 grid-cols-5 grid-rows-5 gap-0.5">
            {[1, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1].map((isFilled, index) => (
                <span className={isFilled ? "bg-[#7f523a]" : "bg-transparent"} key={`${isFilled}-${index}`} />
            ))}
        </div>
    );
}
