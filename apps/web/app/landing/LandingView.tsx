"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type ReactNode } from "react";
import styles from "./landing.module.css";

const CONTACT_EMAIL = "brunoportes_jf@yahoo.com.br";
const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=Quero%20conhecer%20o%20AIOperator`;
const WHATSAPP_NUMBER = "5532988230805";
const WHATSAPP_DISPLAY = "(32) 98823-0805";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Quero conhecer o AIOperator.");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
const DOCUMENT_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Quero testar o AIOperator com meus documentos.",
)}`;
const VIDEO_SRC = "/video/demo-ai-erp-operator.mp4";
const POSTER_SRC = "/video/poster.png";

type IconName =
  | "alert"
  | "arrowRight"
  | "chart"
  | "check"
  | "close"
  | "code"
  | "database"
  | "document"
  | "layers"
  | "link"
  | "lock"
  | "mail"
  | "menu"
  | "play"
  | "refresh"
  | "rocket"
  | "search"
  | "shield"
  | "sparkles"
  | "upload"
  | "users"
  | "webhook"
  | "whatsapp"
  | "zap";

type Tone = "ok" | "warn" | "danger";

const iconPaths: Record<IconName, ReactNode> = {
  alert: (
    <>
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 5-6" />
    </>
  ),
  check: <path d="m20 6-11 11-5-5" />,
  close: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  code: (
    <>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <path d="M3 12a9 3 0 0 0 18 0" />
    </>
  ),
  document: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </>
  ),
  lock: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  play: <polygon points="6 3 20 12 6 21" fill="currentColor" stroke="none" />,
  refresh: (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91 0z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </>
  ),
  upload: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m17 8-5-5-5 5" />
      <path d="M12 3v12" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  webhook: (
    <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.59 13.51 15.42 17.5" />
      <path d="M15.41 6.51 8.59 10.49" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M8.7 7.9c.3-.1.6 0 .8.3l.9 1.5c.2.3.1.6-.1.8l-.6.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.6c.2-.2.5-.3.8-.1l1.5.9c.3.2.4.5.3.8-.2.9-1 1.5-1.9 1.4-3.1-.3-5.5-2.7-5.8-5.8-.1-.9.5-1.7 1.4-1.9z" />
    </>
  ),
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
};

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Logo({ size = 34 }: { size?: number }) {
  const rawId = useId();
  const gradientId = `lpLogo${rawId.replace(/:/g, "")}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2dd4bf" />
          <stop offset="0.55" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${gradientId})`} />
      <path
        d="M9.5 24 16 8l6.5 16"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12.8 18.4h6.4" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="23" cy="7" r="2.6" fill="#fff" />
    </svg>
  );
}

const navItems = [
  { href: "#problema", label: "O problema" },
  { href: "#solucao", label: "Solução" },
  { href: "#demo", label: "Demonstração" },
  { href: "#integracoes", label: "Integrações" },
  { href: "#seguranca", label: "Segurança" },
];

const chapters = [
  { label: "Visão geral", time: 0, display: "0:00" },
  { label: "Ingestão em lote", time: 71, display: "1:11" },
  { label: "Mapeamentos", time: 177, display: "2:57" },
  { label: "Execução no ERP", time: 206, display: "3:26" },
  { label: "Auditoria", time: 241, display: "4:01" },
  { label: "ROI", time: 273, display: "4:33" },
  { label: "Integrações", time: 288, display: "4:48" },
];

const problems: { icon: IconName; tone?: "warn" | "danger"; title: string; description: string; tag: string }[] = [
  {
    icon: "document",
    title: "Digitação manual",
    description:
      "Seu time copia dados de PDF para o ERP. É lento, caro e cada tecla é uma chance de erro.",
    tag: "Horas perdidas",
  },
  {
    icon: "alert",
    tone: "danger",
    title: "Exceções invisíveis",
    description:
      "CNPJ inválido, item faltando, total divergente. O problema só aparece quando o pedido já foi lançado.",
    tag: "Erros silenciosos",
  },
  {
    icon: "link",
    tone: "warn",
    title: "Integração frágil",
    description:
      "Sem idempotência e verificação, uma nova tentativa pode virar dois pedidos no ERP.",
    tag: "Retrabalho",
  },
];

