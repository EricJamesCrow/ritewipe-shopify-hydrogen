import {type ListItemBuilder} from 'sanity/structure';
import defineStructure from '../utils/defineStructure';

export default defineStructure<ListItemBuilder>((S) =>
  S.listItem()
    .title('Navbar')
    .schemaType('navbar')
    .child(
      S.editor().title('Navbar').schemaType('navbar').documentId('navbar'),
    ),
);
