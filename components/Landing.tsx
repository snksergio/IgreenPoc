
import React, { useState, useEffect } from 'react';
import { TreePine, Car, CloudRain, MessageCircle } from 'lucide-react';
import { UserData } from '../types';

interface LandingProps {
  onNext: () => void;
  updateData: (data: Partial<UserData>) => void;
  data: UserData;
}

export const Landing: React.FC<LandingProps> = ({ onNext, updateData, data }) => {
  const [years, setYears] = useState(1);
  const [economy, setEconomy] = useState(0);

  useEffect(() => {
    const discountRate = 0.12;
    const monthlyEconomy = data.consumoMedio * discountRate;
    setEconomy(monthlyEconomy * 12 * years);
  }, [data.consumoMedio, years]);

  const impact = {
    co2: (data.consumoMedio * 0.1).toFixed(1),
    km: (data.consumoMedio * 0.8).toFixed(0),
    trees: Math.floor(data.consumoMedio / 30)
  };

  return (
    <div className="w-full max-w-4xl px-4 py-8 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Economize com energia solar para <br/><span className="text-[#00A859]">reinvestir no que importa.</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Sem obras, sem taxas e sem fidelidade. Mude agora para energia limpa com desconto garantido todo mês.
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-6 md:p-10 border border-gray-100 mb-8">
        <div className="mb-10">
          <div className="flex justify-between items-end mb-6">
            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Valor da conta de luz atual</label>
            <span className="text-3xl font-bold text-gray-900">R$ {data.consumoMedio}</span>
          </div>
          <div className="relative flex items-center h-8">
            <input 
              type="range" 
              min="120" 
              max="10000" 
              step="50"
              value={data.consumoMedio}
              onChange={(e) => updateData({ consumoMedio: Number(e.target.value) })}
              className="custom-range w-full h-3 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#00A859]"
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-400">
            <span>R$ 120</span>
            <span>R$ 10.000+</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 p-1 bg-gray-50 rounded-2xl mb-10">
          {[1, 3, 6].map((y) => (
            <button
              key={y}
              onClick={() => setYears(y)}
              className={`py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                years === y 
                ? 'bg-white text-[#00A859] shadow-sm border border-gray-100' 
                : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {y} {y === 1 ? 'ano' : 'anos'}
            </button>
          ))}
        </div>

        <div className="bg-[#00A859]/5 border border-[#00A859]/20 rounded-2xl p-6 text-center mb-10">
          <p className="text-[#00A859] text-sm font-bold uppercase mb-1 tracking-widest">Economia total estimada em {years} {years === 1 ? 'ano' : 'anos'}</p>
          <p className="text-4xl font-extrabold text-[#00A859]">R$ {economy.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#00A859]">
              <CloudRain size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">CO₂ Evitado</p>
              <p className="font-bold text-gray-800">{impact.co2}kg / ano</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#00A859]">
              <Car size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">KM Deixados de Rodar</p>
              <p className="font-bold text-gray-800">{impact.km}km / ano</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#00A859]">
              <TreePine size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Árvores Plantadas</p>
              <p className="font-bold text-gray-800">{impact.trees} árvores</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onNext}
            className="flex-1 bg-[#00A859] text-white font-bold py-5 rounded-2xl hover:bg-[#008f4c] transition-colors shadow-lg shadow-[#00A859]/20 text-lg"
          >
            Garantir desconto agora
          </button>
          <button className="flex items-center justify-center gap-2 px-8 py-5 border border-gray-200 rounded-2xl text-gray-600 font-bold hover:bg-gray-50 transition-colors">
            <MessageCircle size={20} className="text-[#00A859]" />
            Falar com especialista
          </button>
        </div>
      </div>

      <style>{`
        .custom-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #00A859;
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        }
        .custom-range::-moz-range-thumb {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #00A859;
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        }
      `}</style>
    </div>
  );
};
