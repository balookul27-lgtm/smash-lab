import React, { useState } from 'react';
import { Phone, Info, Flame, Check, MapPin, Coffee, Utensils, Camera } from 'lucide-react';

const TikTokIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const menuData = {
  menus: [
    { id: 'm1', name: "Classic Smash", single: 44, double: 52 },
    { id: 'm2', name: "Hottie Smash", single: 46, double: 54 },
    { id: 'm3', name: "Truffle Smash", single: 46, double: 54 },
    { id: 'm5', name: "Cheesy", single: null, double: 54 },
    { id: 'm6', name: "Bacon Smash", single: null, double: 54 },
    { id: 'm4', name: "The Boss", single: 64, double: null }
  ],
  burgers: [
    { id: 'b1', name: "Classic Smash", desc: "chiflă Martin's, carne smashed de vită, cheddar, ceapă crispy, castraveți murați, sos SMASH", single: 26, double: 32 },
    { id: 'b2', name: "Hottie Smash", desc: "chiflă Martin's, carne smashed de vită, cheddar, ceapă crispy, jalapeño, sos HOTTIE", single: 28, double: 34 },
    { id: 'b3', name: "Truffle Smash", desc: "chiflă Martin's, carne smashed de vită, cheddar, ceapă crispy, castraveți murați, sos TRUFFLE", single: 28, double: 34 },
    { id: 'b5', name: "Cheesy", desc: "chiflă Martin's, carne smashed de vită două felii, cheddar, mozzarella, parmezan, castraveți murați, ceapă crispy, sos SMASH", single: null, double: 34 },
    { id: 'b6', name: "Bacon Smash", desc: "chiflă Martin's, două felii carne, cheddar, dulceață de ceapă, bacon, sos usturoi, sos SMASH", single: null, double: 34 },
    { id: 'b4', name: "The Boss (Triple)", desc: "chiflă Martin's, carne smashed de vită, cheddar, inele de ceapă, castraveți murați, sos SMASH + sos BBQ", single: 44, double: null }
  ],
  extras: [
    { id: 'e1', name: "Onion Rings", price: 8 },
    { id: 'e2', name: "Cartofi", price: 8 },
    { id: 'e3', name: "Palină carne", price: 7 },
    { id: 'e4', name: "Sos Cheddar", price: 5 },
    { id: 'e5', name: "Sos Smash", price: 5 },
    { id: 'e6', name: "Sos Usturoi", price: 5 },
    { id: 'e7', name: "Sos Trufe", price: 5 }
  ],
  drinks: [
    { id: 'd1', name: "Cafea", price: 7 },
    { id: 'd2', name: "Cola", price: 8 },
    { id: 'd3', name: "Fanta", price: 8 },
    { id: 'd4', name: "Sprite", price: 8 },
    { id: 'd5', name: "Apă", price: 6 }
  ]
};

const NavBar = ({ currentView, setCurrentView }) => {
  const scrollToContact = () => {
    const footer = document.getElementById('footer-contact');
    if (footer) footer.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-pink-500/30 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex gap-4">
        <a href="https://www.instagram.com/smash.lab.ro/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-pink-500 transition-all">
          <Camera size={32} />
        </a>
        <a href="https://www.tiktok.com/@smash.lab.deva" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-pink-500 transition-all">
          <TikTokIcon size={32} />
        </a>
      </div>
      <div className="flex justify-center gap-4">
        <button onClick={() => setCurrentView('home')} className={`px-4 py-2 rounded-full font-bold ${currentView === 'home' ? 'bg-pink-500 text-white' : 'text-pink-300/60'}`}>Acasă</button>
        <button onClick={() => setCurrentView('menu')} className={`px-4 py-2 rounded-full font-bold ${currentView === 'menu' ? 'bg-pink-500 text-white' : 'text-pink-300/60'}`}>Meniu</button>
        <button onClick={scrollToContact} className="px-4 py-2 text-pink-300/60 font-bold">Contact</button>
      </div>
      <div className="hidden sm:block w-20"></div>
    </nav>
  );
};

const HomeView = ({ setCurrentView }) => (
  <div className="max-w-4xl mx-auto px-6 py-16 flex flex-col items-center text-center">
    <div className="w-48 h-48 bg-zinc-900 rounded-full flex items-center justify-center border-4 border-pink-500 mb-8 shadow-[0_0_40px_rgba(236,72,153,0.3)]">
      <div className="text-pink-500 font-bold text-5xl transform -rotate-12">SMASH<br/>LAB🍔</div>
    </div>
    <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Adevăratul <span className="text-pink-500">Smash</span> Burger</h1>
    <p className="text-xl text-pink-200/80 mb-12 max-w-2xl">Carne premium, chifle Martin's și crustă crocantă.</p>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-12">
        <div className="h-64 bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 relative group">
            <img src="/WhatsApp Image 2026-04-02 at 13.09.39.jpeg" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 bg-black/40 flex items-end p-4 text-white font-bold text-xl">The Boss</div>
        </div>
        <div className="h-64 bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 relative group">
            <img src="/WhatsApp Image 2026-04-02 at 13.09.39 (3).jpeg" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 bg-black/40 flex items-end p-4 text-white font-bold text-xl">Bacon Smash</div>
        </div>
    </div>

    <button onClick={() => setCurrentView('menu')} className="bg-pink-500 text-white px-10 py-4 rounded-full font-bold text-xl shadow-lg hover:bg-pink-600 transition-all flex items-center gap-2">
      <Utensils /> Vezi Meniul
    </button>
  </div>
);

