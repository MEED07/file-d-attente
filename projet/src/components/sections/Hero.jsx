import { ArrowRight, QrCode } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40 relative" id="accueil">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 -mr-20 lg:-mr-0">
        <div className="w-64 h-64 md:w-96 md:h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      </div>
      <div className="absolute top-40 left-0 -ml-20 lg:-ml-0">
        <div className="w-64 h-64 md:w-96 md:h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-6 hover:bg-blue-100 transition-colors cursor-pointer">
            <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
            Nouveau : Application Mobile Disponible
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight">
            Gérez vos files d'attente <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">avec une efficacité redoutable</span>
          </h1>
          
          <p className="mt-4 text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Libérez vos clients de l'attente physique. Notre solution intuitive de gestion de file d'attente digitale améliore la satisfaction client et optimise le flux de votre activité.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-lg transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5 flex items-center justify-center gap-2">
              Créer une file
              <ArrowRight size={20} />
            </button>
            <button className="w-full sm:w-auto px-8 py-3.5 bg-white border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-medium text-lg transition-all flex items-center justify-center gap-2">
              <QrCode size={20} />
              Rejoindre une file
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i} 
                  className="w-8 h-8 rounded-full border-2 border-white" 
                  src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                  alt="Avatar utilisateur" 
                />
              ))}
            </div>
            <p>Rejoint par plus de <span className="font-bold text-slate-700">2,000+</span> terminaux</p>
          </div>
        </div>
      </div>
    </section>
  );
}
