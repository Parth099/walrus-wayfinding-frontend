"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { RoomSelectionScreen } from "@/components/room-selection-screen";
import { useFindMyRoom } from "@/providers/find-my-room-provider";

export default function RoomsPage() {
    const router = useRouter();
    const { buildingContext, filteredRooms, handleRoomSelect, isLoading, query, setQuery } = useFindMyRoom();

    useEffect(() => {
        if (!buildingContext) {
            router.replace("/scan");
        }
    }, [buildingContext, router]);

    if (!buildingContext) {
        return null;
    }

    return (
        <RoomSelectionScreen
            context={buildingContext}
            rooms={filteredRooms}
            query={query}
            isLoading={isLoading}
            onQueryChange={setQuery}
            onRoomSelect={handleRoomSelect}
        />
    );
}
