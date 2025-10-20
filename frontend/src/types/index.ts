export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: 'cliente' | 'funcionario' | 'admin';
  permissions?: string[];
  created_at?: string;
}
