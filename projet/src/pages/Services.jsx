import { useState, useMemo } from 'react';
import { Building2, Stethoscope, Landmark, Store, Utensils, ChevronRight, CheckCircle2, Search, Filter, ShieldAlert, Users, Syringe } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'prefectures-marrakech',
    title: 'Préfectures de Marrakech',
    category: 'prefectures',
    description: 'Gérez les flux citoyens et mettez fin aux attentes interminables dans les préfectures de Marrakech.',
    icon: Building2,
    color: 'from-slate-600 to-slate-800',
    bgColor: 'bg-slate-100',
    iconColor: 'text-slate-700',
    features: ['Guichet unique', 'Prise de rendez-vous en ligne', 'Statistiques de flux']
  },
  {
    id: 'dentistes-marrakech',
    title: 'Dentistes de Marrakech',
    category: 'dentists',
    description: 'Salles d\'attente intelligentes pour les cabinets dentaires. Améliorez le parcours de vos patients à Marrakech.',
    icon: Stethoscope,
    color: 'from-emerald-400 to-teal-500',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    features: ['Consultation sans stress', 'Alerte SMS patient', 'Gestion des retards']
  },
  {
    id: 'cliniques',
    title: 'Cliniques',
    category: 'clinics',
    description: 'Optimisez les admissions et les urgences dans toutes les cliniques avec une gestion de flux performante.',
    icon: Landmark,
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    features: ['Admissions rapides', 'Suivi des urgences', 'Orientation patient']
  },
  {
    id: 'blancs',
    title: 'Blancs',
    category: 'whites',
    description: 'Services dédiés et accès personnalisés pour les professionnels en blouse blanche et secteurs associés.',
    icon: Syringe,
    color: 'from-purple-400 to-fuchsia-500',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    features: ['Accès prioritaire', 'Prise de ticket virtuelle', 'Parcours dédié']
  },
  {
    id: 'services-critiques',
    title: 'Services Critiques',
    category: 'critical',
    description: 'Toutes les urgences médicales et administratives nécessitant une intervention immédiate et sans faille.',
    icon: ShieldAlert,
    color: 'from-red-500 to-red-700',
    bgColor: 'bg-red-50',
    iconColor: 'text-red-600',
    features: ['Priorité absolue', 'Alerte immédiate', 'Monitoring temps réel']
  },
  {
    id: 'files-marrakech',
    title: 'Files d\'attente Marrakech',
    category: 'queues',
    description: 'Plateforme centralisée des temps d\'attente et des files pour divers établissements à Marrakech.',
    icon: Users,
    color: 'from-orange-400 to-amber-500',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
    features: ['Vision globale', 'Temps d\'attente estimé', 'Ticket multi-services']
  }
];

const filters = [
  { id: 'all', label: 'Tous' },
  { id: 'prefectures', label: 'Préfectures Marrakech' },
  { id: 'dentists', label: 'Dentistes Marrakech' },
  { id: 'clinics', label: 'Cliniques' },
  { id: 'whites', label: 'Blancs' },
  { id: 'critical', label: 'Services Critiques' },
  { id: 'queues', label: 'Files d\'attente Marrakech' }
];

export default function Services() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredServices = useMemo(() => {
    return services.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            service.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'all' || service.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  return (
    <div className="pt-20 pb-16 min-h-screen bg-slate-50">
      {/* Hero Section for Services */}
      <div className="relative bg-white border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] bg-[bottom_1px_center] -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Des solutions adaptées à <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">votre secteur</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Trouvez les services et les files d'attente qui correspondent à vos besoins. De la préfecture aux cliniques, optimisez votre temps.
          </p>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="relative mb-8 shadow-sm rounded-full">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-14 pr-6 py-4 rounded-full border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg transition-all outline-none"
                placeholder="Rechercher un service, une clinique, une préfecture..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {filters.map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border shadow-sm flex items-center ${
                    activeFilter === filter.id
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105'
                      : 'bg-white text-slate-600 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div 
                key={service.id}
                className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                {/* Top Gradient Line */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <div className={`w-14 h-14 rounded-xl ${service.bgColor} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                  <service.icon className={`w-7 h-7 ${service.iconColor}`} />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-slate-600">
                      <CheckCircle2 className={`w-5 h-5 mr-3 flex-shrink-0 ${service.iconColor}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to={`/demo?sector=${service.id}`}
                  className={`inline-flex items-center text-sm font-semibold mt-auto group/btn hover:text-black transition-colors ${service.iconColor}`}
                >
                  Découvrir la solution
                  <ChevronRight className="ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex justify-center items-center w-20 h-20 rounded-full bg-slate-100 mb-6">
              <Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Aucun service trouvé</h3>
            <p className="text-slate-500">Essayez de modifier vos critères de recherche ou vos filtres.</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveFilter('all');}}
              className="mt-6 text-blue-600 font-semibold hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          
          <h2 className="text-3xl font-bold text-white mb-4 relative z-10">Un service spécifique manque ?</h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto relative z-10 text-lg">
            Notre plateforme permet d'ajouter et d'intégrer tout type de service nécessitant une gestion de file d'attente.
          </p>
          <button className="bg-white text-slate-900 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 duration-200 relative z-10">
            Suggérer un service
            </button>
        </div>
      </div>
    </div>
  );
}