const steps: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "upload",
    title: "Receba",
    description: "PDFs individuais ou em lote. O documento é lido e deduplicado por hash.",
  },
  {
    icon: "sparkles",
    title: "Extraia e valide",
    description: "A IA extrai os campos; regras conferem CNPJ, itens, totais e datas.",
  },
  {
    icon: "search",
    title: "Revise exceções",
    description: "Só o que precisa de humano entra na fila, com issues e nível de confiança.",
  },
  {
    icon: "rocket",
    title: "Execute no ERP",
    description: "Conector REST com idempotência, verificação pós-execução e webhooks.",
  },
];

const benefits: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "zap",
    title: "Menos digitação",
    description: "O time sai do copy/paste e passa a revisar apenas o que importa.",
  },
  {
    icon: "shield",
    title: "Menos erros",
    description: "Validação determinística antes de qualquer lançamento no ERP.",
  },
  {
    icon: "rocket",
    title: "Mais velocidade",
    description: "Pedidos prontos em minutos, não em horas de operação manual.",
  },
  {
    icon: "layers",
    title: "Memória operacional",
    description: "Mapeamentos aprendidos e reutilizados automaticamente.",
  },
  {
    icon: "refresh",
    title: "Execução idempotente",
    description: "A mesma operação não vira dois pedidos no ERP.",
  },
  {
    icon: "chart",
    title: "Auditoria completa",
    description: "Cada evento com hash e trilha encadeada, do PDF à execução.",
  },
];

const scenarios: {
  title: string;
  status: string;
  tone: Tone;
  description: string;
  meta: string;
}[] = [
  {
    title: "Pedido simples",
    status: "Pronto",
    tone: "ok",
    description: "99% de confiança. Extração, validação e execução sem intervenção.",
    meta: "Fluxo completo",
  },
  {
    title: "Pedido complexo",
    status: "Revisão",
    tone: "warn",
    description: "75% de confiança e 3 itens mapeados. Revisão antes de executar.",
    meta: "3 itens",
  },
  {
    title: "CNPJ inválido",
    status: "Bloqueado",
    tone: "danger",
    description: "A regra de cadastro bloqueia o avanço até a correção.",
    meta: "Regra de negócio",
  },
  {
    title: "Sem itens",
    status: "Revisão",
    tone: "warn",
    description: "Documento sem itens não é executado: o time revisa o PDF.",
    meta: "Validação",
  },
  {
    title: "Total divergente",
    status: "Bloqueado",
    tone: "danger",
    description: "A soma dos itens não bate com o total do documento.",
    meta: "Tolerância zero",
  },
];

const securityItems: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "users",
    title: "Multiempresa e papéis",
    description: "Dados isolados por organização e permissões por papel de acesso.",
  },
  {
    icon: "shield",
    title: "Auditoria encadeada",
    description: "Eventos com hash anterior, formando uma trilha verificável.",
  },
  {
    icon: "refresh",
    title: "Execução idempotente",
    description: "Chave por operação e verificação no ERP antes de concluir.",
  },
  {
    icon: "database",
    title: "IA plugável",
    description: "OpenAI, OpenRouter, vLLM ou Ollama local, conforme sua política.",
  },
];

const statusClass = (tone: Tone) =>
  tone === "ok" ? styles.statusOk : tone === "warn" ? styles.statusWarn : styles.statusDanger;

const connectorSnippet = `POST /orders
Authorization: Bearer ••••••
Idempotency-Key: op_9f2c...

{
  "reference": "5541",
  "supplier": "Construtora Horizonte S/A",
  "items": [
    { "erp_code": "ERP-1001", "quantity": 200 }
  ]
}`;

const webhookSnippet = `POST https://seu-sistema.com/hooks/aioperator
X-Signature: 4f9c... (HMAC-SHA256)

{
  "event": "erp.executed",
  "operation_id": "op_9f2c...",
  "external_id": "ERP-5541"
}`;

