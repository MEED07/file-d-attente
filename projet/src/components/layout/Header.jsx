import { Menu, X, Users, ListOrdered } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <ListOrdered size={24} />
            </div>
            <span className="font-bold text-xl text-slate-800">QueueMaster</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Accueil</Link>
            <Link to="/services" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Services</Link>
            <a href="/#fonctionnalites" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Fonctionnalités</a>
            <a href="/#statistiques" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Statistiques</a>
            <a href="/#contact" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Contact</a>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-blue-600 hover:text-blue-700 font-medium transition-colors">Connexion</button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2">
              <Users size={18} />
              Rejoindre
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-4 flex flex-col gap-2">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Accueil</Link>
            <Link to="/services" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Services</Link>
            <a href="/#fonctionnalites" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Fonctionnalités</a>
            <a href="/#statistiques" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Statistiques</a>
            <a href="/#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Contact</a>
            <div className="h-px bg-gray-200 my-2"></div>
            <button className="w-full text-left px-3 py-2 text-base font-medium text-blue-600 hover:bg-blue-50 rounded-md">Connexion</button>
            <button className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md font-medium mt-1">Rejoindre une file</button>
          </div>
        </div>
      )}
    </header>
  );
}
