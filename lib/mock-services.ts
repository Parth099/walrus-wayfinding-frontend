import { mockRooms } from "./mock-data";
import type { BuildingContext, Room, Route } from "./types";

export async function getBuildingContextFromQr(
  qrValue: string,
): Promise<BuildingContext> {
  return {
    buildingId: "nyc-hq",
    buildingName: "FindMyRoom HQ",
    startPointId: "main-lobby-east",
    startPointName: "Main Lobby East Entrance",
    scannedValue: qrValue,
  };
}

export async function getRoomsForBuilding(buildingId: string): Promise<Room[]> {
  void buildingId;
  return mockRooms;
}

export async function getRoute(
  startPointId: string,
  roomId: string,
): Promise<Route> {
  const destination =
    mockRooms.find((room) => room.id === roomId) ?? mockRooms[0];

  return {
    startPointId,
    startPointName: "Main Lobby East Entrance",
    destination,
    estimatedMinutes: destination.floor === "1st Floor" ? 3 : 6,
    steps: [
      {
        title: "Head past reception",
        instruction:
          "Walk straight from the entrance and keep reception on your left.",
        floor: "1st Floor",
        landmark: "Reception desk",
        placeholderLabel: "Lobby photo placeholder",
      },
      {
        title: "Take the central elevator",
        instruction:
          destination.floor === "1st Floor"
            ? "Pass the elevator bank and continue toward the design studio hallway."
            : `Take the elevator to the ${destination.floor}.`,
        floor: destination.floor,
        landmark: "Elevator bank",
        placeholderLabel: "Elevator photo placeholder",
      },
      {
        title: "Follow the room signs",
        instruction: `Turn toward the ${destination.area} signs and continue until you see ${destination.name}.`,
        floor: destination.floor,
        landmark: destination.area,
        placeholderLabel: "Hallway photo placeholder",
      },
      {
        title: "Arrive at the room",
        instruction: `${destination.name} is the room with the nameplate beside the door.`,
        floor: destination.floor,
        landmark: destination.name,
        placeholderLabel: "Door photo placeholder",
      },
    ],
  };
}
