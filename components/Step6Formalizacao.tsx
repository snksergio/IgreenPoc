
import React, { useState } from 'react';
import { ShieldCheck, Upload, Smartphone, Check } from 'lucide-react';
import { UserData } from '../types';

interface Step6Props {
  onNext: () => void;
  onBack: () => void;
  updateData: (data: Partial<UserData>) => void;
  data: UserData;
}

export const Step6Formalizacao: React.FC<Step6Props> = ({ onNext, onBack, updateData, data }) => {
  const [subStep, setSubStep] = useState(1);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isUploading, setIsUploading] = useState(false);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleDocUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setSubStep(3);
    }, 2000);
  };

  return (
    <div className="w-full max-w-xl px-4 py-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10 flex flex-col items-center">
        <span className="bg-gray-100 text-gray-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
          Passo 6 de 6
        </span>
      </div>
      
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {/* Internal Sub-progress bar */}
        <div className="h-1.5 w-full bg-gray-50 flex">
          <div className={`h-full bg-[#00A859] transition-all duration-1000 ease-out ${subStep === 1 ? 'w-1/3' : subStep === 2 ? 'w-2/3' : 'w-full'}`} />
        </div>

        <div className="p-10 md:p-14">
          {subStep === 1 && (
            <div className="animate-in fade-in slide-in-from-right duration-500">
              <div className="w-14 h-14 bg-[#00A859]/10 rounded-xl flex items-center justify-center text-[#00A859] mb-8 shadow-sm">
                <ShieldCheck size={28} />
              </div>
              <h2 className="text-2xl font-black text-[#1A1A1A] mb-3 tracking-tight">Dados Complementares</h2>
              <p className="text-gray-500 text-sm font-medium mb-10 leading-relaxed">Informações adicionais para formalizar seu contrato com total segurança.</p>
              
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Data de Nascimento</label>
                  <input type="date" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00A859]/5 focus:border-[#00A859] transition-all text-[#1A1A1A] font-medium" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Nome da Mãe</label>
                  <input type="text" placeholder="Nome completo como no documento" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00A859]/5 focus:border-[#00A859] transition-all text-[#1A1A1A] font-medium placeholder-gray-300" />
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button onClick={onBack} className="flex-1 py-4 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-all text-xs uppercase tracking-widest">Voltar</button>
                  <button onClick={() => setSubStep(2)} className="flex-[2] bg-[#00A859] text-white font-bold py-4 rounded-xl hover:bg-[#008f4c] transition-all shadow-lg shadow-[#00A859]/10 text-xs uppercase tracking-widest">Próximo Passo</button>
                </div>
              </div>
            </div>
          )}

          {subStep === 2 && (
            <div className="animate-in fade-in slide-in-from-right duration-500">
              <h2 className="text-2xl font-black text-[#1A1A1A] mb-3 tracking-tight">Documento de Identidade</h2>
              <p className="text-gray-500 text-sm font-medium mb-10 leading-relaxed">Envie uma foto nítida da sua CNH ou RG original (Frente e Verso).</p>
              
              <div className="grid grid-cols-2 gap-5 mb-10">
                <div className="border-2 border-dashed border-gray-100 rounded-2xl p-8 text-center cursor-pointer hover:border-[#00A859] transition-all bg-gray-50 group shadow-inner">
                  <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-gray-400 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Upload size={18} />
                  </div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Frente</p>
                </div>
                <div className="border-2 border-dashed border-gray-100 rounded-2xl p-8 text-center cursor-pointer hover:border-[#00A859] transition-all bg-gray-50 group shadow-inner">
                  <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-gray-400 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Upload size={18} />
                  </div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Verso</p>
                </div>
              </div>

              <div className="space-y-2 mb-10">
                <div className="flex items-center gap-3 text-[10px] text-gray-400 font-black uppercase tracking-widest">
                  <Check size={14} className="text-[#00A859]" /> Retire do plástico
                </div>
                <div className="flex items-center gap-3 text-[10px] text-gray-400 font-black uppercase tracking-widest">
                  <Check size={14} className="text-[#00A859]" /> Use um fundo neutro
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => setSubStep(1)} className="flex-1 py-4 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-all text-xs uppercase tracking-widest">Voltar</button>
                <button 
                  onClick={handleDocUpload}
                  disabled={isUploading}
                  className="flex-[2] bg-[#00A859] text-white font-bold py-4 rounded-xl hover:bg-[#008f4c] transition-all shadow-lg shadow-[#00A859]/10 text-xs uppercase tracking-widest flex items-center justify-center gap-3"
                >
                  {isUploading ? "Validando..." : "Confirmar Envio"}
                </button>
              </div>
            </div>
          )}

          {subStep === 3 && (
            <div className="animate-in fade-in slide-in-from-right duration-500 text-center">
              <div className="w-16 h-16 bg-[#00A859]/5 text-[#00A859] rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <Smartphone size={32} />
              </div>
              <h2 className="text-2xl font-black text-[#1A1A1A] mb-3 tracking-tight">Assinatura Digital</h2>
              <p className="text-gray-500 text-sm font-medium mb-12 leading-relaxed px-4">Enviamos um código de segurança via WhatsApp para: <br/><span className="text-[#1A1A1A] font-bold">{data.whatsapp}</span></p>
              
              <div className="flex justify-center gap-3 mb-12">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-11 h-16 bg-gray-50 border-2 border-gray-100 rounded-xl text-center text-2xl font-black text-[#1A1A1A] focus:outline-none focus:border-[#00A859] focus:ring-4 focus:ring-[#00A859]/5 transition-all shadow-inner"
                  />
                ))}
              </div>

              <button 
                onClick={onNext}
                className="w-full bg-[#00A859] text-white font-black py-5 rounded-xl hover:bg-[#008f4c] transition-all shadow-xl text-xs uppercase tracking-[0.2em]"
              >
                Finalizar Contratação
              </button>

              <button className="mt-8 text-[10px] font-black text-[#00A859] hover:underline uppercase tracking-widest">Não recebeu? Reenviar código</button>
              
              <p className="mt-14 text-[9px] text-gray-300 font-bold leading-relaxed max-w-xs mx-auto uppercase tracking-tighter">
                Ao clicar em finalizar, você declara ter lido e aceito todos os termos contratuais de adesão à rede iGreen Energy.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