const PriceDisplay = ({ single, double }) => (
  <div className="flex items-center gap-2 font-bold whitespace-nowrap">
    {single && <span className="text-xl text-white">{single} <span className="text-sm text-pink-400 font-normal">lei</span></span>}
    {single && double && <span className="text-pink-500">/</span>}
    {double && <span className="text-xl text-pink-400">{double} <span className="text-sm text-pink-400/70 font-normal">lei</span></span>}
  </div>
);

const MenuView = () => (
  <div className="max-w-4xl mx-auto px-6 py-12 text-white">
    {/* SECTIUNEA MENIURI (COMBO) */}
    <h2 className="text-3xl font-bold text-pink-500 mb-8 border-b border-pink-500/20 pb-2">MENIURI (COMBO)</h2>
    <p className="text-pink-300/60 text-sm mb-6 -mt-6 italic">Include Burger + Cartofi/Inele ceapă + Sos + Răcoritoare</p>
    <div className="grid gap-4 mb-12">
      {menuData.menus.map(item => (
        <div key={item.id} className="flex justify-between items-center p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-pink-500/30 transition-colors">
          <span className="text-xl font-bold">{item.name}</span>
          <PriceDisplay single={item.single} double={item.double} />
        </div>
      ))}
    </div>
    
    {/* SECTIUNEA BURGERI INDIVIDUALI */}
    <h2 className="text-3xl font-bold text-pink-500 mb-8 border-b border-pink-500/20 pb-2">BURGERI INDIVIDUALI</h2>
    <div className="grid gap-6 mb-12">
      {menuData.burgers.map(item => (
        <div key={item.id} className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-pink-500/30 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-white">{item.name}</h3>
            <PriceDisplay single={item.single} double={item.double} />
          </div>
          <p className="text-pink-300/80 text-sm leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>

    {/* SECTIUNEA EXTRAS SI BAUTURI - PE DOUA COLOANE */}
    <div className="grid md:grid-cols-2 gap-12">
      {/* EXTRAS (SOSURI/CARNE) */}
      <div>
        <h2 className="text-2xl font-bold text-pink-500 mb-6 border-b border-pink-500/20 pb-2">EXTRAS</h2>
        <div className="grid gap-3">
          {menuData.extras.map(item => (
            <div key={item.id} className="flex justify-between items-center p-3 bg-zinc-900/30 border-l-2 border-pink-500 px-4 rounded-r-lg">
              <span className="font-medium">{item.name}</span>
              <span className="font-bold text-pink-400">{item.price} lei</span>
            </div>
          ))}
        </div>
      </div>

      {/* BAUTURI */}
      <div>
        <h2 className="text-2xl font-bold text-pink-500 mb-6 border-b border-pink-500/20 pb-2">DRINKS</h2>
        <div className="grid gap-3">
          {menuData.drinks.map(item => (
            <div key={item.id} className="flex justify-between items-center p-3 bg-zinc-900/30 border-l-2 border-pink-500 px-4 rounded-r-lg">
              <span className="font-medium">{item.name}</span>
              <span className="font-bold text-pink-400">{item.price} lei</span>
            </div>
          ))}
          <p className="text-[10px] text-pink-300/40 mt-2 uppercase tracking-widest text-right">+0.50 LEI GARANȚIE SGR</p>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100">
      <NavBar currentView={currentView} setCurrentView={setCurrentView} />
      
      {currentView === 'home' ? <HomeView setCurrentView={setCurrentView} /> : <MenuView />}

      <footer id="footer-contact" className="bg-zinc-950 border-t border-zinc-900 py-16 px-6 text-center">
        <h3 className="text-2xl font-bold text-pink-500 mb-4">SMASH LAB DEVA</h3>
        <a href="tel:+40736679870" className="text-3xl font-bold hover:text-pink-500 transition-colors flex items-center justify-center gap-3 mb-4">
          <Phone /> +40 (736) 679 870
        </a>
        <p className="text-pink-300/60 mb-8 flex items-center justify-center gap-2">
          <MapPin size={18} /> Bd. Decebal, Bloc M, Parter, Deva
        </p>
        <div className="flex justify-center gap-6">
           <a href="https://www.instagram.com/smash.lab.ro/" className="bg-zinc-900 p-4 rounded-full text-pink-500"><Camera size={30} /></a>
           <a href="https://www.tiktok.com/@smash.lab.deva" className="bg-zinc-900 p-4 rounded-full text-pink-500"><TikTokIcon size={30} /></a>
        </div>
      </footer>
    </div>
  );
}