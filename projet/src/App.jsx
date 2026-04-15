import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import DashboardPreview from './components/sections/DashboardPreview';
import Benefits from './components/sections/Benefits';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="font-sans antialiased bg-slate-50 text-slate-800 min-h-screen flex flex-col selection:bg-blue-200">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <DashboardPreview />
        <Benefits />
      </main>
      <Footer />
    </div>
  );
}

export default App;
