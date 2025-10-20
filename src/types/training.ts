export interface Training {
  ENCARREGADO: string;
  "DATA PREVISTA DE TREINAMENTO": string;
  "DATA REAL DO TREINAMENTO": string;
  INSTRUTOR: string;
  PARCEIRA: string;
  "TREINADO VIA WEB": string;
  "TREINADO VIA MOBILE": string;
  "MOTIVO DO NÃO TREINAMENTO": string;
}

export interface ApiResponse {
  status: string;
  total: number;
  dados: Training[];
}
