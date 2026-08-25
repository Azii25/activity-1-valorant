import valorantBg from "./assets/valorant-bg.jpg";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-zinc-800 bg-black px-6 py-5 md:px-16">
        <h1 className="text-2xl font-bold uppercase tracking-wide">
          Valorant
        </h1>

        <ul className="hidden gap-6 text-sm uppercase md:flex">
          <li>Home</li>
          <li>Agents</li>
          <li>Maps</li>
          <li>Ranked</li>
          <li>News</li>
        </ul>

        <button className="bg-red-600 px-5 py-2 text-sm font-bold uppercase transition hover:bg-red-700">
          Play Now
        </button>
      </nav>


      {/* Hero Section */}
      <section
        className="relative flex min-h-screen items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${valorantBg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 px-6 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-wide text-red-500">
            Free To Play Tactical Shooter
          </p>

          <h2 className="text-5xl font-bold uppercase leading-tight md:text-6xl">
            Defy The Limits
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-300">
            Master agents, create strategies, and compete in intense tactical battles.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 md:flex-row">
            <button className="bg-red-600 px-8 py-3 font-bold uppercase transition hover:bg-red-700">
              Play For Free
            </button>

            <button className="border border-zinc-600 px-8 py-3 font-bold uppercase transition hover:border-red-600">
              Watch Trailer
            </button>
          </div>
        </div>
      </section>


      {/* Game Stats */}
      <section className="grid grid-cols-2 gap-6 border border-zinc-800 bg-zinc-900 p-10 text-center md:grid-cols-4">
        <div>
          <h3 className="text-3xl font-bold">20+</h3>
          <p className="text-sm text-gray-400">Agents</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">9</h3>
          <p className="text-sm text-gray-400">Maps</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">8</h3>
          <p className="text-sm text-gray-400">Ranks</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">15M+</h3>
          <p className="text-sm text-gray-400">Players</p>
        </div>
      </section>


      {/* Agents */}
      <section className="px-6 py-16 md:px-16">
        <h2 className="mb-8 text-3xl font-bold uppercase">
          Choose Your Agent
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-xl font-bold uppercase">
              Duelist
            </h3>
            <p className="mt-3 text-gray-400">
              Lead attacks and create opportunities.
            </p>
          </div>

          <div className="border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-xl font-bold uppercase">
              Controller
            </h3>
            <p className="mt-3 text-gray-400">
              Control areas and support your team.
            </p>
          </div>

          <div className="border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-xl font-bold uppercase">
              Sentinel
            </h3>
            <p className="mt-3 text-gray-400">
              Defend locations and protect teammates.
            </p>
          </div>
        </div>
      </section>


      {/* Maps */}
      <section className="bg-zinc-950 px-6 py-16 md:px-16">
        <div className="flex flex-col items-center gap-10 md:flex-row">

          <div className="flex-1">
            <h2 className="text-3xl font-bold uppercase">
              Fight Across Maps
            </h2>

            <p className="mt-4 text-gray-400">
              Every map offers different strategies and challenges.
            </p>
          </div>

          <div className="flex-1 border border-zinc-700 p-10 text-center">
            <h3 className="text-2xl font-bold uppercase">
              Map Area
            </h3>
          </div>

        </div>
      </section>


      {/* Ranked */}
      <section className="px-6 py-16 md:px-16">
        <h2 className="mb-8 text-3xl font-bold uppercase">
          Ranked Mode
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="border border-zinc-700 p-6">
            Improve your skills.
          </div>

          <div className="border border-zinc-700 p-6">
            Compete with your team.
          </div>

          <div className="border border-zinc-700 p-6">
            Climb the ranks.
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="bg-zinc-950 px-6 py-16 text-center">
        <h2 className="text-4xl font-bold uppercase">
          Ready To Enter?
        </h2>

        <button className="mt-8 bg-red-600 px-10 py-3 font-bold uppercase transition hover:bg-red-700">
          Download Now
        </button>
      </section>


      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-black px-6 py-8 text-center">
        <p className="text-sm text-gray-400">
          Valorant / Game / Resources / Contact
        </p>

        <p className="mt-4 text-xs text-gray-600">
          © 2026 Fan-made Practice Project
        </p>
      </footer>

    </div>
  );
}

export default App;