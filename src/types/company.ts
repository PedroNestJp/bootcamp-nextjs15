export type SectionKey =
  | "info"
  | "financas"
  | "marketing"
  | "vendas"
  | "rh"
  | "crescimento"
  | "diversidade";

export type Question = {
  id: string;
  section: SectionKey;
  text: string;
  options: { id: string; label: string }[];
};

export type Answers = Record<string, string>; // questionId -> optionId

export type CompanyBasic = {
  name: string;
  cnpj: string;
  email: string;
  phone: string;
  state?: string;
  city?: string;
  employees?: string;
  revenue?: string;
  lifetime?: string;
};
