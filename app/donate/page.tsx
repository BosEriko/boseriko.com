import Template from "@template";
import Molecule from "@molecule";
import { donatePageQRCode, qrCodes } from "@/config/donate";

const steps = [
  "Open any Philippine bank or e-wallet app",
  "Tap Scan to Pay or QR Ph",
  "Scan a code and enter any amount",
];

const stackedCards = [
  {
    background: qrCodes[1].background,
    className: "-rotate-6 -translate-x-3 translate-y-2 group-hover/stack:-rotate-12 group-hover/stack:-translate-x-6",
  },
  {
    background: qrCodes[3].background,
    className: "rotate-3 translate-x-2 translate-y-1 group-hover/stack:rotate-6 group-hover/stack:translate-x-5",
  },
];

export default function Donate() {
  return (
    <Template.Default>
      <header className="grid gap-8 pb-12 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-20">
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

          <ol className="mt-8 max-w-xl border-t border-line">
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
        </div>

        <div className="group/stack relative w-full max-w-64 lg:justify-self-end">
          {stackedCards.map((card) => (
            <div
              key={card.background}
              aria-hidden="true"
              data-capture-ignore
              className={`absolute inset-0 rounded-2xl shadow-[0_18px_40px_-24px_rgb(26_23_20/0.5)] transition-transform duration-300 ease-out ${card.className}`}
              style={{ backgroundColor: card.background }}
            />
          ))}
          <Molecule.DonateCard qr={donatePageQRCode} label="Share" href="/donate/share" />
        </div>
      </header>

      <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {qrCodes.map((qr, index) => (
          <li key={qr.name}>
            <Molecule.DonateCard
              qr={qr}
              label={String(index + 1).padStart(2, "0")}
              href={`/donate/${qr.slug}`}
            />
          </li>
        ))}
      </ul>

      <p className="mt-12 font-serif text-2xl text-ink-soft">
        Every bit helps. <span className="highlight">Thank you.</span>
      </p>
    </Template.Default>
  );
}
