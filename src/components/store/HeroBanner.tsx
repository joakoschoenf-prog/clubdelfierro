import heroBanner from "@/assets/hero-banner.jpg";

const HeroBanner = () => (
  <section id="home" className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
    <img
      src={heroBanner}
      alt="Club del Fierro - Carreras"
      className="w-full h-full object-cover"
      width={1920}
      height={600}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
      <h1 className="font-['Oswald'] text-4xl md:text-6xl font-bold text-foreground italic drop-shadow-lg">
        ¿Listos para unas carreras?
      </h1>
      <p className="mt-4 text-primary italic text-lg md:text-xl font-medium max-w-2xl drop-shadow">
        Únete al círculo CDF y compite contra los demás jugadores. Equipate con los mejores items.
      </p>
    </div>
  </section>
);

export default HeroBanner;
