import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-5xl font-bold sm:text-7xl">Page not found</h1>
        <p className="mx-auto mt-5 max-w-md text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-gold px-6 py-3.5 font-display text-sm font-semibold text-[#080F1F]">Back to home</Link>
      </div>
    </section>
  );
}
