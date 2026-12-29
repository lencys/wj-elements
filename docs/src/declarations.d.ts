interface Window {
  translations?: Map<string, string>;
}

declare namespace JSX {
  interface IntrinsicElements {
    'docs-cards': React.HTMLAttributes<HTMLElement> & { class?: string };
    'device-preview': any;
    'wje-card': any;
    'wje-card-content': any;
    'wje-card-header': any;
    'wje-card-title': any;
    'wje-icon': any;
  }
}
