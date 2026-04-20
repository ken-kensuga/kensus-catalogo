import React from 'react';

export const PortfolioShowcase = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-800">
    <h2 className="text-3xl font-bold text-white mb-2">04. Portfolio Interactivo</h2>
    <p className="text-stone-400 mb-10">Bento Box UI para marcas personales y creadores.</p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-2 bg-gradient-to-br from-stone-800 to-stone-900 rounded-3xl p-8 border border-stone-800 flex flex-col justify-end min-h-[300px]">
        <h3 className="text-3xl font-bold text-white">Hola, soy un Creativo.</h3>
        <p className="text-stone-400 mt-2">Diseño experiencias visuales que impactan.</p>
      </div>
      <div className="bg-stone-900 rounded-3xl p-8 border border-stone-800 flex items-center justify-center min-h-[300px]">
        <div className="w-32 h-32 rounded-full border-4 border-dashed border-stone-700 flex items-center justify-center text-stone-500 font-bold">Video Reel</div>
      </div>
      <div className="bg-stone-900 rounded-3xl p-6 border border-stone-800">
        <h4 className="font-bold text-white mb-4">Stack Técnico</h4>
        <div className="flex flex-wrap gap-2">
          {['React', 'Framer', 'Tailwind', 'Three.js'].map(t => <span key={t} className="px-3 py-1 bg-stone-800 text-xs rounded-lg text-stone-300 font-bold">{t}</span>)}
        </div>
      </div>
      <div className="md:col-span-2 bg-emerald-900/20 border border-emerald-900/50 rounded-3xl p-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <h4 className="text-xl font-bold text-emerald-400">Disponible para proyectos</h4>
        <button className="bg-emerald-500 text-stone-950 px-6 py-2 rounded-full font-bold hover:bg-emerald-400 transition-colors">Contactar</button>
      </div>
    </div>
  </section>
);