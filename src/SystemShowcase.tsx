import React from 'react';

export const SystemShowcase = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-800">
    <h2 className="text-3xl font-bold text-white mb-2">05. Sistema de Gestión (CRM)</h2>
    <p className="text-stone-400 mb-10">Integración de APIs y gestión de datos complejos.</p>
    <div className="bg-stone-900 rounded-3xl border border-stone-800 overflow-hidden overflow-x-auto">
      <table className="w-full text-left text-sm text-stone-400 min-w-[600px]">
        <thead className="bg-stone-950 text-xs uppercase text-stone-500">
          <tr>
            <th className="px-6 py-4">Cliente</th>
            <th className="px-6 py-4">Estado API</th>
            <th className="px-6 py-4">Última Sincronización</th>
            <th className="px-6 py-4">Acción</th>
          </tr>
        </thead>
        <tbody>
          {[
            { c: 'Empresa Alpha', s: 'Conectado', t: 'Hace 2 min', color: 'text-emerald-400 bg-emerald-400/10' },
            { c: 'Logística Sur', s: 'Error Sync', t: 'Hace 1 hora', color: 'text-red-400 bg-red-400/10' },
            { c: 'Clínica Vital', s: 'Procesando', t: 'Ahora mismo', color: 'text-cyan-400 bg-cyan-400/10' }
          ].map((row, i) => (
            <tr key={i} className="border-b border-stone-800 hover:bg-stone-800/50 transition-colors">
              <td className="px-6 py-4 font-bold text-white">{row.c}</td>
              <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-bold ${row.color}`}>{row.s}</span></td>
              <td className="px-6 py-4">{row.t}</td>
              <td className="px-6 py-4"><button className="text-white hover:text-cyan-400 font-bold transition-colors">Ver Logs →</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);