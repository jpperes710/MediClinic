import {
  Activity,
  ArrowDown,
  CalendarCheck,
  Cloud,
  Database,
  DatabaseBackup,
  Eye,
  FileHeart,
  Fingerprint,
  Gauge,
  KeyRound,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Code2,
  Palette,
  Coffee,
  Braces,
  Plug,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import heroImage from "@/assets/hero-clinic.jpg";
import growthImage from "@/assets/growth-network.jpg";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
      <Sparkles className="size-3.5" />
      {children}
    </span>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-soft pt-32 pb-20 lg:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 size-[34rem] rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -left-24 size-[28rem] rounded-full bg-teal/10 blur-3xl"
      />
      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <Reveal className="min-w-0">
          <Eyebrow>Desde 2018 em Campinas — SP</Eyebrow>
          <h1 className="mt-6 text-4xl leading-[1.08] font-semibold text-primary sm:text-5xl lg:text-6xl">
            Cuidando de pessoas.{" "}
            <span className="text-gradient-accent">Evoluindo com a tecnologia.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Desde 2018, a MediClinic transforma inovação e tecnologia em experiências de saúde mais
            eficientes, seguras e humanizadas.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="navy" size="xl">
              <a href="#historia">Conheça nossa história</a>
            </Button>
            <Button asChild variant="hero" size="xl">
              <a href="#contato">Agende sua consulta</a>
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
            {[
              { icon: ShieldCheck, label: "Dados protegidos" },
              { icon: Gauge, label: "Alta disponibilidade" },
              { icon: FileHeart, label: "Prontuário eletrônico" },
            ].map((i) => (
              <li key={i.label} className="flex items-center gap-2">
                <i.icon className="size-4 shrink-0 text-teal" />
                {i.label}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="relative min-w-0">
          <div className="card-soft overflow-hidden rounded-4xl p-2">
            <img
              src={heroImage}
              alt="Profissional de saúde da MediClinic consultando um prontuário eletrônico em tablet dentro de uma clínica moderna"
              width={1280}
              height={1280}
              className="h-full w-full rounded-3xl object-cover"
            />
          </div>
          <div className="card-soft absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-card/95 px-4 py-3 backdrop-blur sm:left-8">
            <span className="grid size-10 place-items-center rounded-xl bg-teal/15 text-teal">
              <Activity className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-primary">Operação conectada</p>
              <p className="text-xs text-muted-foreground">5 clínicas em uma só infraestrutura</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const stats = [
  { value: "2018", label: "Ano de fundação", icon: CalendarCheck },
  { value: "5", label: "Clínicas", icon: Network },
  { value: "+8 anos", label: "De experiência", icon: TrendingUp },
  { value: "100%", label: "Prontuários digitalizados", icon: FileHeart },
];

export function Stats() {
  return (
    <section className="py-16 lg:py-20">
      <div className="section-shell">
        <div className="card-soft grid gap-2 rounded-4xl p-4 sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 90}
              className="rounded-3xl px-6 py-7 transition-colors hover:bg-secondary/60"
            >
              <s.icon className="size-5 text-accent" />
              <p className="mt-4 font-display text-3xl font-semibold text-primary lg:text-4xl">
                {s.value}
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const timeline = [
  { year: "2018", title: "Fundação da primeira unidade", icon: CalendarCheck },
  { year: "Expansão", title: "Crescimento para novas unidades", icon: TrendingUp },
  { year: "Digitalização", title: "Implantação de prontuários eletrônicos", icon: FileHeart },
  { year: "Agendamento online", title: "Modernização da experiência dos pacientes", icon: CalendarCheck },
  { year: "Hoje", title: "5 clínicas e infraestrutura tecnológica escalável", icon: Cloud },
];

export function History() {
  return (
    <section id="historia" className="scroll-mt-24 py-20 lg:py-28">
      <div className="section-shell grid gap-14 lg:grid-cols-[1fr_1fr]">
        <Reveal className="min-w-0">
          <Eyebrow>Nossa História</Eyebrow>
          <h2 className="mt-6 text-3xl font-semibold text-primary sm:text-4xl">
            Uma história de crescimento e inovação
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              A MediClinic nasceu em 2018, em Campinas, com o propósito de oferecer atendimento
              médico de qualidade aliado a uma experiência mais eficiente para pacientes e
              profissionais de saúde.
            </p>
            <p>
              Começamos com uma única unidade. Ao longo dos anos, o crescimento da operação levou à
              expansão para 5 clínicas e trouxe novos desafios tecnológicos.
            </p>
            <p>
              Com a digitalização dos prontuários e a adoção de sistemas de agendamento online, a
              tecnologia passou a ocupar um papel estratégico dentro da MediClinic.
            </p>
            <p>
              Hoje, nossa infraestrutura precisa acompanhar uma operação cada vez maior, garantindo
              disponibilidade, segurança dos dados e capacidade de crescimento.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <ol className="relative space-y-3 border-l border-border pl-8">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 100} className="relative">
                <span className="absolute top-6 -left-[2.6rem] grid size-8 place-items-center rounded-full border border-border bg-card text-accent shadow-[var(--shadow-soft)]">
                  <t.icon className="size-4" />
                </span>
                <div className="card-soft card-soft-hover p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    {t.year}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-primary">{t.title}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

const techCards = [
  {
    icon: Gauge,
    title: "Alta disponibilidade",
    text: "Garantir que os sistemas essenciais estejam disponíveis quando pacientes e profissionais precisarem.",
  },
  {
    icon: Layers,
    title: "Escalabilidade",
    text: "Permitir que a infraestrutura acompanhe a expansão da rede de clínicas.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança",
    text: "Proteger informações médicas e dados sensíveis dos pacientes.",
  },
  {
    icon: DatabaseBackup,
    title: "Backup e recuperação",
    text: "Garantir continuidade operacional e recuperação rápida em caso de incidentes.",
  },
  {
    icon: FileHeart,
    title: "Prontuário eletrônico",
    text: "Facilitar o acesso seguro às informações clínicas.",
  },
  {
    icon: CalendarCheck,
    title: "Agendamento online",
    text: "Oferecer mais praticidade aos pacientes e otimizar a gestão das consultas.",
  },
];

export function Technology() {
  return (
    <section id="tecnologia" className="scroll-mt-24 bg-gradient-soft py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="max-w-2xl">
          <Eyebrow>Tecnologia</Eyebrow>
          <h2 className="mt-6 text-3xl font-semibold text-primary sm:text-4xl">
            Tecnologia que acompanha nosso crescimento
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            A evolução da MediClinic exige uma infraestrutura moderna, capaz de sustentar múltiplas
            unidades, dados clínicos digitais e serviços disponíveis todos os dias.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {techCards.map((c, i) => (
            <Reveal
              as="article"
              key={c.title}
              delay={i * 70}
              className="card-soft card-soft-hover p-7"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-accent/10 text-accent">
                <c.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-primary">{c.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const layers = [
  { icon: Users, title: "Usuários / Pacientes", text: "Acesso via web e dispositivos móveis" },
  { icon: CalendarCheck, title: "Sistema de agendamento", text: "Marcação e gestão de consultas" },
  { icon: Braces, title: "Aplicação web", text: "Interface de pacientes e equipes clínicas" },
  { icon: Server, title: "Servidores / APIs", text: "Serviços de negócio e integrações" },
  { icon: Database, title: "Banco de dados", text: "Prontuários e registros operacionais" },
  { icon: DatabaseBackup, title: "Backup e monitoramento", text: "Continuidade e observabilidade" },
];

const guards = [
  { icon: Lock, label: "Firewall" },
  { icon: Fingerprint, label: "Autenticação" },
  { icon: KeyRound, label: "Controle de acesso" },
  { icon: Eye, label: "Monitoramento" },
  { icon: Gauge, label: "Disponibilidade" },
];

export function Architecture() {
  return (
    <section id="estrutura" className="scroll-mt-24 py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="max-w-2xl">
          <Eyebrow>Arquitetura</Eyebrow>
          <h2 className="mt-6 text-3xl font-semibold text-primary sm:text-4xl">
            Arquitetura tecnológica simplificada
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Visão de alto nível de como o fluxo de informação percorre a infraestrutura da
            MediClinic, da experiência do paciente até a camada de dados.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="card-soft p-6 sm:p-8">
            <ol className="space-y-1">
              {layers.map((l, i) => (
                <li key={l.title}>
                  <div className="flex items-center gap-4 rounded-2xl border border-border/70 bg-secondary/40 p-4 transition-colors hover:border-accent/40 hover:bg-secondary">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card text-accent shadow-[var(--shadow-soft)]">
                      <l.icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-primary">{l.title}</p>
                      <p className="text-xs text-muted-foreground">{l.text}</p>
                    </div>
                  </div>
                  {i < layers.length - 1 && (
                    <div className="flex justify-center py-1.5" aria-hidden>
                      <span className="grid size-6 place-items-center rounded-full bg-accent/10 text-accent">
                        <ArrowDown className="size-3.5" />
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={120} className="card-soft bg-gradient-navy p-8 text-navy-foreground">
            <h3 className="text-lg font-semibold">Camadas transversais</h3>
            <p className="mt-2 text-sm text-navy-foreground/70">
              Controles aplicados em todas as etapas do fluxo, protegendo dados clínicos e
              sustentando a operação.
            </p>
            <ul className="mt-7 space-y-3">
              {guards.map((g) => (
                <li
                  key={g.label}
                  className="flex items-center gap-3 rounded-2xl border border-navy-foreground/12 bg-navy-foreground/8 px-4 py-3 backdrop-blur transition-colors hover:bg-navy-foreground/15"
                >
                  <g.icon className="size-4 shrink-0 text-teal" />
                  <span className="text-sm">{g.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const stack = [
  {
    icon: Code2,
    name: "Python",
    text: "Utilizado no desenvolvimento de serviços, automações e soluções de backend.",
  },
  { icon: Coffee, name: "Java", text: "Utilizado na construção de aplicações robustas e escaláveis." },
  { icon: Braces, name: "HTML", text: "Estrutura das interfaces web." },
  { icon: Palette, name: "CSS", text: "Design, responsividade e experiência visual." },
  { icon: Plug, name: "APIs", text: "Integração entre sistemas clínicos, agendamento e serviços internos." },
  { icon: Database, name: "Banco de dados", text: "Armazenamento estruturado de prontuários e registros da operação." },
  { icon: Cloud, name: "Cloud Infrastructure", text: "Base escalável para disponibilidade, backup e crescimento da rede." },
];

export function Stack() {
  return (
    <section className="bg-gradient-soft py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="max-w-2xl">
          <Eyebrow>Stack</Eyebrow>
          <h2 className="mt-6 text-3xl font-semibold text-primary sm:text-4xl">
            Tecnologia por trás da MediClinic
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            As principais tecnologias que sustentam o ecossistema digital da rede.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((s, i) => (
            <Reveal
              as="article"
              key={s.name}
              delay={i * 60}
              className="card-soft card-soft-hover flex gap-4 p-6"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-teal/12 text-teal">
                <s.icon className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-primary">{s.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const pillars = [
  { icon: ShieldCheck, label: "Segurança" },
  { icon: DatabaseBackup, label: "Backup" },
  { icon: Eye, label: "Monitoramento" },
  { icon: KeyRound, label: "Controle de acesso" },
  { icon: Gauge, label: "Disponibilidade" },
  { icon: Lock, label: "Proteção de dados" },
];

export function Security() {
  return (
    <section className="relative overflow-hidden bg-gradient-navy py-20 text-navy-foreground lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -right-32 size-[30rem] -translate-y-1/2 rounded-full bg-teal/12 blur-3xl"
      />
      <div className="section-shell relative grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="min-w-0">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/20 bg-navy-foreground/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
              <ShieldCheck className="size-3.5" />
              Segurança e confiabilidade
            </span>
            <h2 className="mt-6 text-3xl font-semibold sm:text-4xl">
              Na saúde, tecnologia também significa responsabilidade.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-foreground/75">
              Dados médicos exigem níveis elevados de segurança, disponibilidade e confiabilidade.
              Por isso, a infraestrutura da MediClinic deve ser projetada para proteger informações,
              reduzir indisponibilidades e garantir continuidade operacional.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal
              key={p.label}
              delay={i * 70}
              className="rounded-3xl border border-navy-foreground/15 bg-navy-foreground/8 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:bg-navy-foreground/14"
            >
              <p.icon className="size-5 text-teal" />
              <p className="mt-4 text-sm font-semibold">{p.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Growth() {
  return (
    <section className="py-20 lg:py-28">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <Reveal className="min-w-0">
          <Eyebrow>Crescimento futuro</Eyebrow>
          <h2 className="mt-6 text-3xl font-semibold text-primary sm:text-4xl">
            Preparados para o próximo capítulo
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Com uma estrutura tecnológica escalável, a MediClinic está preparada para continuar
            expandindo sua rede de clínicas sem deixar de lado a qualidade, a segurança e a
            experiência dos pacientes.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Network, label: "Unidades conectadas" },
              { icon: Layers, label: "Capacidade elástica" },
              { icon: Activity, label: "Operação monitorada" },
            ].map((f) => (
              <div key={f.label} className="card-soft card-soft-hover p-5">
                <f.icon className="size-5 text-teal" />
                <p className="mt-3 text-sm font-medium text-primary">{f.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <div className="card-soft overflow-hidden rounded-4xl p-2">
            <img
              src={growthImage}
              alt="Ilustração de cinco clínicas conectadas a uma infraestrutura central em nuvem"
              width={1280}
              height={960}
              loading="lazy"
              className="w-full rounded-3xl object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
