"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getBuildingContextFromQr, getRoomsForBuilding, getRoute } from "@/lib/mock-services";
import type { BuildingContext, Room, Route } from "@/lib/types";

type FindMyRoomContextValue = {
    availableRooms: Room[];
    buildingContext: BuildingContext | null;
    currentStep: number;
    isLoading: boolean;
    query: string;
    route: Route | null;
    scannerError: string;
    selectedRoom: Room | null;
    filteredRooms: Room[];
    findAnotherRoom: () => void;
    goBackStep: () => void;
    handleQrScan: (qrValue: string) => Promise<void>;
    handleRoomSelect: (room: Room) => Promise<void>;
    markLost: () => void;
    nextStep: () => void;
    setQuery: (query: string) => void;
};

const FindMyRoomContext = createContext<FindMyRoomContextValue | null>(null);

export function FindMyRoomProvider({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [buildingContext, setBuildingContext] = useState<BuildingContext | null>(null);
    const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [route, setRoute] = useState<Route | null>(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [query, setQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [scannerError, setScannerError] = useState("");
    const isLoadingRef = useRef(false);

    const filteredRooms = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        if (!normalizedQuery) {
            return availableRooms;
        }

        return availableRooms.filter((room) => [room.name, room.floor, room.area].join(" ").toLowerCase().includes(normalizedQuery));
    }, [availableRooms, query]);

    const setLoading = useCallback((nextIsLoading: boolean) => {
        isLoadingRef.current = nextIsLoading;
        setIsLoading(nextIsLoading);
    }, []);

    const resetRoute = useCallback(() => {
        setBuildingContext(null);
        setAvailableRooms([]);
        setSelectedRoom(null);
        setRoute(null);
        setCurrentStep(0);
        setQuery("");
        setScannerError("");
    }, []);

    const handleQrScan = useCallback(
        async (qrValue: string) => {
            if (isLoadingRef.current) {
                return;
            }

            console.log("Scanned QR code:", qrValue);
            setLoading(true);
            setScannerError("");

            try {
                const context = await getBuildingContextFromQr(qrValue);
                const buildingRooms = await getRoomsForBuilding(context.buildingId);

                setBuildingContext(context);
                setAvailableRooms(buildingRooms);
                setSelectedRoom(null);
                setRoute(null);
                setCurrentStep(0);
                setQuery("");
                router.push("/rooms");
            } catch {
                setScannerError("We could not load this building. Try scanning again.");
            } finally {
                setLoading(false);
            }
        },
        [router, setLoading],
    );

    const handleRoomSelect = useCallback(
        async (room: Room) => {
            if (!buildingContext || isLoadingRef.current) {
                return;
            }

            setLoading(true);
            setSelectedRoom(room);

            try {
                const nextRoute = await getRoute(buildingContext.startPointId, room.id);
                setRoute(nextRoute);
                setCurrentStep(0);
                router.push("/navigate");
            } finally {
                setLoading(false);
            }
        },
        [buildingContext, router, setLoading],
    );

    const markLost = useCallback(() => {
        resetRoute();
        router.push("/scan");
    }, [resetRoute, router]);

    const findAnotherRoom = useCallback(() => {
        resetRoute();
        router.push("/scan");
    }, [resetRoute, router]);

    const nextStep = useCallback(() => {
        if (!route) {
            return;
        }

        if (currentStep >= route.steps.length - 1) {
            router.push("/arrived");
            return;
        }

        setCurrentStep((step) => step + 1);
    }, [currentStep, route, router]);

    const goBackStep = useCallback(() => {
        setCurrentStep((step) => Math.max(0, step - 1));
    }, []);

    const value = useMemo(
        () => ({
            availableRooms,
            buildingContext,
            currentStep,
            filteredRooms,
            findAnotherRoom,
            goBackStep,
            handleQrScan,
            handleRoomSelect,
            isLoading,
            markLost,
            nextStep,
            query,
            route,
            scannerError,
            selectedRoom,
            setQuery,
        }),
        [
            availableRooms,
            buildingContext,
            currentStep,
            filteredRooms,
            findAnotherRoom,
            goBackStep,
            handleQrScan,
            handleRoomSelect,
            isLoading,
            markLost,
            nextStep,
            query,
            route,
            scannerError,
            selectedRoom,
        ],
    );

    return <FindMyRoomContext.Provider value={value}>{children}</FindMyRoomContext.Provider>;
}

export function useFindMyRoom() {
    const context = useContext(FindMyRoomContext);

    if (!context) {
        throw new Error("useFindMyRoom must be used inside FindMyRoomProvider");
    }

    return context;
}
