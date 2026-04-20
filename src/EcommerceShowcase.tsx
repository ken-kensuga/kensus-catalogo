import React from 'react';

export const EcommerceShowcase = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-800">
    <h2 className="text-3xl font-bold text-white mb-2">01. E-Commerce Pro</h2>
    <p className="text-stone-400 mb-10">Optimizado para conversión y carga en menos de 1s.</p>
    <div className="grid md:grid-cols-2 gap-8">
      {[
        { n: 'Reloj Minimalista', p: 149, i: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500' },
        { n: 'Audífonos Premium', p: 299, i: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500' }
      ].map((p, x) => (
        <div key={x} className="bg-stone-900/40 border border-stone-800 rounded-3xl p-6 hover:border-emerald-500/50 transition-all">
          <img src={p.i} className="rounded-2xl h-64 w-full object-cover mb-6" alt={p.n} />
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-white">{p.n}</h3>
            <button className="bg-white text-stone-950 px-6 py-2 rounded-xl font-bold hover:bg-emerald-400 transition-colors">${p.p}</button>
          </div>
        </div>
      ))}
    </div>
  </section>
);