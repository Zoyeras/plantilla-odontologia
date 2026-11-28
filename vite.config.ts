import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';
import { clinicConfig } from './src/config/clinicConfig.ts';

function clinicHtmlMetaPlugin(): Plugin {
  const replacements: Record<string, string> = {
    __CLINIC_NAME__: clinicConfig.clinicName,
    __SEO_TITLE__: clinicConfig.seo.title,
    __SEO_DESCRIPTION__: clinicConfig.seo.description,
    __THEME_COLOR__: clinicConfig.theme.primaryDark,
  };

  return {
    name: 'clinic-html-meta',
    transformIndexHtml(html) {
      return Object.entries(replacements).reduce(
        (result, [token, value]) => result.replaceAll(token, value),
        html,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), clinicHtmlMetaPlugin()],
});
