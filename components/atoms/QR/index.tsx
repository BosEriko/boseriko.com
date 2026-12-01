import Image from "next/image";
import QRCode from "qrcode";

interface QRProps {
  value: string;
  logo?: string;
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
          <span className="flex w-[24%] items-center justify-center rounded-md bg-white p-[2%]">
            <Image src={logo} alt="" width={134} height={115} unoptimized className="h-auto w-full" />
          </span>
        </span>
      )}
    </div>
  );
};

export default QR;
