// uno.config.ts
import {
  defineConfig,
  presetUno,
  presetWind4,
  presetTypography,
  transformerVariantGroup,
  transformerDirectives,
} from 'unocss';
import type { Variant } from 'unocss';

// Mobile-only variant: applies below the `sm` breakpoint (640px).
const mvVariant: Variant = {
  name: 'mv',
  match: (matcher) => {
    if (!matcher.startsWith('mv:')) return;
    return {
      matcher: matcher.slice(3),
      handle: (input, next) =>
        next({ ...input, parent: '@media (max-width: 639.98px)', parentOrder: 3500 }),
    };
  },
};

export default defineConfig({
  presets: [presetWind4(), presetUno(), presetTypography()],
  transformers: [transformerVariantGroup(), transformerDirectives()],
  variants: [mvVariant],
  theme: {
    breakpoint: {
      sm: '40rem',
      md: '48rem',
      lg: '64rem',
      xl: '80rem',
      '2xl': '96rem',
      gbl: '0px',
    },
  },
});
