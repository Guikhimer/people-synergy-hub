import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Brain, LayoutDashboard, Users, CheckCircle2, ArrowRight, Lock,
  AlertTriangle, TrendingUp, Coffee, Bell, Menu, X, Sparkles, ListChecks,
  MessageSquareWarning, FileCheck2, Linkedin, Instagram, Quote, Clock,
  Zap, HeartPulse, ChevronDown,
} from "lucide-react";
import logoAsset from "@/assets/equilibria-logo.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EquilibrIA — Compliance NR-1 e prevenção de burnout" },
      { name: "description", content: "A EquilibrIA automatiza a gestão de riscos psicossociais da NR-1, previne burnout e aumenta a produtividade das equipes." },
    ],
  }),
  component: LandingPage,
});

const PROTOTYPE_URL = "https://balanced-core.lovable.app/";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

function Logo({ className = "" }: { className?: string }) {
  return <img src={logoAsset.url} alt="EquilibrIA" className={className} />;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#problema", label: "NR-1" },
    { href: "#solucao", label: "Solução" },
    { href: "#planos", label: "Planos" },
    { href: "#faq", label: "FAQ" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center">
          <Logo className="w-[100px] md:w-[130px] h-auto" />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-ink-sub hover:text-[color:var(--brand-blue)] transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#contato" className="rounded-full border border-[color:var(--brand-blue)] px-4 py-2 text-sm font-semibold text-[color:var(--brand-blue)] hover:bg-[color:var(--brand-blue)] hover:text-white transition-colors">
            Agendar demo
          </a>
        </nav>
        <button onClick={() => setOpen((v) => !v)} className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink" aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden overflow-hidden border-t border-border/60 bg-background">
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-sub hover:bg-muted">
                  {l.label}
                </a>
              ))}
              <a href="#contato" onClick={() => setOpen(false)} className="mt-1 rounded-full bg-[color:var(--brand-blue)] px-4 py-2.5 text-center text-sm font-semibold text-white">
                Agendar demonstração
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function AppSimulationCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative w-full max-w-md rounded-3xl bg-white p-5 shadow-card ring-1 ring-black/5"
    >
      <div className="absolute -inset-2 -z-10 rounded-[2rem] bg-brand-gradient opacity-20 blur-2xl" />
      <div className="flex items-center justify-between text-xs text-ink-body">
        <span>Boa tarde, Mariana</span>
        <span className="font-semibold text-ink">Início</span>
      </div>

      <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#EEF0FF] to-[#E8F5F3] p-4 ring-1 ring-black/5">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[color:var(--brand-purple)]">
          <Sparkles className="h-3 w-3" /> Sugestão da IA
        </div>
        <p className="text-sm font-semibold text-ink leading-snug">Rafael também está sobrecarregado</p>
        <p className="mt-1 text-xs text-ink-body leading-relaxed">Vocês têm 15 min livres às 16h. Um café rápido pode ajudar os dois a respirar antes da entrega.</p>
        <div className="mt-3 flex items-center gap-3">
          <button className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--brand-orange)] px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
            <Coffee className="h-3.5 w-3.5" /> Combinar café <ArrowRight className="h-3 w-3" />
          </button>
          <button className="text-xs font-medium text-ink-body">Talvez amanhã</button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2">
        {[
          { v: "6", l: "Tarefas", c: "text-[color:var(--brand-purple)]" },
          { v: "3h15", l: "Trabalho", c: "text-[color:var(--brand-blue)]" },
          { v: "4", l: "Projetos", c: "text-[color:var(--brand-orange)]" },
          { v: "2", l: "Pausas", c: "text-[color:var(--brand-teal)]" },
        ].map((m) => (
          <div key={m.l} className="rounded-xl bg-white p-2.5 text-center ring-1 ring-black/5">
            <div className={`text-lg font-bold ${m.c}`}>{m.v}</div>
            <div className="text-[10px] uppercase tracking-wide text-ink-body">{m.l}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#EAF7F4] p-3 ring-1 ring-[color:var(--brand-teal)]/20">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[color:var(--brand-teal)]/15 text-[color:var(--brand-teal)]">
          <HeartPulse className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-ink">Escudo do bem-estar ativo</p>
          <p className="text-[11px] text-ink-body truncate">Bloco de família protegido às 20h</p>
        </div>
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" style={{ backgroundImage: "var(--gradient-hero)" }}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <motion.div initial="hidden" animate="show" variants={fadeUp} className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-orange)]/15 px-3 py-1.5 text-xs font-semibold text-[#8A4A15] ring-1 ring-[color:var(--brand-orange)]/30">
            <Shield className="h-3.5 w-3.5" /> 100% alinhado à NR-1 — Maio/2026
          </span>
          <h1 className="mt-5 text-[2rem] leading-[1.05] sm:text-4xl md:text-5xl lg:text-[3rem]">
            Sua equipe <span className="text-brand-gradient">produtiva</span>.<br />
            Seu compliance <span className="text-brand-gradient">garantido</span>.
          </h1>
          <p className="mt-5 max-w-xl text-base text-ink-body md:text-lg lg:text-xl leading-relaxed">
            A EquilibrIA automatiza a gestão de riscos psicossociais exigida pela nova NR-1, aumenta a produtividade do time e reduz o turnover por burnout — tudo em uma plataforma.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--brand-blue)] px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:brightness-110">
              Testar o protótipo agora <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#contato" className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--brand-blue)] bg-transparent px-6 py-3.5 text-sm font-semibold text-[color:var(--brand-blue)] transition hover:bg-[color:var(--brand-blue)]/10">
              Agendar demonstração
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-body">
            <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-[color:var(--brand-purple)]" /> Já são <b className="text-ink">1.247</b> na lista de espera</span>
            <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-[color:var(--brand-teal)]" /> LGPD e dados anonimizados</span>
          </div>
        </motion.div>
        <div className="flex justify-center lg:justify-end">
          <AppSimulationCard />
        </div>
      </div>
    </section>
  );
}

