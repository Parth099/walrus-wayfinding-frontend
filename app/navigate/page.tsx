"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { NavigationScreen } from "@/components/navigation-screen";
import { useFindMyRoom } from "@/providers/find-my-room-provider";

export default function NavigatePage() {
    const router = useRouter();
    const { currentStep, goBackStep, markLost, nextStep, route, selectedRoom } = useFindMyRoom();

    useEffect(() => {
        if (!route || !selectedRoom) {
            router.replace("/scan");
        }
    }, [route, router, selectedRoom]);

    if (!route || !selectedRoom) {
        return null;
    }

    return <NavigationScreen route={route} room={selectedRoom} currentStep={currentStep} onBack={goBackStep} onLost={markLost} onNext={nextStep} />;
}
