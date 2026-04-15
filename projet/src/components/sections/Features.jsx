import { ArrowRight, Ticket, Clock, Bell, BarChart3 } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: "Gestion des tickets",
      description: "Système de billetterie numérique intelligent. Les clients reçoivent un numéro unique via SMS ou QR Code sans attendre sur place.",
      icon: <Ticket size={28} className="text-blue-600" />,
      color: "bg-blue-50"
    },
    {
      title: "Suivi en temps réel",
      description: "Visualisez l'état de votre file d'attente à la seconde près. Estimez les temps d'attente avec une précision chirurgicale.",
      icon: <Clock size={28} className="text-emerald-600" />,
      color: "bg-emerald-50"
    },
    {
      title: "Notifications",
      description: "Alertez vos clients au bon moment par SMS, par email ou via l'application pour qu'ils soient prêts à leur tour.",
      icon: <Bell size={28} className="text-amber-600" />,
      color: "bg-amber-50"
    },
    {
      title: "Statistiques & KPIs",
      description: "Analysez vos flux, les heures de pointe et le temps de traitement pour optimiser vos ressources et vos équipes.",
      icon: <BarChart3 size={28} className="text-purple-600" />,
      color: "bg-purple-50"
    }
  ];

  return (
    <section className="py-24 bg-white" id="fonctionnalites">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Des Outils Puissants</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Tout ce dont vous avez besoin pour gérer vos flux
          </h3>
          <p className="text-lg text-slate-600">
            Une suite complète de fonctionnalités pensées pour vous faire gagner du temps et améliorer l'expérience de vos visiteurs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed text-sm mb-4">
                {feature.description}
              </p>
              <a href="#" className="inline-flex items-center text-blue-600 font-medium text-sm hover:text-blue-800 transition-colors">
                En savoir plus <ArrowRight size={16} className="ml-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
