import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { QrScannerInstance } from "@/lib/types";

type QrScannerProps = {
  onScan: (qrValue: string) => void;
};

export function QrScanner({ onScan }: QrScannerProps) {
  const generatedId = useId();
  const qrRegionId = `findmyroom-qr-reader-${generatedId.replace(/:/g, "")}`;
  const scannerRef = useRef<QrScannerInstance | null>(null);
  const isStartedRef = useRef(false);
  const handledScanRef = useRef(false);
  const [cameraState, setCameraState] = useState<"starting" | "ready" | "off">(
    "starting",
  );

  const stopScanner = useCallback(async () => {
    const scanner = scannerRef.current;

    if (!scanner) {
      return;
    }

    try {
      if (isStartedRef.current) {
        await scanner.stop();
      }
    } catch {
      // Stopping can race with browser permission prompts; the UI can continue.
    } finally {
      isStartedRef.current = false;

      try {
        scanner.clear();
      } catch {
        // Clear may throw if the reader was already removed during navigation.
      }

      if (scannerRef.current === scanner) {
        scannerRef.current = null;
      }
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function startScanner() {
      try {
        const { Html5Qrcode } = await import("html5-qrcode");

        if (!isMounted || handledScanRef.current) {
          return;
        }

        const scanner = new Html5Qrcode(qrRegionId) as QrScannerInstance;
        scannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 220, height: 220 } },
          async (decodedText) => {
            if (handledScanRef.current) {
              return;
            }

            handledScanRef.current = true;
            await stopScanner();
            onScan(decodedText);
          },
          () => undefined,
        );

        isStartedRef.current = true;

        if (isMounted) {
          setCameraState("ready");
        }
      } catch {
        if (isMounted) {
          setCameraState("off");
        }
      }
    }

    startScanner();

    return () => {
      isMounted = false;
      void stopScanner();
    };
  }, [onScan, qrRegionId, stopScanner]);

  async function handleMockScan() {
    if (handledScanRef.current) {
      return;
    }

    handledScanRef.current = true;
    await stopScanner();
    onScan("mock://findmyroom/main-lobby-east");
  }

  return (
    <>
      <div className="w-full rounded-md border-2 border-dashed border-[#7f523a] bg-[#f2f3f5] p-4">
        <div
          id={qrRegionId}
          className="min-h-[240px] rounded-sm bg-white"
        />
      </div>

      <div className="w-full space-y-3 pt-6">
        <p className="min-h-5 text-center text-sm font-medium text-[#7f523a]">
          {cameraState === "ready"
            ? "Camera ready"
            : cameraState === "starting"
              ? "Starting camera..."
              : "Camera unavailable. Use mock scan to continue."}
        </p>
        <button
          className="h-16 w-full rounded-md bg-white text-base font-bold text-[#7f523a] shadow-sm transition active:scale-[0.99]"
          onClick={handleMockScan}
          type="button"
        >
          Use Mock QR Scan
        </button>
      </div>
    </>
  );
}
