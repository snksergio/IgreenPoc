
import React, { useState, useCallback } from 'react';
import { Landing } from './components/Landing';
import { Step1Identificacao } from './components/Step1Identificacao';
import { Step2Localizacao } from './components/Step2Localizacao';
import { Step3Fatura } from './components/Step3Fatura';
import { Step4Planos } from './components/Step4Planos';
import { Step5Proposta } from './components/Step5Proposta';
import { Step6Formalizacao } from './components/Step6Formalizacao';
import { Success } from './components/Success';
import { StepType, UserData } from './types';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<StepType>('landing');
  const [userData, setUserData] = useState<UserData>({
    tipoPessoa: 'PF',
    nome: '',
    whatsapp: '',
    email: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: '',
    distribuidora: '',
    planoId: 'anual',
    consumoMedio: 400,
    formaCobranca: 'unico',
    possuiPlacaSolar: null
  });

  const nextStep = useCallback((step: StepType) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(step);
  }, []);

  const goBack = useCallback(() => {
    const steps: StepType[] = ['landing', 'step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'success'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  }, [currentStep]);

  const updateUserData = useCallback((data: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...data }));
  }, []);

  // Determinar o max-width do container para alinhar o header
  const containerWidth = (currentStep === 'landing' || currentStep === 'step5') ? 'max-w-4xl' : 'max-w-xl';

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col items-center">
      {/* Header aligned with form container */}
      <header className={`w-full ${containerWidth} px-4 py-8 flex justify-between items-center transition-all duration-500`}>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#00A859] rounded-lg flex items-center justify-center text-white font-bold italic shadow-sm">iG</div>
          <span className="text-xl font-bold text-[#1A1A1A]">iGreen <span className="text-[#00A859]">Energy</span></span>
        </div>
      </header>

      <main className="w-full flex-grow flex flex-col items-center pb-12">
        {currentStep === 'landing' && (
          <Landing onNext={() => nextStep('step1')} updateData={updateUserData} data={userData} />
        )}
        {currentStep === 'step1' && (
          <Step1Identificacao onNext={() => nextStep('step2')} onBack={goBack} updateData={updateUserData} data={userData} />
        )}
        {currentStep === 'step2' && (
          <Step2Localizacao onNext={() => nextStep('step3')} onBack={goBack} updateData={updateUserData} data={userData} />
        )}
        {currentStep === 'step3' && (
          <Step3Fatura onNext={() => nextStep('step4')} onBack={goBack} updateData={updateUserData} data={userData} />
        )}
        {currentStep === 'step4' && (
          <Step4Planos onNext={() => nextStep('step5')} onBack={goBack} updateData={updateUserData} data={userData} />
        )}
        {currentStep === 'step5' && (
          <Step5Proposta onNext={() => nextStep('step6')} onBack={goBack} updateData={updateUserData} data={userData} />
        )}
        {currentStep === 'step6' && (
          <Step6Formalizacao onNext={() => nextStep('success')} onBack={goBack} updateData={updateUserData} data={userData} />
        )}
        {currentStep === 'success' && (
          <Success />
        )}
      </main>

      <footer className="w-full max-w-4xl p-8 text-center text-gray-400 text-[10px] uppercase tracking-widest font-medium">
        © 2024 iGreen Energy. Segurança e transparência em cada quilowatt.
      </footer>
    </div>
  );
};

export default App;
