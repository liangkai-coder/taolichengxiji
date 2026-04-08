import { defineConfig } from 'unocss'
import { presetWeapp } from 'unocss-preset-weapp'

export default defineConfig({
  // 设置为 build 模式可以禁用开发模式下的一些特殊规则（如 ?）
  envMode: 'build',
  presets: [
    presetWeapp({
      whRpx: false,
      disabled: false,
      dynamicImport: true,
    }),
  ],
  theme: {
    colors: {
      primary: '#FFD13B',
      primaryDark: '#FFB800',
      accent: '#00C48C',
      accentLight: '#E5F9F4',
      bg: '#F5F7FA',
      card: '#FFFFFF',
      textMain: '#333333',
      textSub: '#888888'
    },
  },
  shortcuts: {
    'flex-center': 'flex justify-center items-center',
    'flex-col-center': 'flex flex-col justify-center items-center',
  },
  preflights: false
})
