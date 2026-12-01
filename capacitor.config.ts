import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.egcho",
  appName: "Egcho",
  webDir: "web/dist",
  server: {
    androidScheme: "https",
  },
  plugins: {
    CapacitorHttp: {
      enabled: true,
    },
    SplashScreen: {
      launchShowDuration: 700,
      backgroundColor: "#F3F0EA",
      showSpinner: false,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#F3F0EA",
    },
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
