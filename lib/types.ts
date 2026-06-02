export type FlowState = "scan" | "rooms" | "navigation" | "reached";

export type BuildingContext = {
  buildingId: string;
  buildingName: string;
  startPointId: string;
  startPointName: string;
  scannedValue: string;
};

export type Room = {
  id: string;
  name: string;
  floor: string;
  area: string;
  capacity: number;
};

export type NavigationStep = {
  title: string;
  instruction: string;
  floor?: string;
  landmark?: string;
  placeholderLabel: string;
};

export type Route = {
  startPointId: string;
  startPointName: string;
  destination: Room;
  estimatedMinutes: number;
  steps: NavigationStep[];
};

export type QrScannerInstance = {
  start: (
    cameraConfig: { facingMode: string },
    scannerConfig: { fps: number; qrbox: { width: number; height: number } },
    successCallback: (decodedText: string) => void,
    errorCallback?: () => void,
  ) => Promise<unknown>;
  stop: () => Promise<unknown>;
  clear: () => void;
};
