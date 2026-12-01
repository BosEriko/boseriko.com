import { ReactNode } from "react";
import QRCode from "qrcode";

interface QRProps {
  value: string;
  logo?: ReactNode;
  className?: string;
}

const QR = async ({ value, logo, className }: QRProps) => {
  const svg = await QRCode.toString(value, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: logo ? "H" : "M",
  });

  return (
    <div role="img" aria-label="QR code" className={`relative ${className ?? ""}`}>
      <div dangerouslySetInnerHTML={{ __html: svg }} />
      {logo && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex w-[22%] items-center justify-center rounded-md bg-white p-[2%]">
            {logo}
          </span>
        </span>
      )}
    </div>
  );
};

export default QR;
