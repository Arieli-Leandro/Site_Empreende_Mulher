/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

//Visual do projeto
export const cores = {
  rosaEscuro: '#C2185B',
  rosaMedio: '#E0568D',
  rosaClaro: '#FBD3E3',
  rosaMuitoClaro: '#FFF5F9', // fundo suave das seções claras
  roxoEscuro: '#340d37',
  preto_azulado: '#1A0B1F',
  preto: '#000000',
  branco: '#FFFFFF',
};

export const coresTransicaoA = {
  MagentaEscuro: '#ac0053',
  MagentaClaro: '#c0005c',
  RosaEscuro: '#d30066',
  RosaClaro: '#e7006f',
  Chiclete: '#fa0079',
  VinhoEscuro: '#4a0024',
  VinhoClaro: '#5e002d',
  MeioTermoVinho: '#850040',
  RosaMeioTermo: '#980049',
  SoftBlush: '#ffdbdb',
  PastelPink: '#fdc3d1',
  BabyPink: '#fda8bf',
  BubblegumTint: '#fb8cac',
  BubblegumPink: '#ff5c89',
}
