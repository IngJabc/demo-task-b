import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
      <Image
        src="/images/hero.webp"
        alt="Freshly prepared kabob dishes served at Kabul Kabob House"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Kabul Kabob House
        </h1>
        <p className="mt-4 max-w-xl text-lg text-gray-200 sm:text-xl">
          Authentic Afghan cuisine, grilled to perfection
        </p>
        <a
          href="#menu"
          className="mt-8 rounded-full bg-amber-600 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-transparent"
        >
          View Our Menu
        </a>
      </div>
    </section>
  );
}
