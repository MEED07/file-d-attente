import { User, Clock, BellRing, Settings, Play, CheckCircle } from 'lucide-react';

export default function DashboardPreview() {
  const tickets = [
    { id: 'A-042', name: 'Sophie M.', service: 'Consultation', status: 'En cours', waitTime: '0 min', active: true },
    { id: 'A-043', name: 'Thomas L.', service: 'Consultation', status: 'En attente', waitTime: '5 min', active: false },
    { id: 'B-012', name: 'Client Anonyme', service: 'Retrait', status: 'En attente', waitTime: '12 min', active: false },
    { id: 'A-044', name: 'Julie B.', service: 'Consultation', status: 'En attente', waitTime: '18 min', active: false },
  ];

  return (
    <section className="py-24 bg-slate-50 border-y border-gray-200 overflow-hidden" id="statistiques">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Simplicité d'utilisation</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Un tableau de bord clair et intuitif
          </h3>
          <p className="text-lg text-slate-600">
            Gérez vos files d'attente d'une main de maître grâce à une interface conçue pour l'efficacité. Aucune formation nécessaire.
          </p>
        </div>

        {/* Dashboard Mockup */}
        <div className="relative mx-auto max-w-5xl">
          {/* Decorative glows */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          
          {/* Main App Window */}
          <div className="relative rounded-2xl bg-white shadow-2xl border border-gray-100 flex flex-col md:flex-row overflow-hidden">
            
            {/* Sidebar Mockup */}
            <div className="hidden md:flex w-64 bg-slate-50 border-r border-gray-100 flex-col p-4">
              <div className="flex items-center gap-2 mb-8 px-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">QM</div>
                <span className="font-semibold text-slate-800">QueueMaster</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-3 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium text-sm">
                  <User size={18} /> Files d'attente
                </div>
                <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium text-sm cursor-pointer">
                  <Clock size={18} /> Historique
                </div>
                <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium text-sm cursor-pointer">
                  <Settings size={18} /> Paramètres
                </div>
              </div>
            </div>

            {/* Main Content Mockup */}
            <div className="flex-1 p-6 md:p-8">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">Guichet 1 - Consultations</h4>
                  <p className="text-sm text-slate-500">12 personnes en attente • Temps moyen: 15min</p>
                </div>
                <div className="flex gap-2">
                  <button className="bg-white border border-gray-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">
                    Pause
                  </button>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm">
                    <Play size={16} /> Suivant
                  </button>
                </div>
              </div>

              {/* Table/List */}
              <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 bg-slate-50 border-b border-gray-100 text-xs font-semibold text-slate-500 uppercase">
                  <div className="col-span-2">N° Ticket</div>
                  <div className="col-span-4">Client</div>
                  <div className="col-span-3">Attente</div>
                  <div className="col-span-3 text-right">Actions</div>
                </div>
                <div className="divide-y divide-gray-50">
                  {tickets.map((ticket, i) => (
                    <div key={i} className={`grid grid-cols-12 gap-4 p-4 items-center transition-colors ${ticket.active ? 'bg-blue-50/50' : 'hover:bg-slate-50'}`}>
                      <div className="col-span-2">
                        <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-bold ${ticket.active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                          {ticket.id}
                        </span>
                      </div>
                      <div className="col-span-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                          {ticket.name.charAt(0)}
                        </div>
                        <span className={`text-sm font-medium ${ticket.active ? 'text-slate-900' : 'text-slate-700'}`}>{ticket.name}</span>
                      </div>
                      <div className="col-span-3 flex items-center gap-2">
                        <Clock size={14} className={ticket.active ? 'text-blue-500' : 'text-slate-400'} />
                        <span className={`text-sm ${ticket.active ? 'text-blue-600 font-semibold' : 'text-slate-500'}`}>{ticket.waitTime}</span>
                      </div>
                      <div className="col-span-3 flex justify-end gap-2">
                        {!ticket.active ? (
                          <>
                            <button className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-md transition-colors" title="Rappeler">
                              <BellRing size={18} />
                            </button>
                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Appeler maintenant">
                              <Play size={18} />
                            </button>
                          </>
                        ) : (
                          <button className="px-3 py-1.5 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded-md text-xs font-bold flex items-center gap-1 transition-colors">
                            <CheckCircle size={14} /> Terminer
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
