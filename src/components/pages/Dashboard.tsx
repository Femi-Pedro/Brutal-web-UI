import Navbar from "../Navbar";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <header className="p-1">
        <Navbar />
      </header>

      {/* HERO SECTION */}
      <main className="bg-black min-h-screen px-4">
        <section className="pt-32 max-w-6xl mx-auto">
          {/* Headline */}
          <div className="font-extrabold tracking-widest text-white">
            <p className="text-5xl sm:text-6xl lg:text-7xl mt-3">DESIGN</p>

            <p className="text-5xl sm:text-6xl lg:text-7xl mt-3 bg-yellow-300 bg-clip-text text-transparent inline-block">
              THAT
            </p>

            <p className="text-5xl sm:text-6xl lg:text-7xl mt-3">DEMANDS</p>
          </div>

          {/* Description */}
          <div className="mt-10 max-w-3xl border-l-4 border-yellow-400 pl-6">
            <p className="text-white font-bold text-base sm:text-lg leading-relaxed">
              We create bold, uncompromising digital experiences that refuse to
              be ignored. No templates. Not trends. Just raw, authentic design.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-black text-base sm:text-lg font-bold px-6 py-4 rounded-md hover:bg-black hover:text-white transition transition cursor-pointer">
              VIEW OUR WORK
            </button>

            <button className="bg-black border-4 border-white text-white text-base sm:text-lg font-bold px-6 py-4 rounded-md hover:bg-white hover:text-black transition cursor-pointer">
              START A PROJECT
            </button>
          </div>

          {/* Divider */}
          <div className="mt-14 border-b-4 border-white" />

          {/* Stats */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl">
            <div className="text-white">
              <p className="text-4xl sm:text-5xl font-extrabold bg-yellow-300 bg-clip-text text-transparent">
                15+
              </p>
              <p className="mt-2 font-medium tracking-wide">PROJECT DELIVERED</p>
            </div>

            <div className="text-white">
              <p className="text-4xl sm:text-5xl font-extrabold bg-yellow-300 bg-clip-text text-transparent">
                250+
              </p>
              <p className="mt-2 font-medium tracking-wide">YEARS EXPERIENCE</p>
            </div>

            <div className="text-white">
              <p className="text-4xl sm:text-5xl font-extrabold bg-yellow-300 bg-clip-text text-transparent">
                98%
              </p>
              <p className="mt-2 font-medium tracking-wide">
                CLIENT SATISFACTION
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
