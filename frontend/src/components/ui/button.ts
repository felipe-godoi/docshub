export type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";

interface ButtonOptions {
  label: string;
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
  attrs?: string;
  loading?: boolean;
}

export function renderButton({
  label,
  variant = "primary",
  type = "button",
  attrs = "",
  loading = false
}: ButtonOptions): string {
  const className = [
    "ui-button",
    `ui-button--${variant}`,
    loading ? "ui-button--loading" : ""
  ]
    .filter(Boolean)
    .join(" ");

  return `<button type="${type}" class="${className}" ${attrs}>${label}</button>`;
}

export function renderActionGroup(children: string): string {
  return `<div class="ui-actions">${children}</div>`;
}
