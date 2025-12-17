
import React from 'react';
import { FileText, UserSquare2 } from 'lucide-react';
import { UserData } from '../types';

interface Step1Props {
  onNext: () => void;
  onBack: () => void;
  updateData: (data: Partial<UserData>) => void;
  data: UserData;
}

export const Step1Identificacao: React.FC<Step1Props> = ({ onNext, onBack, updateData, data }) => {
  return (
    <div className="w-full max-w-xl px-4 py-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10">
        <div className="flex flex-col items-start mb-10">
          <span className="bg-gray-100 text-gray-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
            Passo 1 de 6
          </span>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#00A859] transition-all duration-700 ease-out w-[20%]" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-3 tracking-tight">Cadastro em 2 minutos!</h2>
        <p className="text-gray-500 text-sm font-medium">Simples, fácil e seguro. Informe os seus dados para começar a economizar.</p>
      </div>

      <div className="space-y-8">
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-4">Titularidade da conta</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => updateData({ tipoPessoa: 'PF' })}
              className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${
                data.tipoPessoa === 'PF' 
                ? 'border-[#00A859] bg-[#00A859]/5' 
                : 'border-gray-100 bg-white hover:border-gray-200 shadow-sm'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${data.tipoPessoa === 'PF' ? 'bg-[#00A859] text-white' : 'bg-gray-50 text-gray-400'}`}>
                👤
              </div>
              <span className={`text-sm font-bold ${data.tipoPessoa === 'PF' ? 'text-[#1A1A1A]' : 'text-gray-400'}`}>Pessoa Física</span>
            </button>
            <button
              onClick={() => updateData({ tipoPessoa: 'PJ' })}
              className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${
                data.tipoPessoa === 'PJ' 
                ? 'border-[#00A859] bg-[#00A859]/5' 
                : 'border-gray-100 bg-white hover:border-gray-200 shadow-sm'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${data.tipoPessoa === 'PJ' ? 'bg-[#00A859] text-white' : 'bg-gray-50 text-gray-400'}`}>
                🏢
              </div>
              <span className={`text-sm font-bold ${data.tipoPessoa === 'PJ' ? 'text-[#1A1A1A]' : 'text-gray-400'}`}>Pessoa Jurídica</span>
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Nome Completo</label>
            <input
              type="text"
              placeholder="Ex: João da Silva"
              value={data.nome}
              onChange={(e) => updateData({ nome: e.target.value })}
              className="w-full px-5 py-4 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00A859]/5 focus:border-[#00A859] transition-all text-[#1A1A1A] placeholder-gray-300 shadow-sm font-medium"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">WhatsApp</label>
              <input
                type="tel"
                placeholder="(00) 00000-0000"
                value={data.whatsapp}
                onChange={(e) => updateData({ whatsapp: e.target.value })}
                className="w-full px-5 py-4 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00A859]/5 focus:border-[#00A859] transition-all text-[#1A1A1A] placeholder-gray-300 shadow-sm font-medium"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">E-mail</label>
              <input
                type="email"
                placeholder="contato@exemplo.com"
                value={data.email}
                onChange={(e) => updateData({ email: e.target.value })}
                className="w-full px-5 py-4 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00A859]/5 focus:border-[#00A859] transition-all text-[#1A1A1A] placeholder-gray-300 shadow-sm font-medium"
              />
            </div>
          </div>
        </div>

        {/* Preparation Section: Unified card layout */}
        <div className="bg-gray-50 rounded-[32px] p-6 border border-gray-100 mt-4">
          <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.15em] mb-4">Prepare-se para os próximos passos:</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all hover:border-[#00A859]/20">
              <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-[#00A859] shadow-inner">
                <FileText size={16} />
              </div>
              <p className="text-[10px] font-bold text-gray-500 leading-tight">Sua última <br/>conta de luz</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all hover:border-[#00A859]/20">
              <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-[#00A859] shadow-inner">
                <UserSquare2 size={16} />
              </div>
              <p className="text-[10px] font-bold text-gray-500 leading-tight">Documento com <br/>foto (RG/CNH)</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            onClick={onBack}
            className="flex-1 px-8 py-4 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-all text-sm"
          >
            Voltar
          </button>
          <button
            onClick={onNext}
            disabled={!data.nome || !data.whatsapp || !data.email}
            className="flex-[2] bg-[#00A859] text-white font-bold py-4 rounded-xl hover:bg-[#008f4c] transition-all shadow-md shadow-[#00A859]/10 text-sm disabled:opacity-40 disabled:grayscale"
          >
            Continuar para localização
          </button>
        </div>
      </div>
    </div>
  );
};
