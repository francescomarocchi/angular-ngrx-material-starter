import { InjectionToken } from '@angular/core';

export interface ShellBrandConfig {
  logo: string;
  shortTitle: string;
  longTitle: string;
}

export interface ShellNavigationItem {
  link: string;
  label: string;
}

export interface ShellFooterLink {
  label: string;
  href: string;
}

export interface ShellVersionInfo {
  version: string;
  envName?: string;
  isProd: boolean;
}

export interface ShellConfig {
  brand: ShellBrandConfig;
  navigation: ShellNavigationItem[];
  footerLinks?: ShellFooterLink[];
  version?: ShellVersionInfo;
  /**
   * Ordered list of translation resource prefixes. The shell merges all
   * resources for the active language, so apps can ship their own bundles
   * alongside the shell translations.
   */
  translationPrefixes?: string[];
}

export const SHELL_CONFIG = new InjectionToken<ShellConfig>('SHELL_CONFIG');