export default function LandingView() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const playVideo = () => {
    videoRef.current?.play().catch(() => undefined);
  };

  const seekTo = (time: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    video.play().catch(() => undefined);
  };

  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link href="/landing" className={styles.brand} aria-label="AIOperator — início">
            <Logo />
            <span className={styles.brandText}>AIOperator</span>
          </Link>

          <nav className={styles.navLinks} aria-label="Navegação principal">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.navActions}>
            <a href="#demo" className={styles.navDemo}>
              Ver demo
            </a>
            <Link href="/" className={styles.navCta}>
              Acessar o demo
              <Icon name="arrowRight" size={15} />
            </Link>
            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className={styles.mobileMenu}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <Link href="/" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
              Acessar o demo
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.shell}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <div className={styles.eyebrow}>
                  <span className={styles.pillDot} />
                  Demonstração interativa · 5 min
                </div>

                <h1 id="hero-title">
                  Do PDF ao ERP,
                  <br />
                  <span className={styles.gradientText}>sem digitação manual.</span>
                </h1>

                <p className={styles.heroLead}>
                  O AIOperator lê pedidos em PDF, valida os dados, trata as exceções e executa no
                  ERP com idempotência, auditoria e webhooks. Seu time revisa só o que importa.
                </p>

                <div className={styles.heroActions}>
                  <a href="#demo" className={styles.btnPrimary}>
                    <Icon name="play" size={16} />
                    Ver demonstração
                  </a>
                  <Link href="/" className={styles.btnGhost}>
                    Acessar o demo
                    <Icon name="arrowRight" size={16} />
                  </Link>
                </div>

                <p className={styles.heroNote}>
                  <Icon name="lock" size={13} />
                  Sem instalação · dados de demonstração
                </p>

                <div className={styles.trustRow}>
                  {[
                    "Multiempresa e papéis",
                    "On-premise ou cloud",
                    "ERP-agnóstico",
                    "Auditoria encadeada",
                  ].map((item) => (
                    <span key={item} className={styles.trustItem}>
                      <Icon name="check" size={14} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.heroVisual}>
                <div className={styles.heroGlow} aria-hidden="true" />
                <div className={styles.browser}>
                  <div className={styles.browserBar}>
                    <span className={styles.dots} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className={styles.browserUrl}>
                      <Icon name="lock" size={11} />
                      app.aioperator.com.br
                    </span>
                    <span className={styles.liveBadge}>DEMO</span>
                  </div>
                  <div className={styles.browserBody}>
                    <Image
                      src={POSTER_SRC}
                      alt="Dashboard do AIOperator com fila de pedidos, itens mapeados e execução concluída no ERP"
                      width={1920}
                      height={1080}
                      priority
                      sizes="(max-width: 640px) 100vw, (max-width: 1100px) 760px, 560px"
                      className={styles.heroImage}
                    />
                  </div>
                </div>

                <div className={`${styles.floatCard} ${styles.float1}`}>
                  <span className={styles.floatIcon}>
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <strong>Extração concluída</strong>
                    <span>99% de confiança</span>
                  </div>
                </div>

                <div className={`${styles.floatCard} ${styles.float2}`}>
                  <span className={styles.floatIcon}>
                    <Icon name="rocket" size={16} />
                  </span>
                  <div>
                    <strong>Executado no ERP</strong>
                    <span>Idempotência ativa</span>
                  </div>
                </div>

                <div className={`${styles.floatCard} ${styles.float3}`}>
                  <span className={styles.floatIcon}>
                    <Icon name="shield" size={16} />
                  </span>
                  <div>
                    <strong>Auditoria completa</strong>
                    <span>Hash encadeado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.logos} aria-label="Integrações">
          <div className={styles.shell}>
            <span className={styles.logosLabel}>Conecta com o seu ERP via API REST</span>
            <div className={styles.logoRow}>
              {["SAP", "TOTVS", "Omie", "Bling", "Sankhya", "Senior"].map((erp) => (
                <span key={erp} className={styles.logoChip}>
                  {erp}
                </span>
              ))}
            </div>
            <p className={styles.logosNote}>
              Nomes citados apenas como exemplos de mercado. Integração via API, sem logos ou
              parceria oficial.
            </p>
          </div>
        </section>

        <section id="problema" className={styles.section} aria-labelledby="problema-title">
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow2}>O gargalo</span>
              <h2 id="problema-title">
                O problema não é o PDF.
                <br />
                É o que acontece depois dele.
              </h2>
              <p>
                Entre o documento recebido e o pedido no ERP existe uma operação manual que consome
                tempo, cria erros e esconde exceções.
              </p>
            </div>

            <div className={styles.problemGrid}>
              {problems.map((problem) => (
                <article
                  key={problem.title}
                  className={`${styles.card} ${
                    problem.tone === "danger"
                      ? styles.cardDanger
                      : problem.tone === "warn"
                        ? styles.cardWarn
                        : ""
                  }`}
                >
                  <div className={styles.iconBox}>
                    <Icon name={problem.icon} size={20} />
                  </div>
                  <h3>{problem.title}</h3>
                  <p>{problem.description}</p>
                  <span
                    className={`${styles.cardTag} ${
                      problem.tone === "danger"
                        ? styles.cardTagDanger
                        : problem.tone === "warn"
                          ? styles.cardTagWarn
                          : ""
                    }`}
                  >
                    {problem.tag}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="solucao" className={styles.sectionAlt} aria-labelledby="solucao-title">
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow2}>A solução</span>
              <h2 id="solucao-title">Um fluxo, do PDF ao ERP.</h2>
              <p>
                A IA faz o trabalho pesado. As regras garantem o controle. O humano decide apenas
                onde realmente precisa.
              </p>
            </div>

            <div className={styles.flow}>
              {steps.map((step, index) => (
                <article key={step.title} className={styles.step}>
                  <span className={styles.stepNum}>{String(index + 1).padStart(2, "0")}</span>
                  <div className={styles.stepIcon}>
                    <Icon name={step.icon} size={20} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className={styles.demoSection} aria-labelledby="demo-title">
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow2}>Demonstração</span>
              <h2 id="demo-title">Veja o AIOperator em ação.</h2>
              <p>
                Cinco minutos, cinco cenários reais: do upload em lote à execução no ERP, passando
                por mapeamentos, auditoria e ROI.
              </p>
            </div>

            <div className={styles.videoShell}>
              <div className={styles.videoFrame}>
                <video
                  ref={videoRef}
                  className={styles.video}
                  controls
                  playsInline
                  preload="metadata"
                  poster={POSTER_SRC}
                  aria-label="Demonstração do AIOperator em vídeo"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                >
                  <source src={VIDEO_SRC} type="video/mp4" />
                  Seu navegador não suporta vídeo HTML5.
                </video>

                {!playing && (
                  <div className={styles.playOverlay}>
                    <button
                      type="button"
                      className={styles.playButton}
                      onClick={playVideo}
                      aria-label="Reproduzir demonstração"
                    >
                      <Icon name="play" size={30} />
                    </button>
                  </div>
                )}

                <span className={styles.videoBadge}>
                  <span className={styles.recDot} />
                  5:39 · demo narrada
                </span>
              </div>

              <div className={styles.chapters} aria-label="Capítulos da demonstração">
                <span className={styles.chaptersLabel}>Capítulos</span>
                {chapters.map((chapter) => (
                  <button
                    key={chapter.time}
                    type="button"
                    className={styles.chapter}
                    onClick={() => seekTo(chapter.time)}
                  >
                    <span className={styles.chapterTime}>{chapter.display}</span>
                    {chapter.label}
                  </button>
                ))}
              </div>

              <div className={styles.demoMeta}>
                <div className={styles.demoBadges}>
                  <span>5 minutos</span>
                  <span>Legendas na tela</span>
                  <span>Dados de demonstração</span>
                </div>
                <Link href="/" className={styles.textLink}>
                  Acessar o demo
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="cenarios" className={styles.section} aria-labelledby="cenarios-title">
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow2}>Cenários</span>
              <h2 id="cenarios-title">O que a demonstração cobre.</h2>
              <p>
                Casos simples, exceções e bloqueios reais. O AIOperator mostra o que acontece com
                cada documento — e impede o que não está seguro.
              </p>
            </div>

            <div className={styles.scenarioGrid}>
              {scenarios.map((scenario) => (
                <article key={scenario.title} className={styles.scenario}>
                  <div className={styles.scenarioTop}>
                    <h3>{scenario.title}</h3>
                    <span className={`${styles.status} ${statusClass(scenario.tone)}`}>
                      {scenario.status}
                    </span>
                  </div>
                  <p>{scenario.description}</p>
                  <span className={styles.scenarioMeta}>
                    <Icon name="layers" size={13} />
                    {scenario.meta}
                  </span>
                </article>
              ))}

              <article className={`${styles.scenario} ${styles.scenarioCta}`}>
                <div className={styles.scenarioTop}>
                  <h3>Seu cenário</h3>
                </div>
                <p>
                  Envie um PDF real e veja a extração, a validação e o payload que seria enviado ao
                  seu ERP.
                </p>
                <a
                  href={DOCUMENT_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.textLink}
                >
                  Testar com meus documentos
                  <Icon name="arrowRight" size={16} />
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="beneficios" className={styles.sectionAlt} aria-labelledby="beneficios-title">
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow2}>Benefícios</span>
              <h2 id="beneficios-title">
                Menos operação manual.
                <br />
                Mais controle.
              </h2>
              <p>
                O ganho não é só velocidade: é previsibilidade, rastreabilidade e uma operação que
                escala sem aumentar o time.
              </p>
            </div>

            <div className={styles.benefitGrid}>
              {benefits.map((benefit) => (
                <article key={benefit.title} className={styles.benefit}>
                  <div className={styles.iconBox}>
                    <Icon name={benefit.icon} size={20} />
                  </div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.statsBand} aria-label="Indicadores ilustrativos">
          <div className={styles.shell}>
            <div className={styles.statsInner}>
              <div className={styles.stat}>
                <b>3.847</b>
                <span>pedidos/mês</span>
              </div>
              <div className={styles.stat}>
                <b>R$ 12,4 mi</b>
                <span>processados</span>
              </div>
              <div className={styles.stat}>
                <b>96%</b>
                <span>automação</span>
              </div>
            </div>
            <p className={styles.statNote}>
              Dados ilustrativos de uma operação típica. Resultados variam conforme o volume e a
              qualidade dos documentos.
            </p>
          </div>
        </section>

        <section id="integracoes" className={styles.section} aria-labelledby="integracoes-title">
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow2}>Integrações</span>
              <h2 id="integracoes-title">Feito para o seu stack.</h2>
              <p>
                Um conector REST configurável para o ERP e webhooks assinados para o resto do seu
                ecossistema. Sem acoplamento frágil.
              </p>
            </div>

            <div className={styles.integrationGrid}>
              <article className={styles.integrationCard}>
                <div className={styles.integrationHeader}>
                  <div className={styles.iconBox}>
                    <Icon name="code" size={20} />
                  </div>
                  <h3>Conector ERP</h3>
                </div>
                <ul className={styles.integrationList}>
                  <li>
                    <Icon name="check" size={14} />
                    POST configurável com headers de autenticação
                  </li>
                  <li>
                    <Icon name="check" size={14} />
                    Idempotency-Key por operação
                  </li>
                  <li>
                    <Icon name="check" size={14} />
                    Verificação pós-execução e retries com backoff
                  </li>
                  <li>
                    <Icon name="check" size={14} />
                    Payload e campos de item mapeáveis por conector
                  </li>
                </ul>
                <pre className={styles.code}>
                  <code>{connectorSnippet}</code>
                </pre>
              </article>

              <article className={styles.integrationCard}>
                <div className={styles.integrationHeader}>
                  <div className={styles.iconBox}>
                    <Icon name="webhook" size={20} />
                  </div>
                  <h3>Webhooks</h3>
                </div>
                <div className={styles.eventChips}>
                  <span className={styles.eventChip}>operation.ready</span>
                  <span className={styles.eventChip}>erp.executed</span>
                </div>
                <ul className={styles.integrationList}>
                  <li>
                    <Icon name="check" size={14} />
                    Assinatura HMAC-SHA256 no header X-Signature
                  </li>
                  <li>
                    <Icon name="check" size={14} />
                    Retries com backoff e histórico de entregas
                  </li>
                  <li>
                    <Icon name="check" size={14} />
                    Payload JSON auditável com external_id do ERP
                  </li>
                  <li>
                    <Icon name="check" size={14} />
                    Eventos disparados após validação e execução
                  </li>
                </ul>
                <pre className={styles.code}>
                  <code>{webhookSnippet}</code>
                </pre>
              </article>
            </div>

            <p className={styles.integrationNote}>
              Exemplos de ERPs: SAP, TOTVS, Omie, Bling, Sankhya e Senior. A integração é feita via
              API REST; nomes citados são apenas referências de mercado.
            </p>
          </div>
        </section>

        <section id="seguranca" className={styles.sectionAlt} aria-labelledby="seguranca-title">
          <div className={styles.shell}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow2}>Segurança e governança</span>
              <h2 id="seguranca-title">Automação com controle.</h2>
              <p>
                A IA propõe. As regras validam. O humano decide. E tudo fica registrado em uma
                trilha verificável.
              </p>
            </div>

            <div className={styles.securityGrid}>
              <div className={styles.securityList}>
                {securityItems.map((item) => (
                  <article key={item.title} className={styles.securityItem}>
                    <div className={styles.iconBox}>
                      <Icon name={item.icon} size={18} />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>

              <aside className={styles.securityPanel}>
                <span className={styles.panelEyebrow}>Controle no seu ambiente</span>
                <h3>Seus dados, sua política.</h3>
                <p>
                  A extração pode rodar com LLM local e o banco fica na sua infraestrutura. A IA só
                  propõe: nenhuma execução acontece sem validação e, quando necessário, aprovação
                  humana.
                </p>
                <div className={styles.panelChips}>
                  <span className={styles.panelChip}>LLM local</span>
                  <span className={styles.panelChip}>On-premise</span>
                  <span className={styles.panelChip}>Multiempresa</span>
                  <span className={styles.panelChip}>Webhooks assinados</span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="contato" className={styles.ctaSection} aria-labelledby="contato-title">
          <div className={styles.shell}>
            <div className={styles.ctaBox}>
              <div className={styles.ctaCopy}>
                <span className={styles.eyebrow2}>Próximo passo</span>
                <h2 id="contato-title">Tire o PDF do caminho.</h2>
                <p>
                  Veja a demonstração de 5 minutos ou fale com o time para avaliar seus documentos
                  reais.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <a href="#demo" className={styles.btnPrimary}>
                  <Icon name="play" size={16} />
                  Ver demonstração
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={styles.btnGhost}>
                  <Icon name="whatsapp" size={16} />
                  Falar no WhatsApp
                </a>
                <div className={styles.ctaContactLine}>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    WhatsApp: {WHATSAPP_DISPLAY}
                  </a>
                  <span>·</span>
                  <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.shell}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <Link href="/landing" className={styles.brand} aria-label="AIOperator — início">
                <Logo size={30} />
                <span className={styles.brandText}>AIOperator</span>
              </Link>
              <p>
                Pedidos B2B executados com segurança no ERP. IA para extrair, regras para decidir e
                auditoria para provar.
              </p>
            </div>

            <div className={styles.footerCol}>
              <h4>Produto</h4>
              <a href="#problema">O problema</a>
              <a href="#solucao">Solução</a>
              <a href="#demo">Demonstração</a>
              <a href="#cenarios">Cenários</a>
            </div>

            <div className={styles.footerCol}>
              <h4>Integrações</h4>
              <a href="#integracoes">Conector ERP</a>
              <a href="#integracoes">Webhooks</a>
              <a href="#seguranca">IA local</a>
              <a href="#seguranca">Segurança</a>
            </div>

            <div className={styles.footerCol}>
              <h4>Contato</h4>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                WhatsApp: {WHATSAPP_DISPLAY}
              </a>
              <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>
              <Link href="/">Acessar o demo</Link>
              <a href="#demo">Ver demonstração</a>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>© 2026 AIOperator. Ambiente de demonstração.</span>
            <span>Dados ilustrativos. Resultados variam conforme a operação.</span>
          </div>
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className={styles.whatsappFloat}
        aria-label="Falar no WhatsApp"
        title="Falar no WhatsApp"
      >
        <Icon name="whatsapp" size={26} />
      </a>
    </div>
  );
}
