import { ListOrdered, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg text-white">
                <ListOrdered size={20} />
              </div>
              <span className="font-bold text-xl text-white">QueueMaster</span>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Gérez vos files d'attente intelligemment. Offrez une meilleure expérience à vos clients tout en optimisant votre organisation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Facebook</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Twitter</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">LinkedIn</a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Liens utiles</h3>
            <ul className="space-y-3">
              <li><a href="#accueil" className="hover:text-blue-400 transition-colors text-sm">Accueil</a></li>
              <li><a href="#fonctionnalites" className="hover:text-blue-400 transition-colors text-sm">Fonctionnalités</a></li>
              <li><a href="#statistiques" className="hover:text-blue-400 transition-colors text-sm">Statistiques</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors text-sm">Tarifs</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors text-sm">Centre d'aide</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Légal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition-colors text-sm">Mentions légales</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors text-sm">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors text-sm">CGV / CGU</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors text-sm">Paramètres des cookies</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 mt-1 flex-shrink-0" />
                <span className="text-sm">123 Avenue de l'Innovation<br/>75001 Paris, France</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-500 flex-shrink-0" />
                <span className="text-sm">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 flex-shrink-0" />
                <span className="text-sm">contact@queuemaster.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} QueueMaster. Tous droits réservés.</p>
          <p>Fait avec passion pour une meilleure organisation.</p>
        </div>
      </div>
    </footer>
  );
}
