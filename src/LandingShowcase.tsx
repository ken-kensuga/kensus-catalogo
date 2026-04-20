import React from 'react';

export const LandingShowcase = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-800">
    <h2 className="text-3xl font-bold text-white mb-2">03. Landing High-Ticket</h2>
    <p className="text-stone-400 mb-10">Diseño enfocado en psicología de ventas y captura de leads.</p>
    <div className="bg-stone-950 border border-stone-800 rounded-3xl p-10 text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 blur-[80px] rounded-full pointer-events-none"></div>
      <span className="text-amber-400 text-sm font-bold uppercase tracking-widest bg-amber-500/10 px-4 py-1 rounded-full">Consultoría Premium</span>
      <h3 className="text-4xl md:text-5xl font-black text-white mt-6 mb-6">Multiplica tus ventas en 90 días.</h3>
      <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto relative z-10">
        <input type="email" placeholder="Tu correo electrónico" className="bg-stone-900 border border-stone-700 px-6 py-4 rounded-xl text-white outline-none focus:border-amber-500 w-full" />
        <button className="bg-amber-500 text-stone-950 px-8 py-4 rounded-xl font-bold hover:bg-amber-400 transition-colors whitespace-nowrap">Agendar Llamada</button>
      </div>
    </div>
  </section>
);