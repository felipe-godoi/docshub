import type { AppRoute } from "../../app/router";

interface NavLinkOptions {
  href: string;
  label: string;
  route: AppRoute;
  activeRoute: AppRoute;
}

export function renderNavLink({ href, label, route, activeRoute }: NavLinkOptions): string {
  const isActive = route === activeRoute;

  return `
    <a
      href="${href}"
      class="ui-nav-pill"
      data-active="${isActive ? "true" : "false"}"
      ${isActive ? 'aria-current="page"' : ""}
    >
      ${label}
    </a>
  `;
}
