import Template from "@template";
import Molecule from "@molecule";
import { qrCodes } from "@/config/donate";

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
