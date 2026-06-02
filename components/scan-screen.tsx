import { QrScanner } from "./qr-scanner";

type ScanScreenProps = {
  isLoading: boolean;
  scannerError: string;
  onScan: (qrValue: string) => void;
};

export function ScanScreen({
  isLoading,
  scannerError,
  onScan,
}: ScanScreenProps) {
  return (
    <section className="flex min-h-[calc(100dvh-85px)] flex-col px-6 pb-6 pt-12">
      <div className="mx-auto flex w-full max-w-70 flex-col items-center">
        <QrScanner onScan={onScan} />

        <h1 className="mt-10 text-center text-3xl font-bold text-[#7f523a]">
          Scan the QR Code
        </h1>
        <p className="mt-4 text-center text-base leading-7 text-[#4c535d]">
          Point your camera at the entrance QR code so we know where your route
          starts.
        </p>
      </div>

      <p className="mt-4 min-h-5 text-center text-sm font-medium text-[#7f523a]">
        {isLoading ? "Loading rooms..." : scannerError}
      </p>
    </section>
  );
}
