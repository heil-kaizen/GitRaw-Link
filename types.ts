export interface ConverterState {
  inputUrl: string;
  outputUrl: string;
  error: string | null;
  isCopied: boolean;
}

export enum ConvertStatus {
  IDLE = 'IDLE',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}