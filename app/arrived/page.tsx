"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ReachedDestinationScreen } from "@/components/reached-destination-screen";
import { useFindMyRoom } from "@/providers/find-my-room-provider";

export default function ArrivedPage() {
    const router = useRouter();
    const { findAnotherRoom, route } = useFindMyRoom();

    useEffect(() => {
        if (!route) {
            router.replace("/scan");
        }
    }, [route, router]);

    if (!route) {
        return null;
    }

    return <ReachedDestinationScreen route={route} onFindAnother={findAnotherRoom} />;
}
