import FadeIn from "./FadeIn";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <FadeIn className="text-center mb-16">
      {label && (
        <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
          {label}
        </p>
      )}
      <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary max-w-xl mx-auto">{subtitle}</p>
      )}
    </FadeIn>
  );
}
