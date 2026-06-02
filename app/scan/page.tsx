"use client";

import { ScanScreen } from "@/components/scan-screen";
import { useFindMyRoom } from "@/providers/find-my-room-provider";

export default function ScanPage() {
    const { handleQrScan, isLoading, scannerError } = useFindMyRoom();

    return <ScanScreen isLoading={isLoading} scannerError={scannerError} onScan={handleQrScan} />;
}
