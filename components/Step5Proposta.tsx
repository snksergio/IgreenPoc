
import React, { useState } from 'react';
import { Download, FileCheck, CheckCircle2, Edit2, Sun, TreePine, Check } from 'lucide-react';
import { UserData } from '../types';

interface Step5Props {
  onNext: () => void;
  onBack: () => void;
  updateData: (data: Partial<UserData>) => void;
  data: UserData;
}

export const Step5Proposta: React.FC<Step5Props> = ({ onNext, onBack, updateData, data }) => {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="w-full max-w-4xl px-4 py-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10 max-w-xl text-left">
        <div className="flex flex-col items-start mb-10">
          <span className="bg-gray-100 text-gray-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
            Passo 5 de 6
          </span>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-xl">
            <div className="h-full bg-[#00A859] transition-all duration-700 ease-out w-[85%]" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-3 tracking-tight">Sua Proposta iGreen</h2>
        <p className="text-gray-500 text-sm font-medium">Tudo pronto! Preparamos sua oferta personalizada com os melhores benefícios.</p>
      </div>

      <div className="flex flex-col gap-8 items-start">
        {/* Contract Preview: Stacked vertically */}
        <div className="w-full lg:max-w-[500px] bg-gradient-to-br from-[#00A859] to-[#008f4c] rounded-[32px] shadow-2xl overflow-hidden border border-[#00A859]/20 animate-in zoom-in-95 duration-700 relative text-white">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl pointer-events-none" />
          
          <div className="p-8">
            <div className="flex justify-between items-start mb-10">
              <div>
                <p className="text-[9px] uppercase font-black tracking-widest opacity-60 mb-0.5">Proposta Nº</p>
                <p className="text-xl font-black italic">4817/2024</p>
              </div>
              <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center font-black italic border border-white/10 shadow-sm">iG</div>
            </div>
            
            <div className="mb-8">
              <h3 className="text-3xl font-black mb-2 leading-tight tracking-tighter">Prepare-se para <br/>Economizar.</h3>
              <p className="text-[9px] opacity-70 font-bold uppercase tracking-widest">Sem obras • Sem custos • 100% Digital</p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-gray-900 flex justify-between items-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-5">
                <Sun size={64} className="text-[#00A859]" />
              </div>
              <div className="relative z-10">
                <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-0.5">Desconto iGreen</p>
                <p className="text-4xl font-black text-[#00A859]">25%</p>
              </div>
              <div className="text-right relative z-10">
                <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-0.5">Consumo Médio</p>
                <p className="text-xl font-black text-[#1A1A1A]">{data.consumoMedio} <span className="text-[10px] font-bold text-gray-400">kWh</span></p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-8 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[9px] font-black text-white/50 uppercase tracking-widest mb-1">Conta Atual</p>
                <p className="text-lg font-black text-white/90">R$ {data.consumoMedio.toLocaleString('pt-BR')}</p>
              </div>
              <div className="p-4 bg-white/10 rounded-2xl border border-white/20">
                <p className="text-[9px] font-black text-white/70 uppercase tracking-widest mb-1">Nova Conta</p>
                <p className="text-lg font-black text-white">R$ {(data.consumoMedio * 0.75).toLocaleString('pt-BR')}</p>
              </div>
            </div>

            <div className="p-5 bg-[#1A1A1A]/30 text-white rounded-2xl flex justify-between items-center border border-white/5">
              <p className="text-[9px] font-bold uppercase tracking-widest opacity-60">Economia Anual</p>
              <p className="text-xl font-black text-white">R$ {(data.consumoMedio * 12 * 0.25).toLocaleString('pt-BR')}</p>
            </div>

            <div className="text-[8px] text-white/40 leading-relaxed uppercase tracking-widest text-center font-black">
              Proposta válida até 31/12/2024
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="w-full lg:max-w-[500px] space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-[#1A1A1A] mb-5 flex items-center gap-2 text-xs tracking-tight">
              <FileCheck size={16} className="text-[#00A859]" />
              Condições iGreen
            </h4>
            <ul className="space-y-3 text-[10px] text-gray-500 font-bold uppercase tracking-tight">
              <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-[#00A859]" /> Zero Fidelidade</li>
              <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-[#00A859]" /> Sem taxa de adesão</li>
              <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-[#00A859]" /> 100% Energia Limpa</li>
            </ul>
          </div>

          <button className="w-full flex items-center justify-center gap-2 py-3.5 border border-gray-200 rounded-xl text-gray-500 font-bold hover:bg-gray-50 transition-all text-[10px] uppercase tracking-widest shadow-sm">
            <Download size={14} />
            Baixar PDF da proposta
          </button>

          <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
             <div className="flex items-start gap-3">
                <div 
                  className="relative flex items-center cursor-pointer mt-0.5" 
                  onClick={() => setAgreed(!agreed)}
                >
                  <div className={`w-5 h-5 rounded border transition-all flex items-center justify-center ${
                    agreed 
                    ? 'bg-[#00A859] border-[#00A859]' 
                    : 'bg-white border-gray-200 shadow-inner'
                  }`}>
                    {agreed && <Check size={12} className="text-white" />}
                  </div>
                </div>
                <label 
                  htmlFor="agree" 
                  className="text-[10px] text-gray-500 font-bold leading-relaxed cursor-pointer select-none"
                  onClick={() => setAgreed(!agreed)}
                >
                  Li e concordo com os Termos de Adesão e Condições Comerciais da iGreen Energy.
                </label>
             </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={onNext}
              disabled={!agreed}
              className="w-full bg-[#00A859] text-white font-black py-4.5 rounded-xl hover:bg-[#008f4c] transition-all shadow-lg shadow-[#00A859]/20 text-xs uppercase tracking-widest disabled:opacity-40"
              style={{ paddingBlock: '1.125rem' }}
            >
              Aceitar e Contratar
            </button>
            <button
              onClick={onBack}
              className="w-full py-3 text-[10px] font-black text-gray-300 hover:text-gray-500 transition-all uppercase tracking-widest"
            >
              Ajustar Meus Dados
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
