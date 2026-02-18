export interface LeadFormData {
  name: string;
  company: string;
  email: string;
  clients_count: number;
  message?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}
