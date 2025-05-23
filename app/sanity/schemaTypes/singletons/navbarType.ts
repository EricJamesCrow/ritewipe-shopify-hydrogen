import {MenuIcon} from '@sanity/icons';
import {defineField} from 'sanity';
import {GROUPS} from '../../constants';

const TITLE = 'Navbar';

export const navbarType = defineField({
  name: 'navbar',
  title: TITLE,
  type: 'document',
  icon: MenuIcon,
  groups: GROUPS,
  fields: [
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{type: 'navigationCategory'}],
      validation: (Rule) =>
        Rule.min(2).max(2).error('You must select exactly 2 categories.'),
    }),
    defineField({
      name: 'pages',
      title: 'Pages',
      type: 'array',
      of: [{type: 'navigationSubItem'}],
      validation: (Rule) =>
        Rule.min(3).max(3).error('You must select exactly 3 pages.'),
    }),
  ],
  preview: {
    prepare() {
      return {
        media: MenuIcon,
        subtitle: 'Index',
        title: TITLE,
      };
    },
  },
});
