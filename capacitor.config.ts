import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.savannah.studio',
  appName: 'Savannah Studio',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
    backgroundColor: '#0B0D10',
    allowMixedContent: false,
  },
};

export default config;
