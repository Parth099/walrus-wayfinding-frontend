import OpenAI from "openai";

export type ImageCandidate = {
    id: string;
    locationID: string;
    imageLink: string;
    description: string;
    tags: string[];
};

type ImageSelectionDetails = {
    confidence: number;
    reason: string;
};

type ImageSelectionResult = ImageSelectionDetails & {
    selectedImage: ImageCandidate | null;
};

type ModelImageSelection = ImageSelectionDetails & {
    selectedImageId: string;
};

const MODEL = "gpt-4o-mini";
const NONE_SELECTION = "none";

const imageSelectionJsonSchema = {
    type: "object",
    additionalProperties: false,
    required: ["selectedImageId", "confidence", "reason"],
    properties: {
        selectedImageId: {
            type: "string",
            description: 'A candidate id from the provided list, or "none".',
        },
        confidence: {
            type: "number", //js has no support for float
            minimum: 0,
            maximum: 1,
        },
        reason: {
            type: "string",
        },
    },
} as const;

const mockImagesByLocation: Record<string, ImageCandidate[]> = {
    "building-a": [
        {
            id: "building-a-cafe",
            locationID: "building-a",
            imageLink: "/images/building-a/cafe.jpg",
            description: "A small lobby cafe with a service counter, menu boards, and nearby tables.",
            tags: ["cafe", "coffee", "food", "lobby", "tables"],
        },
        {
            id: "building-a-elevators",
            locationID: "building-a",
            imageLink: "/images/building-a/elevators.jpg",
            description: "A bank of silver elevators with call buttons and floor signage.",
            tags: ["elevator", "elevators", "lift", "turn", "floor signage"],
        },
        {
            id: "building-a-stairs",
            locationID: "building-a",
            imageLink: "/images/building-a/stairs.jpg",
            description: "A stairwell entrance with a glass door and stair icon sign.",
            tags: ["stairs", "stairwell", "exit", "up", "down"],
        },
        {
            id: "building-a-restrooms",
            locationID: "building-a",
            imageLink: "/images/building-a/restrooms.jpg",
            description: "A restroom hallway sign with accessible restroom icons.",
            tags: ["restroom", "bathroom", "accessible", "hallway sign"],
        },
        {
            id: "building-a-reception",
            locationID: "building-a",
            imageLink: "/images/building-a/reception.jpg",
            description: "The main reception desk with visitor check-in signage.",
            tags: ["reception", "front desk", "check-in", "lobby"],
        },
        {
            id: "building-a-seating-area",
            locationID: "building-a",
            imageLink: "/images/building-a/seating-area.jpg",
            description: "An open seating area with sofas, chairs, and low tables.",
            tags: ["seating", "chairs", "sofa", "waiting area", "lounge"],
        },
        {
            id: "building-a-main-hallway",
            locationID: "building-a",
            imageLink: "/images/building-a/main-hallway.jpg",
            description: "A generic main hallway with room doors on both sides.",
            tags: ["hallway", "corridor", "rooms", "doors"],
        },
    ],
};

// ! Updates required here
// mocked DB call here, DB needs to be built out with real images and tags for this
export async function getGenericImagesForLocation(locationID: string): Promise<ImageCandidate[]> {
    return (
        mockImagesByLocation[locationID]?.map((candidate) => ({
            ...candidate,
            tags: [...candidate.tags],
        })) ?? []
    );
}

function createOpenAIClient(): OpenAI {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is missing. Set process.env.OPENAI_API_KEY before selecting an image.");
    }

    return new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
    });
}

function isModelImageSelection(value: unknown): value is ModelImageSelection {
    return (
        !!value &&
        typeof value === "object" &&
        "selectedImageId" in value &&
        "confidence" in value &&
        "reason" in value &&
        typeof value.selectedImageId === "string" &&
        typeof value.confidence === "number" &&
        typeof value.reason === "string"
    );
}

function parseModelSelection(rawContent: string): ModelImageSelection {
    try {
        const parsed: unknown = JSON.parse(rawContent);

        if (!isModelImageSelection(parsed)) {
            throw new Error("JSON shape did not match the expected image selection schema.");
        }

        return parsed;
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown parse error.";
        throw new Error(`Model returned invalid JSON for image selection: ${message}`);
    }
}

export async function selectBestImageForInstruction(locationID: string, instruction: string): Promise<ImageSelectionResult> {
    const candidates = await getGenericImagesForLocation(locationID);

    if (candidates.length === 0) {
        return {
            selectedImage: null,
            confidence: 0,
            reason: `No image candidates were found for location "${locationID}".`,
        };
    }

    const openai = createOpenAIClient();

    const response = await openai.responses.create({
        model: MODEL,
        temperature: 0.1,
        instructions: [
            "You select one visual-aid image for an indoor navigation instruction.",
            "This image is only an illustration or visual aid, not exact navigation.",
            "Pick the image for the most important landmark in the instruction.",
            "If the instruction includes a turn near a landmark, prefer the landmark connected to the turn.",
            "Prefer specific landmarks like elevator, stairs, cafe, restroom, reception, conference room, and seating area.",
            "Do not pick a generic hallway image unless there is no stronger landmark.",
            "Return only valid JSON.",
            "The selectedImageId must be one of the provided candidate ids or none.",
            "The confidence must be a number from 0 to 1.",
        ].join("\n"),
        input: [
            {
                role: "user",
                content: JSON.stringify(
                    {
                        instruction,
                        candidates: candidates.map((candidate) => ({
                            id: candidate.id,
                            description: candidate.description,
                            tags: candidate.tags,
                        })),
                    },
                    null,
                    2,
                ),
            },
        ],
        text: {
            format: {
                type: "json_schema",
                name: "image_selection",
                strict: true,
                schema: imageSelectionJsonSchema,
            },
        },
    });

    const rawContent = response.output_text;

    if (!rawContent) {
        throw new Error("Model returned an empty image selection response.");
    }

    const modelSelection = parseModelSelection(rawContent);
    const selectedImageId = modelSelection.selectedImageId.trim();
    const selectedImage = candidates.find((candidate) => candidate.id === selectedImageId); // forced to have model pick ID, model started to make up records
    const modelChoseNone = selectedImageId.toLowerCase() === NONE_SELECTION;

    if (modelChoseNone || !selectedImage) {
        return {
            selectedImage: null,
            confidence: 0,
            reason: modelChoseNone ? modelSelection.reason : `Model returned invalid image id "${selectedImageId}". ${modelSelection.reason}`,
        };
    }

    return {
        selectedImage,
        confidence: modelSelection.confidence,
        reason: modelSelection.reason,
    };
}

async function runExample(): Promise<void> {
    const locationID = "building-a";
    const instruction = "Walk past the cafe and turn left at the elevators.";

    const result = await selectBestImageForInstruction(locationID, instruction);

    console.log(result);
}

void runExample()
    .then(() => {
        console.log("Example completed successfully.");
    })
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    });
