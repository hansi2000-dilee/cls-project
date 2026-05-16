import React from 'react';
import ReactDOM from 'react-dom/client';

import { Navbar } from './Reviews';
import { Hero } from './FAQ';
import { Benefits } from './Footer';
import { Products } from './App';
import { Reviews } from './main';
import { LeadForm } from './LeadForm';
import './styles.css';

function App() {
  return (
    <React.StrictMode>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Products />
        <Reviews />
        <LeadForm />
      </main>
      <footer className="py-16 border-t border-neutral-200/50 bg-brand-beige">
        <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div>
            <h3 className="text-2xl font-serif text-brand-ebony">CEYLON SKIN</h3>
            <p className="text-sm text-neutral-500 mt-2">Natural skincare rooted in simplicity and care.</p>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Made to run locally with Vite</p>
        </div>
      </footer>
    </React.StrictMode>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);