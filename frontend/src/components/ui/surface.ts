type CardTone = "default" | "soft" | "accent" | "selected";
type BannerTone = "info" | "success" | "warning" | "error";
type BadgeTone = "neutral" | "brand" | "success" | "warning" | "danger";

interface CardOptions {
  children: string;
  tone?: CardTone;
  className?: string;
  tag?: "div" | "section" | "article" | "aside";
}

interface PageIntroOptions {
  eyebrow: string;
  title: string;
  description: string;
  meta?: string[];
  actions?: string;
}

export function renderCard({ children, tone = "default", className = "", tag = "div" }: CardOptions): string {
  const toneClass = {
    default: "",
    soft: "ui-card--soft",
    accent: "ui-card--accent",
    selected: "ui-card--selected"
  }[tone];

  const classes = ["ui-card", toneClass, className].filter(Boolean).join(" ");

  return `<${tag} class="${classes}"><div class="ui-card__body">${children}</div></${tag}>`;
}

export function renderPageIntro({ eyebrow, title, description, meta = [], actions = "" }: PageIntroOptions): string {
  const metaMarkup = meta.length > 0
    ? `<div class="ui-meta-cluster">${meta.join("")}</div>`
    : "";

  return `
    <div class="ui-page-head">
      <div class="ui-page-head__copy">
        <p class="ui-eyebrow">${eyebrow}</p>
        <h2 class="ui-section-title">${title}</h2>
        <p class="ui-section-copy">${description}</p>
        ${metaMarkup}
      </div>
      ${actions ? `<div>${actions}</div>` : ""}
    </div>
  `;
}

export function renderFeedbackBanner(message: string, tone: BannerTone = "info"): string {
  return `<div class="ui-banner ui-banner--${tone}">${message}</div>`;
}

export function renderBadge(label: string, tone: BadgeTone = "neutral"): string {
  const toneClass = tone === "neutral" ? "" : `ui-badge--${tone}`;
  return `<span class="ui-badge ${toneClass}">${label}</span>`;
}
