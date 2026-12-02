import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Molecule from "@molecule";
import { allQRCodes } from "@/config/donate";

interface DonateMethodProps {
  params: Promise<{ method: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
  allQRCodes.map((qr) => ({ method: qr.slug }));

export const generateMetadata = async ({
  params,
}: DonateMethodProps): Promise<Metadata> => {
  const { method } = await params;
  const qr = allQRCodes.find((code) => code.slug === method);

  return { title: qr ? `Donate via ${qr.name} — boseriko.com` : undefined };
};

export default async function DonateMethod({ params }: DonateMethodProps) {
  const { method } = await params;
  const qr = allQRCodes.find((code) => code.slug === method);

  if (!qr) notFound();

  return (
    <main
      className="flex min-h-dvh flex-col items-center justify-center gap-6 overflow-hidden px-4 py-8 compact:bg-(--qr-background) compact:text-(--qr-foreground)"
      style={{ "--qr-background": qr.background, "--qr-foreground": qr.foreground } as React.CSSProperties}
    >
      <Molecule.DonateCard
        qr={qr}
        label="Bos Eriko"
        tilt={false}
        fullBleed
        href={`/donate/${qr.slug}.png`}
        className="h-auto w-full max-w-sm shadow-[0_18px_40px_-24px_rgb(26_23_20/0.5)] compact:shadow-none"
      />
      <Link
        href="/donate"
        className="relative font-mono text-xs uppercase tracking-widest opacity-70 transition-opacity hover:opacity-100"
      >
        All payment methods
      </Link>
    </main>
  );
}
