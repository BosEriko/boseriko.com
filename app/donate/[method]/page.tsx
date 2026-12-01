import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Molecule from "@molecule";
import { qrCodes } from "@/config/donate";

interface DonateMethodProps {
  params: Promise<{ method: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
  qrCodes.map((qr) => ({ method: qr.slug }));

export const generateMetadata = async ({
  params,
}: DonateMethodProps): Promise<Metadata> => {
  const { method } = await params;
  const qr = qrCodes.find((code) => code.slug === method);

  return { title: qr ? `Donate via ${qr.name} — boseriko.com` : undefined };
};

export default async function DonateMethod({ params }: DonateMethodProps) {
  const { method } = await params;
  const qr = qrCodes.find((code) => code.slug === method);

  if (!qr) notFound();

  return (
    <main
      className="flex min-h-dvh flex-col items-center justify-center gap-6 overflow-hidden px-4 py-8"
      style={{ backgroundColor: qr.background, color: qr.foreground }}
    >
      <Molecule.DonateCard
        qr={qr}
        label="Bos Eriko"
        tilt={false}
        fullBleed
        className="h-auto w-full max-w-sm"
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
