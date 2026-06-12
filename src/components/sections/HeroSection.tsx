interface Props {
  title: string;
  subtitle: string;
  size?: 'default' | 'large';
}

export function HeroSection({ title, subtitle, size = 'default' }: Props) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-black/90 via-black/80 to-primary/50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className={`mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center relative ${size === 'large' ? 'py-32' : 'py-24'}`}>
        <h1 className={`font-heading font-bold tracking-tight text-white ${size === 'large' ? 'text-5xl sm:text-6xl lg:text-7xl' : 'text-4xl sm:text-5xl'}`}>
          {title}
        </h1>
        <p className={`mt-6 text-white/70 max-w-2xl mx-auto leading-relaxed ${size === 'large' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'}`}>
          {subtitle}
        </p>
      </div>
    </section>
  );
}
