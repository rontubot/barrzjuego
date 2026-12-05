import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.barrz.freestyle',
  appName: 'Barrz Freestyle',
  webDir: 'dist',
  server: {
    cleartext: true,
    androidScheme: 'https',
    allowNavigation: [
      'barrzjuego.com',
      '*.barrzjuego.com',
      'open.spotify.com',
      'api.spotify.com',
      '*.scdn.co',
      '*.spotifycdn.com',
      'spclient.wg.spotify.com'
    ]
  },
  plugins: {
    GoogleAuth: {
      scopes: ['profile', 'email'],
      serverClientId: '177060937679-3kiuops35o790c865ccmplieprf79kik.apps.googleusercontent.com',
      forceCodeForRefreshToken: true
    }
  },
  android: {
    allowMixedContent: true,
    captureInput: true,
    webContentsDebuggingEnabled: false
  }
};

export default config;