function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </section>
  );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fadeUp} transition={{ delay }}>
      {children}
    </motion.div>
  );
}

function ProblemSection() {
  const stats = [
    { v: "546 mil", l: "afastamentos por transtornos mentais em 2025", icon: AlertTriangle, color: "text-[color:var(--brand-orange)]" },
    { v: "2º lugar", l: "Brasil em casos de burnout no mundo", icon: TrendingUp, color: "text-[color:var(--brand-purple)]" },
    { v: "150%", l: "custo do turnover por burnout", icon: Zap, color: "text-[color:var(--brand-blue)]" },
  ];
  return (
    <Section id="problema">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-orange)]/15 px-3 py-1 text-xs font-semibold text-[#8A4A15]">O problema</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl">A NR-1 mudou. Sua empresa está pronta?</h2>
          <p className="mt-5 text-lg text-ink-body">A partir de 26 de maio de 2026, toda empresa com regime CLT precisa identificar, avaliar e controlar riscos psicossociais. O descumprimento gera multas, autuações e passivo trabalhista.</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.v} delay={i * 0.08}>
            <div className="h-full rounded-2xl bg-card p-7 shadow-card ring-1 ring-black/5">
              <s.icon className={`h-7 w-7 ${s.color}`} />
              <div className="mt-4 text-4xl font-bold text-ink">{s.v}</div>
              <p className="mt-2 text-sm text-ink-body">{s.l}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a href="#solucao" className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-blue)] px-6 py-3 text-sm font-semibold text-white shadow-soft hover:brightness-110">
          Veja como a EquilibrIA resolve <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </Section>
  );
}

