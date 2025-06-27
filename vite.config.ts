import {defineConfig} from 'vite';
import {hydrogen} from '@shopify/hydrogen/vite';
import {oxygen} from '@shopify/mini-oxygen/vite';
import {vitePlugin as remix} from '@remix-run/dev';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [
    hydrogen(),
    oxygen(),
    remix({
      future: {
        // Step 1: Add support for v3_routeConfig
        v3_routeConfig: true,
        // Step 2: Enable v3_singleFetch
        v3_singleFetch: true,
        // Step 3: Enable v3_lazyRouteDiscovery
        v3_lazyRouteDiscovery: true,
        // Keep existing future flags
        v3_fetcherPersist: true,
        v3_relativeSplatpath: true,
      },
      presets: [hydrogen.preset()],
      appDirectory: 'app',
      serverBuildPath: 'dist/worker/index.js',
      assetsBuildDirectory: 'dist/client',
      publicPath: (process.env.HYDROGEN_ASSET_BASE_URL ?? '/') + 'build/',
    }),
    tsconfigPaths(),
  ],
  build: {
    assetsInlineLimit: 0,
  },
});
