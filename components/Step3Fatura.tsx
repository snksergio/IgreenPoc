
import React, { useState } from 'react';
import { Upload, FileText, Lock, CheckCircle2, X, Plus, Check, Info } from 'lucide-react';
import { UserData } from '../types';

interface Step3Props {
  onNext: () => void;
  onBack: () => void;
  updateData: (data: Partial<UserData>) => void;
  data: UserData;
}

export const Step3Fatura: React.FC<Step3Props> = ({ onNext, onBack, updateData, data }) => {
  const [file, setFile] = useState<File | null>(null);
  const [hasPassword, setHasPassword] = useState(false);
  const [pdfPassword, setPdfPassword] = useState('');
  const [hasDebts, setHasDebts] = useState<boolean | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl px-4 py-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10">
        <div className="flex flex-col items-start mb-10">
          <span className="bg-gray-100 text-gray-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
            Passo 3 de 6
          </span>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#00A859] transition-all duration-700 ease-out w-[60%]" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-3 tracking-tight">Envie sua última conta de luz</h2>
        <p className="text-gray-500 text-sm font-medium">Anexar sua fatura é o passo mais importante para que nosso sistema analise sua economia.</p>
      </div>

      <div className="space-y-6">
        <div className="group relative border-2 border-dashed border-gray-100 hover:border-[#00A859] rounded-2xl p-12 transition-all text-center bg-[#FDFDFD] hover:bg-white shadow-sm">
          {!file ? (
            <>
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleFileChange}
                accept=".pdf,image/*"
              />
              <div className="w-14 h-14 bg-gray-50 rounded-xl shadow-sm flex items-center justify-center text-[#00A859] mx-auto mb-5 group-hover:scale-110 transition-transform">
                <Upload size={24} />
              </div>
              <h3 className="text-base font-bold text-[#1A1A1A] mb-1">Fazer upload da conta</h3>
              <p className="text-[11px] text-gray-400 font-medium tracking-tight">Formatos aceitos: PDF ou Imagem</p>
            </>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-[#00A859]/10 rounded-xl flex items-center justify-center text-[#00A859] mb-4">
                <FileText size={24} />
              </div>
              <p className="text-sm font-bold text-[#1A1A1A] mb-1">{file.name}</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{(file.size / 1024 / 1024).toFixed(2)} MB • Carregado</p>
              <button 
                onClick={() => setFile(null)}
                className="mt-6 text-[10px] font-bold text-red-500 hover:underline flex items-center gap-1 uppercase tracking-wider"
              >
                <X size={12} /> Remover arquivo
              </button>
            </div>
          )}
        </div>

        {/* Tips Balloon - only visible when no file is attached */}
        {!file && (
          <div className="bg-gray-100 border border-gray-200 rounded-2xl p-5 flex gap-4 items-start shadow-sm animate-in fade-in duration-300">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-[#00A859] shrink-0 shadow-sm">
              <Info size={18} />
            </div>
            <div className="space-y-2">
              <h4 className="text-[12px] font-bold text-[#1A1A1A] uppercase tracking-wider">Dicas para um envio rápido:</h4>
              <ul className="text-[11px] text-gray-600 font-medium space-y-1 list-disc pl-3">
                <li>Certifique-se que os dados da conta estão bem legíveis.</li>
                <li>O arquivo deve conter a conta completa (frente e verso se houver).</li>
                <li>Fotos devem ser tiradas em local bem iluminado.</li>
                <li>Se for PDF original do site da distribuidora, a análise é instantânea.</li>
              </ul>
            </div>
          </div>
        )}

        {file && (
          <div className="animate-in fade-in duration-500 space-y-6">
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 shadow-sm">
               <div className="flex items-center gap-3">
                  <div className="relative flex items-center cursor-pointer" onClick={() => setHasPassword(!hasPassword)}>
                    <div className={`w-5 h-5 rounded border transition-all flex items-center justify-center ${
                      hasPassword 
                      ? 'bg-[#00A859] border-[#00A859]' 
                      : 'bg-white border-gray-200'
                    }`}>
                      {hasPassword && <Check size={12} className="text-white" />}
                    </div>
                  </div>
                  <label htmlFor="hasPass" className="text-sm font-semibold text-gray-700 cursor-pointer select-none" onClick={() => setHasPassword(!hasPassword)}>
                    O arquivo PDF possui senha?
                  </label>
               </div>

                {hasPassword && (
                  <div className="mt-4 relative animate-in slide-in-from-top-2 duration-300">
                    <input
                      type="password"
                      placeholder="Digite a senha aqui"
                      value={pdfPassword}
                      onChange={(e) => setPdfPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A859]/10 focus:border-[#00A859] transition-all text-sm font-medium text-[#1A1A1A] shadow-inner"
                    />
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                  </div>
                )}
            </div>

            <div className="p-6 border border-gray-100 bg-white rounded-xl shadow-sm">
              <h4 className="text-sm font-bold text-[#1A1A1A] mb-4">Possui débitos em aberto?</h4>
              
              <div className="grid grid-cols-2 gap-3 mb-4">
                 <button 
                  onClick={() => setHasDebts(true)}
                  className={`flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-xs transition-all border-2 ${hasDebts === true ? 'border-[#00A859] bg-[#00A859]/5 text-[#00A859]' : 'border-gray-50 bg-gray-50 text-gray-400'}`}
                >
                  {hasDebts === true && <CheckCircle2 size={14} />}
                  Sim, possuo
                </button>
                <button 
                  onClick={() => setHasDebts(false)}
                  className={`flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-xs transition-all border-2 ${hasDebts === false ? 'border-[#00A859] bg-[#00A859]/5 text-[#00A859]' : 'border-gray-50 bg-gray-50 text-gray-400'}`}
                >
                  {hasDebts === false && <CheckCircle2 size={14} />}
                  Não
                </button>
              </div>

              {hasDebts === true && (
                <div className="mt-4 p-4 border border-dashed border-gray-200 rounded-lg text-center cursor-pointer hover:bg-gray-50 transition-colors animate-in fade-in slide-in-from-top-2 duration-300">
                  <span className="text-[11px] font-bold text-[#00A859] flex items-center justify-center gap-2 uppercase tracking-tight">
                    <Plus size={14} /> Anexar comprovante de débitos
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex gap-4 pt-6">
          <button
            onClick={onBack}
            className="flex-1 px-8 py-4 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-all text-sm shadow-sm"
          >
            Voltar
          </button>
          <button
            onClick={onNext}
            disabled={!file}
            className="flex-[2] bg-[#00A859] text-white font-bold py-4 rounded-xl hover:bg-[#008f4c] transition-all shadow-md shadow-[#00A859]/10 text-sm disabled:opacity-40"
          >
            Continuar para planos
          </button>
        </div>
      </div>
    </div>
  );
};