function PillarsSection() {
  const pillars = [
    { icon: Brain, title: "IA Preventiva", desc: "A IA analisa a carga de trabalho e sugere redistribuição antes do esgotamento." },
    { icon: Shield, title: "Escudo do Bem-Estar", desc: "Bloqueia horas extras além do limite saudável e força pausas conscientes." },
    { icon: LayoutDashboard, title: "Dashboard NR-1", desc: "Painel com mapas de calor, alertas e relatórios prontos para auditoria." },
    { icon: Users, title: "Socialização Corporativa", desc: "Conecta funcionários para cafés rápidos e reduz isolamento nas equipes." },
  ];
  return (
    <Section id="solucao" className="!py-24">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-purple)]/12 px-3 py-1 text-xs font-semibold text-[color:var(--brand-purple)]">A solução</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl">Quatro pilares que transformam sua gestão de pessoas</h2>
            <p className="mt-5 text-lg text-ink-body">Uma plataforma inteligente que organiza rotinas, previne sobrecarga e conecta pessoas para viver e trabalhar com mais equilíbrio.</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="group h-full rounded-2xl bg-card p-5 shadow-soft ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-card">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink-body">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand-gradient opacity-15 blur-2xl" />
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <h4 className="text-lg font-bold text-ink">Visão do Time</h4>
                <p className="text-xs text-ink-body">Heatmap de sobrecarga por departamento</p>
              </div>
              <Bell className="h-5 w-5 text-ink-body" />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { l: "Colaboradores", v: "148", c: "text-[color:var(--brand-purple)]" },
                { l: "Carga média", v: "6h48", c: "text-[color:var(--brand-blue)]" },
                { l: "Equipes em risco", v: "2", c: "text-[#DC2626]" },
                { l: "Bem-estar médio", v: "72", c: "text-[color:var(--brand-teal)]" },
              ].map((k) => (
                <div key={k.l} className="rounded-xl bg-muted/60 p-3 ring-1 ring-black/5">
                  <div className="text-[10px] uppercase tracking-wide text-ink-body">{k.l}</div>
                  <div className={`mt-1 text-2xl font-bold ${k.c}`}>{k.v}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-3">
              {[
                { d: "Produto", v: 82, c: "bg-[#DC2626]", tag: "Alto", tagCls: "bg-red-100 text-red-700" },
                { d: "Engenharia", v: 74, c: "bg-[#DC2626]", tag: "Alto", tagCls: "bg-red-100 text-red-700" },
                { d: "Design", v: 58, c: "bg-[color:var(--brand-orange)]", tag: "Médio", tagCls: "bg-orange-100 text-orange-700" },
                { d: "Marketing", v: 46, c: "bg-[color:var(--brand-teal)]", tag: "Baixo", tagCls: "bg-emerald-100 text-emerald-700" },
                { d: "RH", v: 39, c: "bg-[color:var(--brand-teal)]", tag: "Baixo", tagCls: "bg-emerald-100 text-emerald-700" },
              ].map((r) => (
                <div key={r.d} className="grid grid-cols-[80px_minmax(0,1fr)_44px_60px] items-center gap-3 text-sm">
                  <span className="truncate text-ink">{r.d}</span>
                  <div className="h-2 rounded-full bg-muted"><div className={`h-full rounded-full ${r.c}`} style={{ width: `${r.v}%` }} /></div>
                  <span className="text-right font-semibold text-ink">{r.v}%</span>
                  <span className={`rounded-full px-2 py-0.5 text-center text-[10px] font-semibold ${r.tagCls}`}>{r.tag}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-[color:var(--brand-purple)]/8 p-4 ring-1 ring-[color:var(--brand-purple)]/20">
              <div className="flex items-center gap-2 text-xs font-semibold text-[color:var(--brand-purple)]">
                <Sparkles className="h-3.5 w-3.5" /> Sugestão da IA
              </div>
              <p className="mt-1.5 text-sm text-ink-sub">Produto e Engenharia entram em zona de risco. Sugiro redistribuir 2 iniciativas do próximo sprint e proteger sextas sem reuniões.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function CheckinSection() {
  const steps = [
    { icon: HeartPulse, t: "Pergunta diária", d: "\"Como você está?\" — Feliz, Neutro, Cansado." },
    { icon: MessageSquareWarning, t: "Origem do desgaste", d: "Se cansado: profissional ou pessoal?" },
    { icon: Brain, t: "IA gera alerta", d: "Se profissional e recorrente, alerta no dashboard do RH." },
    { icon: Shield, t: "RH age a tempo", d: "Intervenção antes do afastamento acontecer." },
  ];
  return (
    <Section>
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-teal)]/12 px-3 py-1 text-xs font-semibold text-[color:var(--brand-teal)]">Check-in emocional</span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl">O app que pergunta como seu time está todos os dias</h2>
          <p className="mt-5 text-lg text-ink-body">Sistema anti-burla que cruza cada queixa com a carga real de trabalho — sem viés, sem denúncia exposta.</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.06}>
            <div className="relative h-full rounded-2xl bg-card p-6 shadow-soft ring-1 ring-black/5">
              <div className="absolute -top-3 left-6 rounded-full bg-brand-gradient px-2.5 py-0.5 text-[11px] font-bold text-white">Passo {i + 1}</div>
              <s.icon className="mt-2 h-8 w-8 text-[color:var(--brand-blue)]" />
              <h3 className="mt-3 text-lg font-semibold text-ink">{s.t}</h3>
              <p className="mt-2 text-sm text-ink-body">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <figure className="mt-12 rounded-2xl bg-white p-8 shadow-card ring-1 ring-black/5">
          <Quote className="h-8 w-8 text-[color:var(--brand-purple)]/50" />
          <blockquote className="mt-3 text-lg text-ink-sub leading-relaxed md:text-xl">
            "A EquilibrIA me avisou sobre a equipe de vendas antes que dois funcionários pedissem demissão. Intervimos a tempo."
          </blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-ink">Beatriz M. — Head de Pessoas, SaaS B2B</figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}

function ChecklistCard({ title, description, items, badge }: { title: string; description: string; items: string[]; badge: string }) {
  return (
    <div className="rounded-2xl bg-card p-8 shadow-card ring-1 ring-black/5">
      <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-blue)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--brand-blue)]">{badge}</span>
      <h3 className="mt-3 text-2xl md:text-3xl">{title}</h3>
      <p className="mt-3 text-ink-body">{description}</p>
      <ul className="mt-6 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-sm text-ink-sub">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--brand-teal)]" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SurveySection() {
  return (
    <Section>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <ChecklistCard
            badge="Pesquisa NR-1"
            title="Como identificar riscos que ninguém vê?"
            description="A NR-1 exige que sua empresa identifique e avalie riscos psicossociais periodicamente. A EquilibrIA automatiza esse processo com pesquisas anônimas."
            items={[
              "Questionário dinâmico ajustado por IA",
              "Mapeamento de sobrecarga, assédio, violência e discriminação",
              "Dashboard com mapa de calor por time",
              "Relatórios prontos para o PGR",
            ]}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2"><ListChecks className="h-5 w-5 text-[color:var(--brand-purple)]" /><h4 className="font-semibold text-ink">Resultados — Pesquisa Q2</h4></div>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">Anônimo</span>
            </div>
            <div className="mt-5 space-y-4">
              {[
                { l: "Sobrecarga percebida", v: 68, c: "bg-[color:var(--brand-orange)]" },
                { l: "Clareza de expectativas", v: 82, c: "bg-[color:var(--brand-teal)]" },
                { l: "Suporte da liderança", v: 74, c: "bg-[color:var(--brand-blue)]" },
                { l: "Assédio/violência reportados", v: 12, c: "bg-[#DC2626]" },
              ].map((r) => (
                <div key={r.l}>
                  <div className="mb-1 flex items-center justify-between text-xs"><span className="text-ink-sub">{r.l}</span><span className="font-semibold text-ink">{r.v}%</span></div>
                  <div className="h-2 rounded-full bg-muted"><div className={`h-full rounded-full ${r.c}`} style={{ width: `${r.v}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-[color:var(--brand-teal)]/8 p-3 text-xs text-ink-sub ring-1 ring-[color:var(--brand-teal)]/20">
              <b className="text-ink">PGR pronto:</b> exporte em PDF direto do painel para auditoria.
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function ReportSection() {
  return (
    <Section>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <Reveal delay={0.05}>
          <div className="order-2 rounded-3xl bg-gradient-to-br from-[#F5F3FF] to-[#EAF7F4] p-8 shadow-soft ring-1 ring-black/5 lg:order-1">
            <div className="flex items-center gap-2 text-[color:var(--brand-purple)]"><MessageSquareWarning className="h-6 w-6" /><h4 className="font-semibold">Canal de Denúncia</h4></div>
              <div className="mt-4 rounded-xl bg-white p-4 ring-1 ring-black/5">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-body">Nova ocorrência #A-2841</p>
                <p className="mt-1 text-sm text-ink">Assédio moral — Time Comercial</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">Prioridade alta</span>
                  <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700">Categorizado por IA</span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">Anônimo</span>
                </div>
              </div>
              <div className="mt-3 rounded-xl bg-white p-4 ring-1 ring-black/5 text-xs text-ink-body">
                Proteção contra retaliação ativada. Registro imutável para o PGR.
              </div>
          </div>
        </Reveal>
        <Reveal>
          <div className="order-1 lg:order-2">
            <ChecklistCard
              badge="Canal de denúncia"
              title="Um canal seguro para quem precisa falar"
              description="Assédio moral, violência e discriminação precisam ser reportados com segurança. A EquilibrIA oferece um canal 100% anônimo."
              items={[
                "Denúncia 100% anônima e sigilosa",
                "Categorização inteligente por IA",
                "Acompanhamento e registro para o PGR",
                "Proteção contra retaliação (alerta automático)",
              ]}
            />
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.15}>
        <figure className="mt-12 rounded-2xl bg-white p-8 shadow-card ring-1 ring-black/5">
          <Quote className="h-8 w-8 text-[color:var(--brand-teal)]/50" />
          <blockquote className="mt-3 text-lg text-ink-sub leading-relaxed md:text-xl">
            "O canal de denúncia trouxe à tona problemas escondidos há anos. Agimos antes que virassem processos."
          </blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-ink">Renata C. — Diretora Jurídica, Varejo</figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}

function PlansSection() {
  return (
    <Section id="planos">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl">Planos para empresas de todos os tamanhos</h2>
          <p className="mt-4 text-lg text-ink-body">Escolha o plano que se encaixa no seu momento. Compliance NR-1 desde o primeiro dia.</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-2xl bg-card p-8 shadow-soft ring-1 ring-black/5">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-body">Secundário</span>
            <h3 className="mt-2 text-2xl">Plano Institucional</h3>
            <p className="mt-1 text-sm text-ink-body">Para escolas e instituições de ensino.</p>
            <ul className="mt-6 space-y-3 text-sm text-ink-sub">
              {["Bem-estar do corpo docente","Check-in emocional para alunos","Relatórios institucionais","Suporte padrão"].map((i) => (
                <li key={i} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--brand-teal)]" /><span>{i}</span></li>
              ))}
            </ul>
            <a href="#contato" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[color:var(--brand-blue)] px-5 py-3 text-sm font-semibold text-[color:var(--brand-blue)] hover:bg-[color:var(--brand-blue)]/10">Falar com consultor</a>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative h-full rounded-2xl bg-brand-gradient p-[1.5px] shadow-card">
            <div className="h-full rounded-[15px] bg-card p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-[color:var(--brand-purple)]">Recomendado</span>
                <span className="rounded-full bg-[color:var(--brand-orange)]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#8A4A15]">B2B</span>
              </div>
              <h3 className="mt-2 text-2xl">Plano Empresarial · Trabalho</h3>
              <p className="mt-1 text-sm text-ink-body">Para empresas CLT que precisam cumprir a NR-1.</p>
              <ul className="mt-6 space-y-3 text-sm text-ink-sub">
                {[
                  "Integração com Slack, Teams, Jira e Asana",
                  "Dashboard NR-1 completo",
                  "Pesquisa de Riscos Psicossociais",
                  "Canal de Denúncia Anônimo",
                  "Alertas de sobrecarga em tempo real",
                  "Suporte prioritário",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--brand-teal)]" /><span>{i}</span></li>
                ))}
              </ul>
              <div className="mt-6 text-sm text-ink-body">Preço <span className="font-semibold text-ink">sob consulta</span></div>
              <a href="#contato" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-semibold text-white shadow-soft hover:brightness-110">
                Agendar demonstração <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function ComplianceSection() {
  return (
    <Section>
      <div className="rounded-3xl bg-gradient-to-br from-[#1A1F44] to-[#2A3164] p-8 md:p-12 text-white shadow-card">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">NR-1 Compliance Total</span>
            <h2 className="mt-4 text-3xl text-white sm:text-4xl md:text-5xl">A EquilibrIA nasce em compliance com a NR-1</h2>
            <p className="mt-5 text-white/80 text-lg">Todos os artefatos que a fiscalização pede, gerados automaticamente pela plataforma.</p>
            <a href="#contato" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[color:var(--brand-navy)] hover:brightness-95">
              <FileCheck2 className="h-4 w-4" /> Baixe nosso whitepaper sobre NR-1
            </a>
          </div>
          <ul className="space-y-4">
            {[
              "Inventário de riscos psicossociais automatizado",
              "Monitoramento contínuo e documentação para o PGR",
              "Alertas preventivos para o RH",
              "Relatórios prontos para fiscais do trabalho",
            ].map((i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--brand-teal)]" />
                <span className="text-white/90">{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function TestimonialsSection() {
  const items = [
    { q: "Reduzimos em 40% os afastamentos por estresse em 6 meses.", a: "Ana Beatriz", r: "Head de RH — Fintech" },
    { q: "O dashboard é incrível. Vejo a sobrecarga do time antes que vire crise.", a: "Carlos Nunes", r: "Diretor de Operações" },
  ];
  return (
    <Section>
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl">Quem já está usando a EquilibrIA</h2>
          <p className="mt-4 text-lg text-ink-body">Times de RH e diretoria que já colocaram a NR-1 no piloto automático.</p>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {items.map((t, i) => (
          <Reveal key={t.a} delay={i * 0.08}>
            <figure className="h-full rounded-2xl bg-card p-8 shadow-card ring-1 ring-black/5">
              <Quote className="h-7 w-7 text-[color:var(--brand-purple)]/50" />
              <blockquote className="mt-3 text-lg text-ink-sub leading-relaxed">"{t.q}"</blockquote>
              <figcaption className="mt-5">
                <div className="text-sm font-semibold text-ink">{t.a}</div>
                <div className="text-xs text-ink-body">{t.r}</div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <div className="mt-10 grid grid-cols-2 items-center gap-6 opacity-60 sm:grid-cols-4 lg:grid-cols-6">
          {["NovaStudio","TechCLT","VarejoBR","FintechX","EduPlus","GrupoOP"].map((n) => (
            <div key={n} className="text-center text-sm font-semibold text-ink-body tracking-wider">{n.toUpperCase()}</div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-card ring-1 ring-black/5 shadow-soft">
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
        <span className="font-semibold text-ink">{q}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-ink-body transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="px-6 pb-5 text-sm text-ink-body leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQSection() {
  const faqs = [
    { q: "A EquilibrIA substitui o PGR?", a: "Não. A EquilibrIA fornece todos os dados, evidências e relatórios necessários para compor o PGR de forma automatizada." },
    { q: "Como fica a LGPD?", a: "Dados individuais permanecem privados. O RH acessa apenas indicadores agregados e anonimizados por time." },
    { q: "Precisa instalar algo?", a: "Não. Funciona 100% em web e aplicativo, sem instalação em máquinas corporativas." },
    { q: "Qual o prazo de implementação?", a: "Até 7 dias úteis, incluindo integração com Slack, Teams e ferramentas de projeto." },
    { q: "O canal de denúncia é realmente anônimo?", a: "Sim. Registros são imutáveis, sem metadados pessoais, com proteção automática contra retaliação." },
  ];
  return (
    <Section id="faq">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl">Perguntas frequentes</h2>
          <p className="mt-4 text-lg text-ink-body">Tudo o que times de RH, jurídico e diretoria costumam perguntar.</p>
        </div>
      </Reveal>
      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3">
        {faqs.map((f) => <FAQItem key={f.q} {...f} />)}
      </div>
    </Section>
  );
}

function LeadForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-black/5"
    >
      <h3 className="text-xl font-semibold text-ink">Falar com um consultor</h3>
      <p className="mt-1 text-sm text-ink-body">Retornamos em até 1 dia útil.</p>
      <div className="mt-5 grid grid-cols-1 gap-3">
        <label className="text-xs font-semibold uppercase tracking-wide text-ink-body">E-mail corporativo
          <input required type="email" placeholder="voce@empresa.com" className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-ink focus:border-[color:var(--brand-blue)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-blue)]/20" />
        </label>
        <label className="text-xs font-semibold uppercase tracking-wide text-ink-body">Cargo
          <input required type="text" placeholder="Ex: Head de RH" className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-ink focus:border-[color:var(--brand-blue)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-blue)]/20" />
        </label>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-semibold text-white shadow-soft hover:brightness-110">
          {sent ? "Recebido! Falamos em breve." : "Enviar"} {!sent && <ArrowRight className="h-4 w-4" />}
        </button>
        <p className="text-[11px] text-ink-body">Ao enviar, você aceita nossa Política de Privacidade (LGPD).</p>
      </div>
    </form>
  );
}

function FinalCTA() {
  return (
    <Section id="contato">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl">Pronto para proteger sua equipe e cumprir a NR-1?</h2>
            <p className="mt-5 text-lg text-ink-body">Teste o protótipo agora ou fale com um consultor. Onboarding em até 7 dias úteis.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--brand-blue)] px-6 py-3.5 text-sm font-semibold text-white shadow-soft hover:brightness-110">
                Testar o protótipo agora <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#lead" className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--brand-blue)] px-6 py-3.5 text-sm font-semibold text-[color:var(--brand-blue)] hover:bg-[color:var(--brand-blue)]/10">
                Falar com consultor
              </a>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-ink-body">
              <Clock className="h-4 w-4 text-[color:var(--brand-teal)]" /> Resposta média em 1 dia útil
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div id="lead"><LeadForm /></div>
        </Reveal>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Logo className="w-[110px]" />
          <p className="mt-4 max-w-xs text-sm text-ink-body">Equilibrando pessoas. Potencializando resultados.</p>
        </div>
        <div className="text-sm">
          <h5 className="font-semibold text-ink">Institucional</h5>
          <ul className="mt-3 space-y-2 text-ink-body">
            <li><a href="#" className="hover:text-ink">Política de Privacidade</a></li>
            <li><a href="#" className="hover:text-ink">Termos de Uso</a></li>
            <li><a href="#faq" className="hover:text-ink">FAQ</a></li>
          </ul>
        </div>
        <div className="text-sm">
          <h5 className="font-semibold text-ink">Redes sociais</h5>
          <div className="mt-3 flex gap-3">
            <a href="#" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full bg-muted text-ink-sub hover:bg-[color:var(--brand-blue)] hover:text-white transition"><Linkedin className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-muted text-ink-sub hover:bg-[color:var(--brand-purple)] hover:text-white transition"><Instagram className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-ink-body">© {new Date().getFullYear()} EquilibrIA. Todos os direitos reservados.</div>
    </footer>
  );
}

function FloatingCTA() {
  return (
    <a
      href={PROTOTYPE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(107,92,246,0.55)] hover:brightness-110"
    >
      <Sparkles className="h-4 w-4" /> Testar protótipo
    </a>
  );
}

function ExitPopup() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const shown = sessionStorage.getItem("equilibria-exit-shown");
    if (shown) return;
    const handler = (e: MouseEvent) => {
      if (e.clientY < 10) {
        sessionStorage.setItem("equilibria-exit-shown", "1");
        setOpen(true);
      }
    };
    document.addEventListener("mouseout", handler);
    return () => document.removeEventListener("mouseout", handler);
  }, []);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[color:var(--brand-navy)]/60 p-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-card">
        <button onClick={() => setOpen(false)} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-ink-body hover:bg-muted" aria-label="Fechar">
          <X className="h-4 w-4" />
        </button>
        <FileCheck2 className="h-8 w-8 text-[color:var(--brand-purple)]" />
        <h3 className="mt-3 text-xl">Quer receber um checklist da NR-1 para sua empresa?</h3>
        <p className="mt-2 text-sm text-ink-body">Enviamos por e-mail em minutos — sem custo, direto do time da EquilibrIA.</p>
        {sent ? (
          <p className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">Prontinho! Confira sua caixa de entrada.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setOpen(false), 1400); }} className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input required type="email" placeholder="voce@empresa.com" className="w-full rounded-full border border-border px-4 py-2.5 text-sm text-ink focus:border-[color:var(--brand-blue)] focus:outline-none" />
            <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--brand-blue)] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110">Receber</button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <ProblemSection />
        <PillarsSection />
        <CheckinSection />
        <SurveySection />
        <ReportSection />
        <PlansSection />
        <ComplianceSection />
        <TestimonialsSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingCTA />
      <ExitPopup />
    </div>
  );
}
