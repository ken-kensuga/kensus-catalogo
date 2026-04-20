import { EcommerceShowcase } from './EcommerceShowcase';
import { SaasShowcase } from './SaasShowcase';
import { LandingShowcase } from './LandingShowcase';
import { PortfolioShowcase } from './PortfolioShowcase';
import { SystemShowcase } from './SystemShowcase';

function App() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-emerald-500 selection:text-white pb-32">
      <div className="text-center py-24 border-b border-stone-800 bg-stone-900/30">
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-6">
          Catálogo de Proyectos
        </h1>
        <p className="text-stone-400 text-lg max-w-2xl mx-auto">
          Muestras interactivas de soluciones web de alto nivel listas para escalar negocios.
        </p>
      </div>

      <EcommerceShowcase />
      <SaasShowcase />
      <LandingShowcase />
      <PortfolioShowcase />
      <SystemShowcase />
    </div>
  )
}

export default App;