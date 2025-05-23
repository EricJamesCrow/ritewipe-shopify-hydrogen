import {type ListItemBuilder, type StructureResolver} from 'sanity/structure';
import collections from './collectionStructure';
import colorThemes from './colorThemeStructure';
import home from './homeStructure';
import navbar from './navbarStructure';
import about from './aboutStructure';
import store from './storeStructure';
import contact from './contactStructure';
import footer from './footerStructure';
import pages from './pageStructure';
import products from './productStructure';
import settings from './settingStructure';

/**
 * Structure overrides
 *
 * Sanity Studio automatically lists document types out of the box.
 * With this custom structure we achieve things like showing the `home`
 * and `settings` document types as singletons, and grouping product details
 * and variants for easy editorial access.
 *
 * You can customize this even further as your schema types progress.
 * To learn more about structure builder, visit our docs:
 * https://www.sanity.io/docs/overview-structure-builder
 */

// If you add document types to structure manually, you can add them to this function to prevent duplicates in the root pane
const hiddenDocTypes = (listItem: ListItemBuilder) => {
  const id = listItem.getId();

  if (!id) {
    return false;
  }

  return ![
    'collection',
    'colorTheme',
    'home',
    'navbar',
    'about',
    'store',
    'contact',
    'footer',
    'media.tag',
    // 'page',
    'product',
    'productVariant',
    // 'settings',
  ].includes(id);
};

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      home(S, context),
      navbar(S, context),
      about(S, context),
      store(S, context),
      contact(S, context),
      footer(S, context),
      // pages(S, context),
      S.divider(),
      collections(S, context),
      products(S, context),
      S.divider(),
      // colorThemes(S, context),
      // S.divider(),
      // settings(S, context),
      // S.divider(),
      // ...S.documentTypeListItems().filter(hiddenDocTypes),
    ]);
