interface Props {
  title: string;
  subtitle: string;
}

export function HeroSection({ title, subtitle }: Props) {
  return (
    <section className="relative w-full bg-gradient-to-r from-black/85 via-black/75 to-primary/40 py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg text-white/80">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
