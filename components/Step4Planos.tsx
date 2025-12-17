
import React, { useState } from 'react';
import { Sun, Check, Zap, Info, Smartphone, CheckCircle, TreePine, CloudRain, Edit2 } from 'lucide-react';
import { UserData } from '../types';

interface Step4Props {
  onNext: () => void;
  onBack: () => void;
  updateData: (data: Partial<UserData>) => void;
  data: UserData;
}

const PLANS = [
  { 
    id: 'anual', 
    name: 'Plano Anual', 
    duration: '1 Ano',
    discount: 18, 
    economy: 1800, 
    badge: 'Melhor Escolha',
    trees: 45,
    co2: 150
  },
  { 
    id: 'trienal', 
    name: 'Plano 3 Anos', 
    duration: '3 Anos',
    discount: 22, 
    economy: 5400, 
    badge: 'Fidelidade Plus',
    trees: 135,
    co2: 450
  },
  { 
    id: 'mensal', 
    name: 'Plano Flex', 
    duration: 'Mês a Mês',
    discount: 10, 
    economy: 1000,
    trees: 25,
    co2: 85
  }
];

export const Step4Planos: React.FC<Step4Props> = ({ onNext, onBack, updateData, data }) => {
  const [isPlanConfirmed, setIsPlanConfirmed] = useState(false);
  const selectedPlan = PLANS.find(p => p.id === data.planoId) || PLANS[0];

  const handleSelectPlan = (planId: string) => {
    updateData({ planoId: planId });
    setIsPlanConfirmed(true);
  };

  return (
    <div className="w-full max-w-xl px-4 py-4 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-visible">
      <div className="mb-8">
        <div className="flex flex-col items-start mb-10">
          <span className="bg-gray-100 text-gray-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
            Passo 4 de 6
          </span>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#00A859] transition-all duration-700 ease-out w-[66%]" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-2 tracking-tight">Escolha como deseja sua economia</h2>
        <p className="text-gray-500 text-sm font-medium">Selecione o plano que melhor se adapta ao seu consumo.</p>
      </div>

      <div className="space-y-8">
        {!isPlanConfirmed ? (
          <div className="animate-in fade-in duration-500 overflow-visible">
            {/* Carousel Section */}
            <div className="relative -mx-8 overflow-visible">
              <div 
                className="flex gap-4 overflow-x-auto pb-10 pt-4 px-8 no-scrollbar snap-x snap-mandatory"
                style={{ overflow: 'visible' }}
              >
                {PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => updateData({ planoId: plan.id })}
                    className={`flex-shrink-0 w-[260px] snap-center relative flex flex-col p-7 rounded-[32px] border-2 transition-all text-left cursor-pointer overflow-visible ${
                      data.planoId === plan.id 
                      ? 'border-[#00A859] bg-gradient-to-br from-[#00A859] to-[#008f4c] text-white shadow-xl shadow-[#00A859]/20 scale-[1.02]' 
                      : 'border-gray-50 bg-white hover:border-gray-100 shadow-sm text-[#1A1A1A]'
                    }`}
                  >
                    {/* Radial Light Effect for selected card */}
                    {data.planoId === plan.id && (
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 blur-2xl pointer-events-none" />
                    )}

                    {plan.badge && (
                      <span className={`absolute -top-3 left-7 text-[9px] font-black py-1 px-3 rounded-full uppercase tracking-widest shadow-md ${
                        data.planoId === plan.id ? 'bg-white text-[#00A859]' : 'bg-[#00A859] text-white'
                      }`}>
                        {plan.badge}
                      </span>
                    )}
                    
                    <div className="flex justify-between items-start mb-5 mt-2">
                      <div>
                        <h3 className="font-bold text-base tracking-tight">{plan.name}</h3>
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${data.planoId === plan.id ? 'text-white/70' : 'text-gray-400'}`}>
                          {plan.duration}
                        </p>
                      </div>
                      <div className={`p-2 rounded-xl ${data.planoId === plan.id ? 'bg-white/10 border border-white/20' : 'bg-gray-50'}`}>
                        <Sun size={18} className={data.planoId === plan.id ? 'text-white' : 'text-[#00A859]'} />
                      </div>
                    </div>

                    <div className="mb-6">
                      <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${data.planoId === plan.id ? 'text-white/80' : 'text-[#00A859]'}`}>
                        Economia anual
                      </p>
                      <p className="text-2xl font-black">R$ {plan.economy.toLocaleString('pt-BR')}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-lg uppercase tracking-widest ${
                          data.planoId === plan.id ? 'bg-white text-[#00A859]' : 'bg-[#00A859] text-white'
                        }`}>
                          {plan.discount}% de desconto
                        </span>
                      </div>
                    </div>

                    <div className={`space-y-3 pt-6 border-t ${data.planoId === plan.id ? 'border-white/10' : 'border-gray-50'}`}>
                      <div className="flex items-center gap-3">
                        <TreePine size={14} className={data.planoId === plan.id ? 'text-white/70' : 'text-[#00A859]'} />
                        <p className={`text-[10px] font-bold ${data.planoId === plan.id ? 'text-white/80' : 'text-gray-500'}`}>
                          {plan.trees} Árvores plantadas
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <CloudRain size={14} className={data.planoId === plan.id ? 'text-white/70' : 'text-[#00A859]'} />
                        <p className={`text-[10px] font-bold ${data.planoId === plan.id ? 'text-white/80' : 'text-gray-500'}`}>
                          {plan.co2}kg de CO₂ evitados
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPlan(plan.id);
                      }}
                      className={`mt-6 w-full py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.1em] transition-all ${
                        data.planoId === plan.id 
                        ? 'bg-white text-[#00A859] shadow-lg hover:scale-105' 
                        : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                      }`}
                    >
                      Selecionar
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Informational Section: Stacked layout */}
            <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 mt-6">
              <div className="flex flex-col gap-8">
                <div className="w-full">
                  <h4 className="font-bold text-[#1A1A1A] mb-5 flex items-center gap-2 tracking-tight">
                    <Info size={16} className="text-[#00A859]" />
                    Como vai ficar minha conta?
                  </h4>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-9 h-9 bg-[#00A859]/5 rounded-xl flex items-center justify-center text-[#00A859] shrink-0 border border-[#00A859]/10">
                        <Sun size={18} />
                      </div>
                      <div>
                        <p className="text-[12px] font-bold text-[#1A1A1A]">Energia de usina solar</p>
                        <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
                          Passe a receber também uma conta iGreen com o valor da sua energia limpa, gerada pela usina solar parceira com economia garantida.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-9 h-9 bg-[#00A859]/5 rounded-xl flex items-center justify-center text-[#00A859] shrink-0 border border-[#00A859]/10">
                        <Zap size={18} />
                      </div>
                      <div>
                        <p className="text-[12px] font-bold text-[#1A1A1A]">Sua conta será {data.distribuidora} + iGreen</p>
                        <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
                          A iGreen já está transformando a forma como sua energia limpa chega até você. Em breve, sua região contará com uma experiência unificada.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-9 h-9 bg-[#00A859]/5 rounded-xl flex items-center justify-center text-[#00A859] shrink-0 border border-[#00A859]/10">
                        <Smartphone size={18} />
                      </div>
                      <div>
                        <p className="text-[12px] font-bold text-[#1A1A1A]">Acompanhe tudo no iGreen Club</p>
                        <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
                          Gerencie suas contas de energia mês a mês e acompanhe o valor da sua economia e a diminuição do seu impacto ambiental.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="w-full bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest mb-3">Dúvidas Frequentes</p>
                  <div className="space-y-2">
                    <div className="p-2.5 bg-white rounded-lg shadow-sm text-[9px] font-bold text-gray-400 border border-gray-100 cursor-pointer hover:border-[#00A859] transition-all uppercase">
                      Possuo placas solares?
                    </div>
                    <div className="p-2.5 bg-white rounded-lg shadow-sm text-[9px] font-bold text-gray-400 border border-gray-100 cursor-pointer hover:border-[#00A859] transition-all uppercase">
                      Formas de cobrança
                    </div>
                    <div className="p-2.5 bg-white rounded-lg shadow-sm text-[9px] font-bold text-gray-400 border border-gray-100 cursor-pointer hover:border-[#00A859] transition-all uppercase">
                      Posso cancelar a qualquer momento?
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 animate-in fade-in duration-700">
              <button
                onClick={onBack}
                className="flex-1 px-6 py-4 border border-gray-200 rounded-2xl text-gray-600 font-bold hover:bg-gray-50 transition-all text-xs shadow-sm"
              >
                Voltar
              </button>
              <button
                onClick={() => handleSelectPlan(data.planoId)}
                className="flex-[2] bg-[#00A859] text-white font-black py-4 rounded-2xl hover:bg-[#008f4c] transition-all shadow-lg text-[10px] uppercase tracking-widest"
              >
                Confirmar Plano
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500 space-y-5">
            {/* Selected summary: Green gradient & radial effect */}
            <div className="bg-gradient-to-br from-[#00A859] to-[#008f4c] rounded-[32px] p-6 border border-[#00A859]/20 shadow-xl shadow-[#00A859]/10 relative overflow-visible text-white">
              {/* Radial Light Effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-12 -mt-12 blur-2xl pointer-events-none" />
              
              <div className="absolute top-0 right-0 p-5">
                <button 
                  onClick={() => setIsPlanConfirmed(false)}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all border border-white/10"
                >
                  <Edit2 size={14} />
                </button>
              </div>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center text-white border border-white/20">
                  <Sun size={22} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-white/60 uppercase tracking-widest mb-0.5">Plano escolhido</p>
                  <h3 className="text-lg font-bold">{selectedPlan.name} • <span className="text-white/90">{selectedPlan.discount}% OFF</span></h3>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-5 border-t border-white/10">
                <div>
                  <p className="text-[9px] font-black text-white/60 uppercase tracking-widest mb-1">Economia Prevista</p>
                  <p className="text-xl font-black">R$ {selectedPlan.economy.toLocaleString('pt-BR')}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black text-white/60 uppercase tracking-widest mb-1">Sustentabilidade</p>
                  <p className="text-xs font-bold flex items-center gap-1.5">
                    <TreePine size={14} className="text-white/70" /> {selectedPlan.trees} Árvores
                  </p>
                </div>
              </div>
            </div>

            {/* Compact Billing Section */}
            <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 pt-5 pb-1">
                <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest block">Forma de cobrança</label>
              </div>
              
              <div 
                onClick={() => updateData({ formaCobranca: 'unico' })}
                className={`flex items-start p-5 cursor-pointer transition-all hover:bg-gray-50 ${data.formaCobranca === 'unico' ? 'bg-[#F8FAF9]' : ''}`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 mt-0.5 transition-all ${
                  data.formaCobranca === 'unico' ? 'border-[#00A859]' : 'border-gray-200'
                }`}>
                  {data.formaCobranca === 'unico' && <div className="w-2.5 h-2.5 bg-[#00A859] rounded-full" />}
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A1A] text-sm mb-0.5">Boleto Único</h4>
                  <p className="text-[10px] text-gray-400 font-medium leading-relaxed">Pague apenas um boleto para a iGreen Energy.</p>
                </div>
              </div>

              <div className="mx-6 border-t border-gray-50" />

              <div 
                onClick={() => updateData({ formaCobranca: 'separado' })}
                className={`flex items-start p-5 cursor-pointer transition-all hover:bg-gray-50 ${data.formaCobranca === 'separado' ? 'bg-[#F8FAF9]' : ''}`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 mt-0.5 transition-all ${
                  data.formaCobranca === 'separado' ? 'border-[#00A859]' : 'border-gray-200'
                }`}>
                  {data.formaCobranca === 'separado' && <div className="w-2.5 h-2.5 bg-[#00A859] rounded-full" />}
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A1A] text-sm mb-0.5">Boleto Separado</h4>
                  <p className="text-[10px] text-gray-400 font-medium leading-relaxed">Contas da distribuidora e iGreen em separado.</p>
                </div>
              </div>
            </div>

            {/* Compact Solar Panels Question */}
            <div className="p-5 bg-gray-50 rounded-[32px] border border-gray-100">
               <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                 <div className="text-center sm:text-left">
                    <h4 className="font-bold text-[#1A1A1A] text-sm">Possui placas solares?</h4>
                    <p className="text-[9px] text-gray-300 font-bold uppercase tracking-tight">Residência ou empresa</p>
                 </div>
                 <div className="flex bg-white p-1 rounded-xl shadow-inner border border-gray-100 w-full sm:w-auto">
                    <button 
                      onClick={() => updateData({ possuiPlacaSolar: true })}
                      className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                        data.possuiPlacaSolar === true ? 'bg-[#00A859] text-white shadow-lg' : 'text-gray-300 hover:text-gray-500'
                      }`}
                    >
                      Sim
                    </button>
                    <button 
                      onClick={() => updateData({ possuiPlacaSolar: false })}
                      className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                        data.possuiPlacaSolar === false ? 'bg-[#00A859] text-white shadow-lg' : 'text-gray-300 hover:text-gray-500'
                      }`}
                    >
                      Não
                    </button>
                 </div>
               </div>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                onClick={() => setIsPlanConfirmed(false)}
                className="flex-1 px-6 py-4 border border-gray-200 rounded-2xl text-gray-500 font-bold hover:bg-gray-50 transition-all text-xs"
              >
                Voltar
              </button>
              <button
                onClick={onNext}
                disabled={data.possuiPlacaSolar === null}
                className="flex-[2] bg-[#00A859] text-white font-bold py-4 rounded-2xl hover:bg-[#008f4c] transition-all shadow-xl shadow-[#00A859]/20 text-xs uppercase tracking-widest disabled:opacity-40"
              >
                Continuar
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};
