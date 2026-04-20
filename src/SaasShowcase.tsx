import React from 'react';

export const SaasShowcase = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-800">
    <h2 className="text-3xl font-bold text-white mb-2">02. SaaS Dashboard</h2>
    <p className="text-stone-400 mb-10">Control total de métricas y usuarios en tiempo real.</p>
    <div className="bg-stone-900 rounded-3xl border border-stone-800 p-6 flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-1/4 space-y-4">
        {['Dashboard', 'Analíticas', 'Usuarios', 'Ajustes'].map((item, i) => (
          <div key={i} className={`p-3 rounded-xl font-bold ${i===0 ? 'bg-cyan-500/20 text-cyan-400' : 'text-stone-500 hover:bg-stone-800'}`}>{item}</div>
        ))}
      </div>
      <div className="w-full md:w-3/4 grid grid-cols-2 gap-4">
        <div className="bg-stone-950 rounded-2xl p-6 border border-stone-800">
          <p className="text-stone-500 text-sm">Ingresos Totales</p>
          <p className="text-3xl font-black text-white mt-2">$24,500</p>
          <p className="text-emerald-400 text-sm mt-2">↑ +12% este mes</p>
        </div>
        <div className="bg-stone-950 rounded-2xl p-6 border border-stone-800">
          <p className="text-stone-500 text-sm">Usuarios Activos</p>
          <p className="text-3xl font-black text-white mt-2">1,240</p>
          <p className="text-cyan-400 text-sm mt-2">↑ +5% este mes</p>
        </div>
        <div className="col-span-2 bg-stone-950 rounded-2xl h-40 border border-stone-800 flex items-end p-4 gap-2">
          {[40, 70, 45, 90, 65, 100, 80].map((h, i) => (
            <div key={i} className="flex-1 bg-gradient-to-t from-cyan-500 to-emerald-400 rounded-t-sm opacity-80 hover:opacity-100 transition-all" style={{height: `${h}%`}}></div>
          ))}
        </div>
      </div>
    </div>
  </section>
);