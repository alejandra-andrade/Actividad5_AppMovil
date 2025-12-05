export interface XenoRecording {
  id: string;
  gen?: string;     
  sp?: string;      
  en?: string;      
  cnt?: string;     
  loc?: string;     
  date?: string;
  file?: string;    
  url?: string;     
  q?: string;       
}

export interface XenoResponse {
  numRecordings: string;
  recordings: XenoRecording[];
  page: number;
  numPages: number;
}