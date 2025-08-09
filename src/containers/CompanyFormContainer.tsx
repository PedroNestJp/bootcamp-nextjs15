"use client";

import React, { useMemo, useState } from "react";
import { Answers, CompanyBasic, Question, SectionKey } from "@/types/company";

export const orderedSections: SectionKey[] = [
  "info",
  "financas",
  "marketing",
  "vendas",
  "rh",
  "crescimento",
  "diversidade",
];

const q: Question[] = [
  // Financas
  {
    id: "fin_1",
    section: "financas",
    text: "Suas vendas deste mes foram melhores que o mes passado?",
    options: [
      { id: "nao", label: "Nao" },
      { id: "mais_ou_menos", label: "Mais ou Menos" },
      { id: "sim", label: "Sim" },
    ],
  },
  {
    id: "fin_2",
    section: "financas",
    text: "Com que frequencia voce anota suas vendas?",
    options: [
      { id: "todo_dia", label: "Todo Dia" },
      { id: "nao_anoto", label: "Nao anoto guardo na cabeca" },
      { id: "fim_mes", label: "No fim do mes" },
      { id: "toda_semana", label: "Toda semana" },
    ],
  },
  {
    id: "fin_3",
    section: "financas",
    text: "Onde voce anota suas vendas e custos?",
    options: [
      { id: "caderno", label: "Caderno ou agenda" },
      { id: "nao_anoto_local", label: "Nao anoto" },
      { id: "app", label: "App no celular" },
      { id: "planilha", label: "Planilha ou sistema no computador" },
    ],
  },

  // Marketing
  {
    id: "mkt_1",
    section: "marketing",
    text: "Voce tem canais de aquisicao definidos?",
    options: [
      { id: "sim", label: "Sim" },
      { id: "nao", label: "Nao" },
      { id: "parcial", label: "Em parte" },
    ],
  },

  // Vendas
  {
    id: "ven_1",
    section: "vendas",
    text: "Voce costuma pedir avaliacao dos clientes?",
    options: [
      { id: "sempre", label: "Sempre" },
      { id: "as_vezes", label: "As vezes" },
      { id: "nunca", label: "Nunca" },
    ],
  },
  {
    id: "ven_2",
    section: "vendas",
    text: "Voce tem produtos ou servicos que vendem muito mais que os outros?",
    options: [
      { id: "sim", label: "Sim" },
      { id: "nao", label: "Nao" },
      { id: "nao_sei", label: "Nao sei" },
    ],
  },

  // RH
  {
    id: "rh_1",
    section: "rh",
    text: "Seu time possui funcoes claras?",
    options: [
      { id: "sim", label: "Sim" },
      { id: "nao", label: "Nao" },
      { id: "parcial", label: "Em parte" },
    ],
  },

  // Crescimento
  {
    id: "cres_1",
    section: "crescimento",
    text: "Voce acompanha taxa de crescimento mensal?",
    options: [
      { id: "sim", label: "Sim" },
      { id: "nao", label: "Nao" },
    ],
  },

  // Diversidade
  {
    id: "div_1",
    section: "diversidade",
    text: "Existem praticas de inclusao ativas?",
    options: [
      { id: "sim", label: "Sim" },
      { id: "nao", label: "Nao" },
      { id: "planejando", label: "Em planejamento" },
    ],
  },
];

type Props = {
  children: (p: {
    basic: CompanyBasic;
    setBasic: React.Dispatch<React.SetStateAction<CompanyBasic>>;
    currentSection: SectionKey;
    setCurrentSection: (s: SectionKey) => void;
    questions: Question[];
    currentQuestions: Question[];
    answers: Answers;
    selectAnswer: (qid: string, optId: string) => void;
    stepIndex: number;
    stepCount: number;
    percent: number;
    goNext: () => void;
    goPrev: () => void;
  }) => React.ReactNode;
};

export function CompanyFormContainer({ children }: Props) {
  const [basic, setBasic] = useState<CompanyBasic>({
    name: "",
    cnpj: "",
    email: "",
    phone: "",
  });

  const [currentSection, setCurrentSection] = useState<SectionKey>("info");
  const [answers, setAnswers] = useState<Answers>({});

  const questions = q;

  const sectionCounts = useMemo(() => {
    const map = new Map<SectionKey, number>();
    orderedSections.forEach((s) => map.set(s, 0));
    questions.forEach((qq) =>
      map.set(qq.section, (map.get(qq.section) ?? 0) + 1)
    );
    return map;
  }, []);

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const percent =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  const stepIndex = orderedSections.indexOf(currentSection);
  const stepCount = orderedSections.length;

  const currentQuestions = useMemo(
    () => questions.filter((q) => q.section === currentSection),
    [questions, currentSection]
  );

  const selectAnswer = (qid: string, optId: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: optId }));
  };

  const goNext = () => {
    const next = Math.min(stepIndex + 1, stepCount - 1);
    setCurrentSection(orderedSections[next]);
  };

  const goPrev = () => {
    const prev = Math.max(stepIndex - 1, 0);
    setCurrentSection(orderedSections[prev]);
  };

  return (
    <>
      {children({
        basic,
        setBasic,
        currentSection,
        setCurrentSection,
        questions,
        currentQuestions,
        answers,
        selectAnswer,
        stepIndex,
        stepCount,
        percent,
        goNext,
        goPrev,
      })}
    </>
  );
}
