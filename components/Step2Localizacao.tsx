
import React, { useState } from 'react';
import { MapPin, CheckCircle2, Loader2 } from 'lucide-react';
import { UserData } from '../types';

interface Step2Props {
  onNext: () => void;
  onBack: () => void;
  updateData: (data: Partial<UserData>) => void;
  data: UserData;
}

export const Step2Localizacao: React.FC<Step2Props> = ({ onNext, onBack, updateData, data }) => {
  const [loading, setLoading] = useState(false);
  const [isValidated, setIsValidated] = useState(false);

  const handleCepSearch = async (cep: string) => {
    updateData({ cep });
    if (cep.length === 8) {
      setLoading(true);
      setTimeout(() => {
        updateData({
          logradouro: 'Avenida Paulista',
          bairro: 'Bela Vista',
          cidade: 'São Paulo',
          uf: 'SP',
          distribuidora: 'Enel SP'
        });
        setLoading(false);
        setIsValidated(true);
      }, 1000);
    }
  };

  const formatCep = (cep: string) => {
    if (!cep) return '';
    return cep.replace(/(\d{5})(\d{3})/, '$1-$2');
  };

  return (
    <div className="w-full max-w-xl px-4 py-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10">
        <div className="flex flex-col items-start mb-10">
          <span className="bg-gray-100 text-gray-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
            Passo 2 de 6
          </span>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#00A859] transition-all duration-700 ease-out w-[40%]" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-3 tracking-tight">Local ou região da sua instalação</h2>
        <p className="text-gray-500 text-sm font-medium">Validamos a cobertura e as distribuidoras disponíveis em sua região.</p>
      </div>

      <div className="space-y-8">
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">CEP da Instalação</label>
          <div className="relative">
            <input
              type="text"
              placeholder="00000-000"
              maxLength={8}
              value={data.cep}
              onChange={(e) => handleCepSearch(e.target.value)}
              className="w-full px-5 py-4 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00A859]/5 focus:border-[#00A859] transition-all text-[#1A1A1A] placeholder-gray-300 shadow-sm font-medium pr-12"
            />
            {loading ? (
              <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 text-[#00A859] animate-spin" size={20} />
            ) : (
              <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-200" size={20} />
            )}
          </div>
          <button className="text-[11px] text-[#00A859] font-bold mt-3 hover:underline tracking-tight uppercase">Usar minha localização atual</button>
        </div>

        {isValidated && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="border border-[#00A859]/10 rounded-xl mb-8 shadow-sm overflow-hidden">
              <div className="bg-[#EBF5F0] p-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#00A859] text-white rounded-lg flex items-center justify-center">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h3 className="text-[13px] font-bold text-[#1A1A1A]">Boa notícia! Atendemos sua região</h3>
                    <p className="text-[11px] text-gray-400 font-medium">Distribuidora: <span className="text-[#00A859]">{data.distribuidora}</span></p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 border-t border-gray-100">
                <div className="text-gray-600 font-medium text-[12px]">
                  <p className="text-[14px] text-[#1A1A1A] font-bold">{data.logradouro}</p>
                  <p>{data.bairro}</p>
                  <p>{data.cidade}/{data.uf} - {formatCep(data.cep)}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Número</label>
                <input
                  type="text"
                  placeholder="Ex: 241"
                  value={data.numero}
                  onChange={(e) => updateData({ numero: e.target.value })}
                  className="w-full px-5 py-4 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00A859]/5 focus:border-[#00A859] transition-all text-[#1A1A1A] placeholder-gray-300 shadow-sm font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Complemento</label>
                <input
                  type="text"
                  placeholder="Apto, Bloco..."
                  value={data.complemento}
                  onChange={(e) => updateData({ complemento: e.target.value })}
                  className="w-full px-5 py-4 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00A859]/5 focus:border-[#00A859] transition-all text-[#1A1A1A] placeholder-gray-300 shadow-sm font-medium"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <button
            onClick={onBack}
            className="flex-1 px-8 py-4 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-all text-sm"
          >
            Voltar
          </button>
          <button
            onClick={onNext}
            disabled={!isValidated || !data.numero}
            className="flex-[2] bg-[#00A859] text-white font-bold py-4 rounded-xl hover:bg-[#008f4c] transition-all shadow-md shadow-[#00A859]/10 text-sm disabled:opacity-40"
          >
            Avançar para fatura
          </button>
        </div>
      </div>
    </div>
  );
};
