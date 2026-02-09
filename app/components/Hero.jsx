export default function Hero() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Build better teams with <br /> Nest Nepal
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-md">
            Simple platform to manage work, teams, and productivity in one place.
          </p>

          <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        {/* RIGHT IMAGE (DESKTOP ONLY) */}
        <div className="hidden md:flex justify-center">
          <img
            src="/images/hero.png"
            alt="Nest Nepal dashboard"
            className="max-w-md"
          />
        </div>

        {/* IMAGE (MOBILE ONLY) */}
        <div className="flex md:hidden justify-center mt-10">
          <img
            src="/images/hero.png"
            alt="Nest Nepal dashboard"
            className="max-w-xs"
          />
        </div>

      </div>
    </section>
  );
}
