import Image from "next/image";
import Atom from "@atom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import type { QRCode } from "@/config/donate";

interface DonateCardProps {
  qr: QRCode;
  label: string;
  className?: string;
  tilt?: boolean;
  href?: string;
  fullBleed?: boolean;
}

const DonateCard: React.FC<DonateCardProps> = ({ qr, label, className, tilt = true, href, fullBleed = false }) => {
  const Container = tilt ? Atom.Tilt : "div";
  const rows = fullBleed ? 160 : 50;
  const repeats = fullBleed ? 40 : 14;
  const path = `/donate/${qr.slug}`;

  return (
    <Container
      className={`group relative flex h-full flex-col rounded-2xl p-6 ${tilt ? "shadow-[0_18px_40px_-24px_rgb(26_23_20/0.5)] hover:shadow-[0_30px_60px_-24px_rgb(26_23_20/0.6)]" : ""} ${className ?? ""}`}
      style={{ backgroundColor: qr.background, color: qr.foreground }}
      data-capture
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${fullBleed ? "compact:[:not([data-capturing])>&]:overflow-visible" : ""}`}
      >
        <div className="absolute -inset-1/2 flex -rotate-30 select-none flex-col items-center justify-center font-pixel text-base uppercase leading-[1.5] tracking-[0.5em] opacity-[0.1]">
          {Array.from({ length: rows }, (_, index) => (
            <span key={index} className="whitespace-nowrap">
              {("boseriko".slice(index % 8) + "boseriko".slice(0, index % 8)).repeat(repeats)}
            </span>
          ))}
        </div>
      </div>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener"
          aria-label={`Open ${qr.name} QR code`}
          data-capture-ignore
          className="absolute inset-0 z-10 rounded-[inherit]"
        />
      )}
      <div className="relative flex items-center justify-between">
        <Image
          src={qr.logo}
          alt={qr.name}
          width={160}
          height={48}
          unoptimized
          className={`h-8 w-auto ${qr.whiteLogo ? "brightness-0 invert" : ""}`}
        />
        <span className="font-mono text-xs opacity-70 group-data-capturing:hidden">
          {label}
        </span>
        <span className="hidden font-mono text-xs opacity-70 group-data-capturing:inline">
          Bos Eriko
        </span>
      </div>

      <div className="relative mt-6 rounded-xl bg-white p-5">
        <Atom.QR
          value={qr.value}
          logo={
            <Image
              src="https://avatars.githubusercontent.com/BosEriko"
              alt=""
              width={96}
              height={96}
              unoptimized
              className="aspect-square h-auto w-full rounded-sm object-cover"
            />
          }
        />
      </div>

      <div className="relative mt-5 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">
          {qr.caption ?? qr.name}
        </span>
        <span className="hidden font-mono text-xs tracking-wider group-data-capturing:inline">
          {qr.displayUrl ?? `boseriko.com${path}`}
        </span>
        <a
          href={`${path}.png`}
          download={`${qr.slug}-qr.png`}
          data-capture-ignore
          className="relative z-20 inline-flex cursor-pointer items-center gap-2 rounded-full group-data-capturing:hidden border border-current px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-opacity hover:opacity-70"
        >
          Save
          <FontAwesomeIcon icon={faArrowDown} className="h-2.5 w-2.5" />
        </a>
      </div>
    </Container>
  );
};

export default DonateCard;
