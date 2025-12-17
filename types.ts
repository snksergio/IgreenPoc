
export type StepType = 'landing' | 'step1' | 'step2' | 'step3' | 'step4' | 'step5' | 'step6' | 'success';

export interface UserData {
  tipoPessoa: 'PF' | 'PJ';
  nome: string;
  whatsapp: string;
  email: string;
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
  distribuidora: string;
  planoId: string;
  consumoMedio: number;
  formaCobranca: 'unico' | 'separado';
  possuiPlacaSolar: boolean | null;
}
