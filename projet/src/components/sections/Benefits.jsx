import { CheckCircle2, TrendingUp, Users } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      title: "Gain de temps",
      description: "Réduisez le temps d'attente perçu de 40% et optimisez l'efficacité de vos équipes grâce à une gestion fluide.",
      icon: <TrendingUp size={24} className="text-emerald-500" />
    },
    {
      title: "Réduction des files physiques",
      description: "Désengorgez vos espaces d'accueil. Vos clients attendent où ils le souhaitent et reviennent juste à temps.",
      icon: <Users size={24} className="text-emerald-500" />
    },
    {
      title: "Meilleure organisation",
      description: "Anticipez les pics d'affluence et répartissez la charge de travail grâce aux prévisions générées par l'IA.",
      icon: <CheckCircle2 size={24} className="text-emerald-500" />
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <div>
            <h2 className="text-emerald-400 font-semibold tracking-wide uppercase text-sm mb-2">Avantages & Impact</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Transformez l'attente en une <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">expérience positive</span>
            </h3>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Une file d'attente mal gérée peut ruiner l'expérience client. Apportez de la transparence, du confort et montrez à vos visiteurs que leur temps est précieux.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1.5">{benefit.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Testimonial/Stats Card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-3xl transform rotate-3 opacity-20 blur-lg"></div>
            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 relative z-10 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <img src="https://i.pravatar.cc/150?img=32" alt="Profil" className="w-16 h-16 rounded-full border-2 border-slate-600" />
                <div>
                  <h5 className="text-white font-bold text-lg">Marie Laurent</h5>
                  <p className="text-slate-400 text-sm">Directrice des Opérations, Clinique Santé Plus</p>
                </div>
              </div>
              <p className="text-slate-300 text-lg italic leading-relaxed mb-6">
                "Depuis que nous utilisons QueueMaster, les plaintes liées à l'attente ont chuté de 80%. Nos patients apprécient de pouvoir attendre dans leur voiture ou au café d'à côté."
              </p>
              <div className="grid grid-cols-2 gap-4 border-t border-slate-700 pt-6">
                <div>
                  <div className="text-3xl font-bold text-emerald-400 mb-1">-80%</div>
                  <div className="text-sm text-slate-400">De plaintes clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-1">+45%</div>
                  <div className="text-sm text-slate-400">De productivité</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
