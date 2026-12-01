import Image from "next/image";
import Template from "@template";
import Atom from "@atom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";

const qrCodes = [
  {
    name: "Maya",
    logo: "/donate/maya.svg",
    background: "#000000",
    foreground: "#ffffff",
    whiteLogo: false,
    value:
      "00020101021127780012com.p2pqrpay0111PAPHPHM1XXX02089996440304126393538202290515+63-935-38202295204601653036085802PH5915Bos Eriko Reyes6013Tondo, Manila63046F7F",
  },
  {
    name: "GCash",
    logo: "/donate/gcash.svg",
    background: "#007cff",
    foreground: "#ffffff",
    whiteLogo: true,
    value:
      "00020101021127830012com.p2pqrpay0111GXCHPHM2XXX02089996440303152170200000006560417DWQM4TK3JDNWDO1TE5204601653036085802PH5912B** ER**O R.6007BULACAN6104123463047008",
  },
  {
    name: "GoTyme",
    logo: "/donate/gotyme.svg",
    background: "#2d2d3a",
    foreground: "#ffffff",
    whiteLogo: true,
    value:
      "00020101021127590012com.p2pqrpay0111GOTYPHM2XXX02089996440304120129138095835204601653036085802PH5915BOS ERIKO REYES6015San Jose Del Mo6304842D",
  },
  {
    name: "Wise",
    logo: "/donate/wise.svg",
    background: "#9fe870",
    foreground: "#163300",
    whiteLogo: false,
    value:
      "00020101021127570012com.p2pqrpay0111TRWIPHM2XXX020899964403041020067208415204601653036085802PH5922Bos Eriko Ferrer Reyes6015San Jose Del Mo6304E926",
  },
  {
    name: "UnionBank",
    logo: "/donate/unionbank.svg",
    background: "#ff8000",
    foreground: "#ffffff",
    whiteLogo: true,
    value:
      "00020101021127590012com.p2pqrpay0111UBPHPHMMXXX02089996440304121022700377275204601653036085802PH5923BOS ERIKO  FERRER REYES6015SAN JOSE DEL MO63047136",
  },
  {
    name: "BDO",
    logo: "/donate/bdo.svg",
    background: "#0b2972",
    foreground: "#ffffff",
    whiteLogo: true,
    value:
      "00020101021127590012com.p2pqrpay0111BNORPHMMXXX02089996440304120015709020015204601653036085802PH5903Bos6011Makati City6304B679",
  },
];

const steps = [
  "Open any Philippine bank or e-wallet app",
  "Tap Scan to Pay or QR Ph",
  "Scan a code and enter any amount",
];

export default function Donate() {
  return (
    <Template.Default>
      <header className="grid gap-8 border-b border-line pb-12 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Support
          </p>
          <h1 className="mt-4 font-serif text-6xl leading-none md:text-7xl">
            Buy me a <em className="text-brand-deep">coffee</em>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            If something I made helped you out, a little tip keeps the lights on
            and the side projects shipping.
          </p>
        </div>

        <ol className="border-t border-line">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex items-baseline gap-4 border-b border-line py-3 text-sm text-ink-soft"
            >
              <span className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </header>

      <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {qrCodes.map((qr, index) => (
          <li key={qr.name}>
            <Atom.Tilt
              className="group flex h-full flex-col rounded-2xl p-6 shadow-[0_18px_40px_-24px_rgb(26_23_20/0.5)] hover:shadow-[0_30px_60px_-24px_rgb(26_23_20/0.6)]"
              style={{ backgroundColor: qr.background, color: qr.foreground }}
              data-capture
            >
              <div className="flex items-center justify-between">
                <Image
                  src={qr.logo}
                  alt={qr.name}
                  width={160}
                  height={48}
                  unoptimized
                  className={`h-8 w-auto ${qr.whiteLogo ? "brightness-0 invert" : ""}`}
                />
                <span className="font-mono text-xs opacity-70 group-data-capturing:hidden">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="hidden font-mono text-xs opacity-70 group-data-capturing:inline">
                  Bos Eriko
                </span>
              </div>

              <div className="mt-6 rounded-xl bg-white p-5">
                <Atom.QR
                  value={qr.value}
                  logo={
                    <Image
                      src="/icon.svg"
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      className="h-auto w-full"
                    />
                  }
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                  QR Ph &middot; Any amount
                </span>
                <span className="hidden font-mono text-xs tracking-wider group-data-capturing:inline">
                  boseriko.com/donate
                </span>
                <Atom.SaveImage
                  fileName={`${qr.name.toLowerCase()}-qr.png`}
                  className="inline-flex items-center gap-2 rounded-full group-data-capturing:hidden border border-current px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-opacity hover:opacity-70"
                >
                  Save
                  <FontAwesomeIcon icon={faArrowDown} className="text-[10px]" />
                </Atom.SaveImage>
              </div>
            </Atom.Tilt>
          </li>
        ))}
      </ul>

      <p className="mt-12 font-serif text-2xl text-ink-soft">
        Every bit helps. <span className="highlight">Thank you.</span>
      </p>
    </Template.Default>
  );
}
