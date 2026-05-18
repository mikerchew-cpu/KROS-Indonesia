export default function KROSIndonesiaDemo() {
  return (
    <div className="min-h-screen bg-black text-white font-sans p-6">
      <div className="max-w-7xl mx-auto">

        <div className="bg-gradient-to-r from-gray-900 to-blue-950 rounded-3xl p-10 shadow-2xl border border-gray-800">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8">

            <div>
              <h1 className="text-5xl font-bold mb-4 tracking-tight">
                KROS Indonesia
              </h1>

              <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                AI Operating System for Smart Mining & Minerba Compliance.
              </p>

              <div className="mt-8 flex gap-4 flex-wrap">
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg transition">
                  Launch Demo
                </button>

                <button className="border border-gray-600 hover:border-blue-500 px-6 py-3 rounded-2xl text-lg transition">
                  View Minerba Intelligence
                </button>
              </div>
            </div>

            <div className="bg-gray-950 rounded-3xl p-6 w-full lg:w-[380px] border border-gray-800 shadow-xl">
              <h2 className="text-2xl font-semibold mb-6 text-blue-400">
                Live Mining KPI
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center bg-gray-900 rounded-2xl p-4 border border-gray-800">
                  <span className="text-gray-300">Nickel Production</span>
                  <span className="text-2xl font-bold text-green-400">128,400 MT</span>
                </div>

                <div className="flex justify-between items-center bg-gray-900 rounded-2xl p-4 border border-gray-800">
                  <span className="text-gray-300">Fleet Utilization</span>
                  <span className="text-2xl font-bold text-green-400">92%</span>
                </div>

                <div className="flex justify-between items-center bg-gray-900 rounded-2xl p-4 border border-gray-800">
                  <span className="text-gray-300">ESG Compliance</span>
                  <span className="text-2xl font-bold text-green-400">98%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
          {[
            'Minerba Compliance',
            'Fleet Intelligence',
            'ESG Dashboard',
            'Predictive Maintenance'
          ].map((module) => (
            <div
              key={module}
              className="bg-gray-950 border border-gray-800 rounded-3xl p-6 shadow-xl hover:border-blue-500 transition"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold">{module}</h3>
                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                  Active
                </span>
              </div>

              <p className="text-gray-400 leading-relaxed mb-6">
                Enterprise AI module for Indonesia smart mining operations.
              </p>

              <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-2xl font-semibold transition">
                Open Module
              </button>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-12">

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 shadow-xl">
            <h2 className="text-3xl font-bold mb-6 text-blue-400">
              KROS AI Copilot
            </h2>

            <div className="bg-black rounded-2xl p-5 border border-gray-800 mb-4">
              <p className="text-gray-400 mb-2">User Query</p>
              <p className="text-lg">
                Forecast nickel production and identify fuel anomalies.
              </p>
            </div>

            <div className="bg-blue-950/40 rounded-2xl p-5 border border-blue-900">
              <p className="text-blue-300 mb-2">AI Response</p>
              <p className="leading-relaxed text-gray-200">
                Nickel production projected to increase by 8.4% next month.
                Fleet EX-12 fuel anomaly detected.
              </p>
            </div>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 shadow-xl">
            <h2 className="text-3xl font-bold mb-6 text-blue-400">
              Latest Minerba Policies
            </h2>

            <div className="space-y-4">
              <a
                href="https://www.minerba.esdm.go.id"
                target="_blank"
                className="block bg-black border border-gray-800 hover:border-blue-500 rounded-2xl p-5 transition"
              >
                <h3 className="text-xl font-semibold mb-2">
                  Ditjen Minerba Official Portal
                </h3>
                <p className="text-gray-400">
                  Latest Indonesia mining regulations and compliance updates.
                </p>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-950 to-black rounded-3xl p-12 border border-gray-800 shadow-2xl text-center">
          <h2 className="text-5xl font-bold mb-6">
            Indonesia Smart Mining Platform
          </h2>

          <p className="text-gray-300 text-xl max-w-4xl mx-auto leading-relaxed mb-10">
            Unified AI platform for Minerba compliance, ESG intelligence,
            fleet optimization, digital twin operations, and predictive analytics.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <button className="bg-blue-600 hover:bg-blue-700 px-10 py-5 rounded-2xl text-xl font-semibold transition shadow-lg">
              Request Live Demo
            </button>

            <button className="border border-gray-600 hover:border-blue-500 px-10 py-5 rounded-2xl text-xl transition">
              Contact Sales
            </button>
          </div>
        </div>

              <div className="grid lg:grid-cols-3 gap-8 mt-16">

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 shadow-xl">
            <div className="text-5xl mb-5">🚛</div>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">
              Smart Fleet Intelligence
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
              AI-powered dispatch optimization, fuel analytics,
              haul route monitoring, and predictive fleet performance.
            </p>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Fleet Availability</span>
                <span className="text-green-400 font-bold">94%</span>
              </div>

              <div className="w-full bg-gray-800 rounded-full h-3">
                <div className="bg-green-500 h-3 rounded-full w-[94%]"></div>
              </div>

              <div className="flex justify-between items-center pt-3">
                <span className="text-gray-300">Fuel Efficiency</span>
                <span className="text-blue-400 font-bold">+12%</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 shadow-xl">
            <div className="text-5xl mb-5">🌱</div>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">
              ESG Intelligence
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
              Environmental monitoring, reclamation analytics,
              carbon reporting, and sustainability governance.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black rounded-2xl p-4 border border-gray-800 text-center">
                <div className="text-green-400 text-2xl font-bold">-18%</div>
                <p className="text-gray-400 text-sm mt-1">Carbon</p>
              </div>

              <div className="bg-black rounded-2xl p-4 border border-gray-800 text-center">
                <div className="text-blue-400 text-2xl font-bold">98%</div>
                <p className="text-gray-400 text-sm mt-1">Compliance</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 shadow-xl">
            <div className="text-5xl mb-5">🛰️</div>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">
              GIS & Satellite AI
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
              Integrated geospatial intelligence with drone mapping,
              satellite monitoring, and concession analytics.
            </p>

            <ul className="space-y-3 text-gray-300">
              <li>• Illegal mining detection</li>
              <li>• Stockpile volume mapping</li>
              <li>• Pit progression monitoring</li>
              <li>• Tailings surveillance</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 bg-gray-950 border border-gray-800 rounded-3xl p-10 shadow-2xl">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-10">

            <div className="lg:w-2/3">
              <h2 className="text-4xl font-bold mb-6 text-blue-400">
                KROS Digital Twin Platform
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Simulate mine-to-port operations using AI-powered digital twins.
                Monitor processing plants, fleet movement, logistics corridors,
                and realtime production systems.
              </p>

              <div className="grid md:grid-cols-3 gap-5">
                <div className="bg-black border border-gray-800 rounded-2xl p-5">
                  <h3 className="text-xl font-semibold mb-3">Mine Simulation</h3>
                  <p className="text-gray-400 text-sm">
                    Pit optimization and operational forecasting.
                  </p>
                </div>

                <div className="bg-black border border-gray-800 rounded-2xl p-5">
                  <h3 className="text-xl font-semibold mb-3">Plant Analytics</h3>
                  <p className="text-gray-400 text-sm">
                    Recovery optimization and throughput analytics.
                  </p>
                </div>

                <div className="bg-black border border-gray-800 rounded-2xl p-5">
                  <h3 className="text-xl font-semibold mb-3">Port Logistics</h3>
                  <p className="text-gray-400 text-sm">
                    Vessel scheduling and stockpile intelligence.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:w-1/3 bg-black border border-gray-800 rounded-3xl p-8 text-center">
              <div className="text-7xl mb-4">🤖</div>
              <h3 className="text-2xl font-bold mb-4">
                AI Core Engine
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Unified machine learning engine integrating predictive analytics,
                telemetry, ESG intelligence, and operational forecasting.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-gray-950 to-blue-950 rounded-3xl p-12 border border-gray-800 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-5">
              Enterprise Platform Architecture
            </h2>

            <p className="text-gray-400 text-xl max-w-4xl mx-auto leading-relaxed">
              Built for large-scale Indonesia mining operations with enterprise-grade scalability.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-5">

            {[
              ['🧠', 'AI Core'],
              ['☁️', 'Cloud'],
              ['📡', 'IoT'],
              ['🗺️', 'GIS'],
              ['🏢', 'ERP']
            ].map(([icon, title]) => (
              <div
                key={title}
                className="bg-black border border-gray-800 rounded-2xl p-6 text-center"
              >
                <div className="text-5xl mb-4">{icon}</div>
                <h3 className="text-xl font-bold">{title}</h3>
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-20 text-center text-gray-500 pb-10">
          <p className="mb-2">
            KROS Indonesia © 2026 — Smart Mining AI Platform
          </p>

          <p>
            Powered by AI Operations • Minerba Intelligence • ESG Analytics • Digital Twin
          </p>
        </footer>

      </div>
    </div>
  )
}
