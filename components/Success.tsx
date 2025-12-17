
import React, { useEffect } from 'react';
import { PartyPopper, CheckCircle, Apple, Play } from 'lucide-react';

export const Success: React.FC = () => {
  // Simple "confetti" effect could go here
  
  return (
    <div className="w-full max-w-xl px-4 py-16 text-center animate-in zoom-in duration-1000">
      <div className="relative mb-10 inline-block">
        <div className="w-32 h-32 bg-[#00A859] rounded-full flex items-center justify-center text-white shadow-2xl shadow-[#00A859]/40 relative z-10">
          <CheckCircle size={64} />
        </div>
        <div className="absolute -top-4 -right-4 animate-bounce text-amber-400 z-20">
          <PartyPopper size={48} />
        </div>
        <div className="absolute inset-0 bg-[#00A859]/20 rounded-full animate-ping" />
      </div>

      <h1 className="text-4xl font-black text-gray-900 mb-4 italic">Seja Bem-vindo à <br/><span className="text-[#00A859]">iGreen Energy!</span></h1>
      <p className="text-lg text-gray-500 mb-12">Seu cadastro foi concluído com sucesso. Em breve você começará a economizar em sua conta de luz de forma sustentável.</p>

      <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-xl mb-12">
        <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-xs">Acompanhe tudo pelo App</h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 bg-black text-white rounded-2xl py-4 px-6 flex items-center justify-center gap-3 hover:scale-105 transition-transform shadow-lg">
            <Apple size={32} />
            <div className="text-left">
              <p className="text-[10px] opacity-70">Disponível na</p>
              <p className="text-sm font-bold">App Store</p>
            </div>
          </button>
          <button className="flex-1 bg-black text-white rounded-2xl py-4 px-6 flex items-center justify-center gap-3 hover:scale-105 transition-transform shadow-lg">
            <Play size={32} />
            <div className="text-left">
              <p className="text-[10px] opacity-70">Disponível no</p>
              <p className="text-sm font-bold">Google Play</p>
            </div>
          </button>
        </div>
        
        <div className="mt-10 relative">
          <div className="bg-gray-50 rounded-3xl p-4 border border-gray-100 overflow-hidden">
             <img 
               src="https://picsum.photos/400/250" 
               alt="App Mockup" 
               className="rounded-xl shadow-md mx-auto transform translate-y-4 hover:translate-y-0 transition-transform duration-700" 
             />
          </div>
        </div>
      </div>

      <button 
        onClick={() => window.location.reload()}
        className="text-[#00A859] font-bold text-sm hover:underline"
      >
        Voltar ao início
      </button>
    </div>
  );
};
