import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { SectionHeader } from "@/components/SectionHeader";
import { ProgressChip } from "@/components/ProgressChip";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { AnswerPill } from "@/components/AnswerPill";
import {
  CompanyFormContainer,
  orderedSections,
} from "@/containers/CompanyFormContainer";
import { SectionKey } from "@/types/company";

const titles: Record<SectionKey, string> = {
  info: "Informacoes da Empresa",
  financas: "Financas",
  marketing: "Marketing",
  vendas: "Vendas",
  rh: "Equipe e Atividade",
  crescimento: "Crescimento",
  diversidade: "Diversidade",
};

const subtitles: Partial<Record<SectionKey, string>> = {
  info: "Para iniciar preencha as informacoes.",
  financas: "Perguntas sobre receitas despesas e lucros.",
  marketing: "Perguntas sobre estrategia e aquisicao.",
  vendas: "Perguntas sobre funil e conversao.",
  rh: "Perguntas sobre time e rotina.",
  crescimento: "Perguntas sobre metas e evolucao.",
  diversidade: "Perguntas sobre praticas de inclusao.",
};

export default function IndexPage() {
  return (
    <CompanyFormContainer>
      {({
        basic,
        setBasic,
        currentSection,
        setCurrentSection,
        currentQuestions,
        answers,
        selectAnswer,
        stepIndex,
        stepCount,
        percent,
        goNext,
        goPrev,
      }) => {
        const items = [
          {
            id: "info",
            label: "Informacoes da Empresa",
            desc: "Dados basicos",
          },
          { id: "financas", label: "Financas", desc: "Receitas e despesas" },
          { id: "marketing", label: "Marketing", desc: "Canais e captacao" },
          { id: "vendas", label: "Vendas", desc: "Processo e conversao" },
          { id: "rh", label: "Equipe e Atividade", desc: "Time e rotina" },
          { id: "crescimento", label: "Crescimento", desc: "Metas e evolucao" },
          {
            id: "diversidade",
            label: "Diversidade",
            desc: "Praticas de inclusao",
          },
          { id: "resultado", label: "Resultado", desc: "Resumo final" },
        ];

        const stepText = `Etapa ${stepIndex + 1} de ${stepCount}`;

        return (
          <div
            style={{
              maxWidth: 1280,
              margin: "24px auto",
              padding: "0 20px",
              display: "grid",
              gridTemplateColumns: "320px 1fr",
              gap: 24,
            }}
          >
            <Sidebar
              logoSrc="/logo-gobeesiness.svg" // se não tiver o arquivo, remova a prop
              items={[
                {
                  id: "info",
                  label: "Informações da Empresa",
                  desc: "Dados básicos",
                  status: "done",
                },
                {
                  id: "financas",
                  label: "Finanças",
                  desc: "Nesta etapa você responderá a perguntas relacionadas às finanças da sua empresa.",
                  status: currentSection === "financas" ? "active" : "done",
                },
                {
                  id: "marketing",
                  label: "Marketing",
                  desc: "Canais e captação.",
                  status: currentSection === "marketing" ? "active" : "idle",
                },
                {
                  id: "vendas",
                  label: "Vendas",
                  desc: "Estratégia e conversão.",
                  status: currentSection === "vendas" ? "active" : "idle",
                },
                {
                  id: "rh",
                  label: "Equipe e Atividade",
                  desc: "Time e rotina.",
                  status: currentSection === "rh" ? "active" : "idle",
                },
                {
                  id: "crescimento",
                  label: "Crescimento",
                  desc: "Planos e metas.",
                  status: currentSection === "crescimento" ? "active" : "idle",
                },
                {
                  id: "diversidade",
                  label: "Diversidade",
                  desc: "Inclusão e práticas.",
                  status: currentSection === "diversidade" ? "active" : "idle",
                },
                {
                  id: "resultado",
                  label: "Resultado",
                  desc: "Resumo final",
                  status: "idle",
                },
              ]}
              current={currentSection}
              onSelect={(id) => {
                if (id === "resultado") return;
                setCurrentSection(id as SectionKey);
              }}
            />

            <main style={{ display: "grid", gap: 24 }}>
              <SectionHeader
                heading={titles[currentSection]}
                subtitle={subtitles[currentSection]}
                stepText={stepText}
                rightChip={<ProgressChip percent={percent} />}
              />

              {currentSection === "info" ? (
                <section style={{ display: "grid", gap: 24 }}>
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    style={{ display: "grid", gap: 16, maxWidth: 820 }}
                  >
                    <div style={{ display: "grid", gap: 8 }}>
                      <Label htmlFor="name" requiredMark>
                        Nome da Empresa
                      </Label>
                      <Input
                        id="name"
                        placeholder="Nome da Empresa"
                        value={basic.name}
                        onChange={(e) =>
                          setBasic((v) => ({ ...v, name: e.target.value }))
                        }
                      />
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gap: 16,
                        gridTemplateColumns: "1fr 1fr",
                      }}
                    >
                      <div style={{ display: "grid", gap: 8 }}>
                        <Label htmlFor="estado" requiredMark>
                          Estado
                        </Label>
                        <Select
                          id="estado"
                          value={basic.state ?? ""}
                          onChange={(e) =>
                            setBasic((v) => ({ ...v, state: e.target.value }))
                          }
                          options={[
                            { label: "Selecione", value: "" },
                            { label: "PB", value: "PB" },
                            { label: "PE", value: "PE" },
                            { label: "RN", value: "RN" },
                          ]}
                        />
                      </div>

                      <div style={{ display: "grid", gap: 8 }}>
                        <Label htmlFor="cidade" requiredMark>
                          Cidade
                        </Label>
                        <Select
                          id="cidade"
                          value={basic.city ?? ""}
                          onChange={(e) =>
                            setBasic((v) => ({ ...v, city: e.target.value }))
                          }
                          options={[
                            { label: "Selecione", value: "" },
                            { label: "Joao Pessoa", value: "jpa" },
                            { label: "Recife", value: "rec" },
                          ]}
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gap: 16,
                        gridTemplateColumns: "1fr 1fr",
                      }}
                    >
                      <div style={{ display: "grid", gap: 8 }}>
                        <Label>Faturamento Mensal opcional</Label>
                        <Input
                          placeholder="R$ 00.000,00"
                          value={basic.revenue ?? ""}
                          onChange={(e) =>
                            setBasic((v) => ({ ...v, revenue: e.target.value }))
                          }
                        />
                      </div>
                      <div style={{ display: "grid", gap: 8 }}>
                        <Label>Numero de Funcionarios</Label>
                        <Select
                          value={basic.employees ?? ""}
                          onChange={(e) =>
                            setBasic((v) => ({
                              ...v,
                              employees: e.target.value,
                            }))
                          }
                          options={[
                            { label: "Selecione", value: "" },
                            { label: "Um a cinco", value: "1-5" },
                            { label: "Seis a dez", value: "6-10" },
                          ]}
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gap: 16,
                        gridTemplateColumns: "1fr 1fr",
                      }}
                    >
                      <div style={{ display: "grid", gap: 8 }}>
                        <Label>Tempo de Vida</Label>
                        <Select
                          value={basic.lifetime ?? ""}
                          onChange={(e) =>
                            setBasic((v) => ({
                              ...v,
                              lifetime: e.target.value,
                            }))
                          }
                          options={[
                            { label: "Selecione", value: "" },
                            { label: "Ate um ano", value: "1" },
                            { label: "Dois a cinco anos", value: "2-5" },
                          ]}
                        />
                      </div>
                      <div style={{ display: "grid", gap: 8 }}>
                        <Label>CNPJ opcional</Label>
                        <Input
                          placeholder="00.000.000/0000-00"
                          value={basic.cnpj}
                          onChange={(e) =>
                            setBasic((v) => ({ ...v, cnpj: e.target.value }))
                          }
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gap: 16,
                        gridTemplateColumns: "1fr 1fr",
                      }}
                    >
                      <div style={{ display: "grid", gap: 8 }}>
                        <Label>Nome do Responsavel</Label>
                        <Input
                          placeholder="Nome do Responsavel"
                          value={basic.name}
                          onChange={(e) =>
                            setBasic((v) => ({ ...v, name: e.target.value }))
                          }
                        />
                      </div>
                      <div />
                      <div style={{ display: "grid", gap: 8 }}>
                        <Label>Email</Label>
                        <Input
                          type="email"
                          placeholder="email@dominio.com"
                          value={basic.email}
                          onChange={(e) =>
                            setBasic((v) => ({ ...v, email: e.target.value }))
                          }
                        />
                      </div>
                      <div style={{ display: "grid", gap: 8 }}>
                        <Label>WhatsApp</Label>
                        <Input
                          placeholder="(00) 00000 0000"
                          value={basic.phone}
                          onChange={(e) =>
                            setBasic((v) => ({ ...v, phone: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  </form>

                  <div style={{ maxWidth: 380 }}>
                    <Button
                      variant="cta"
                      fullWidth
                      onClick={() => {
                        /* valida basico se quiser */ setCurrentSection(
                          "financas"
                        );
                      }}
                    >
                      Iniciar Diagnostico Gratuito
                    </Button>
                  </div>
                </section>
              ) : (
                <section style={{ display: "grid", gap: 16 }}>
                  <h2 style={{ fontSize: 36, color: "#4b5563" }}>
                    {titles[currentSection]}
                  </h2>

                  <div style={{ display: "grid", gap: 12, maxWidth: 760 }}>
                    {currentQuestions.map((q) => (
                      <div key={q.id} style={{ display: "grid", gap: 8 }}>
                        <p
                          style={{
                            color: "var(--color-text)",
                            fontWeight: 600,
                          }}
                        >
                          {q.text}
                        </p>
                        {q.options.map((opt) => (
                          <AnswerPill
                            key={opt.id}
                            label={opt.label}
                            selected={answers[q.id] === opt.id}
                            rightText={
                              answers[q.id] === opt.id
                                ? "Selecionado"
                                : undefined
                            }
                            onClick={() => selectAnswer(q.id, opt.id)}
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                      justifyContent: "space-between",
                      marginTop: 24,
                    }}
                  >
                    <Button variant="secondary" onClick={goPrev}>
                      Voltar
                    </Button>
                    <Button onClick={goNext}>Avancar</Button>
                  </div>
                </section>
              )}
            </main>
          </div>
        );
      }}
    </CompanyFormContainer>
  );
}
