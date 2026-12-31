import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: {
    wood: '#A66B42', parchment: '#FFF1D2', strawberry: '#F26D85', sunshine: '#F9D65C',
    meadow: '#79BA65', sky: '#79C9E8', lavender: '#B39AE6', chocolate: '#65432D'
  } } },
  plugins: []
};
export default config;
