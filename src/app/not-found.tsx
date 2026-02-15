import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <FadeIn className="text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
          404
        </p>
        <h1 className="font-serif text-4xl md:text-6xl text-text-primary mb-6">
          Lost in the Wild
        </h1>
        <p className="text-text-secondary mb-10 max-w-md mx-auto">
          The page you&apos;re looking for has wandered off the trail. Let&apos;s
          get you back to familiar territory.
        </p>
        <Link
          href="/"
          className="inline-block border border-accent text-accent px-8 py-3 text-sm tracking-widest uppercase hover:bg-accent hover:text-bg transition-all duration-500"
        >
          Return Home
        </Link>
      </FadeIn>
    </section>
  );
}
