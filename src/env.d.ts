/// <reference types="astro/client" />

interface Window {
  __pfTheme: {
    get(): 'neon' | 'terminal';
    set(theme: string): void;
  };
}
