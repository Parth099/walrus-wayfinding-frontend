"use client";

import { AppHeader } from "./app-header";
import { useFindMyRoom } from "../providers/find-my-room-provider";

export function FindMyRoomShell({ children }: { children: React.ReactNode }) {
    const { buildingContext } = useFindMyRoom();

    return (
        <main className="bg-[#dfe3e8] px-0 text-[#2b2622] sm:px-6">
            <div className="mx-auto w-full max-w-[430px] bg-[#f4efe7] shadow-2xl shadow-black/20">
                <AppHeader context={buildingContext} />
                {children}
            </div>
        </main>
    );
}
