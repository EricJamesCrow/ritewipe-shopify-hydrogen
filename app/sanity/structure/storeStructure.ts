import {type ListItemBuilder} from 'sanity/structure';
import defineStructure from '../utils/defineStructure';

export default defineStructure<ListItemBuilder>((S) =>
  S.listItem()
    .title('Store Info')
    .schemaType('store')
    .child(
      S.editor().title('Store Info').schemaType('store').documentId('store'),
    ),
);
