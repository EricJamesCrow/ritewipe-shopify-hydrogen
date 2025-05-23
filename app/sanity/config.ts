import {defineConfig, isDev, type SingleWorkspace} from 'sanity';
import {presentationTool} from 'sanity/presentation';
import {structureTool} from 'sanity/structure';

import {schemaTypes} from './schemaTypes';
import {structure} from './structure';

import {visionTool} from '@sanity/vision';
import {colorInput} from '@sanity/color-input';
import {imageHotspotArrayPlugin} from 'sanity-plugin-hotspot-array';
import {media, mediaAssetSource} from 'sanity-plugin-media';
import {customDocumentActions} from './plugins/customDocumentActions';
import Navbar from './components/studio/Navbar';
const {theme} = (await import(
  // @ts-expect-error -- TODO setup themer.d.ts to get correct typings
  'https://themer.sanity.build/api/hues?preset=pink-synth'
)) as {theme: import('sanity').StudioTheme};

const devOnlyPlugins = [visionTool()];

type SanityConfig = Pick<
  SingleWorkspace,
  'projectId' | 'dataset' | 'title' | 'basePath'
>;

export function defineSanityConfig(config: SanityConfig) {
  return defineConfig({
    name: 'default',
    title: 'Xandra Swimwear',
    theme,
    ...config,
    plugins: [
      presentationTool({
        previewUrl: {
          previewMode: {
            enable: '/resource/preview',
          },
        },
      }),
      structureTool({structure}),
      colorInput(),
      imageHotspotArrayPlugin(),
      customDocumentActions(),
      media(),
      ...(isDev ? devOnlyPlugins : []),
    ],

    schema: {
      types: schemaTypes,
    },

    form: {
      file: {
        assetSources: (previousAssetSources) => {
          return previousAssetSources.filter(
            (assetSource) => assetSource !== mediaAssetSource,
          );
        },
      },
      image: {
        assetSources: (previousAssetSources) => {
          return previousAssetSources.filter(
            (assetSource) => assetSource === mediaAssetSource,
          );
        },
      },
    },

    studio: {
      components: {
        navbar: Navbar,
      },
    },
  });
}
