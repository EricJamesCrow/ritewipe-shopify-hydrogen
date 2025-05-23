import {DocumentIcon} from '@sanity/icons';
import {defineField} from 'sanity';
import {GROUPS} from '../../constants';

const TITLE = 'Footer';

export const customFooterType = defineField({
  name: 'footer',
  title: TITLE,
  type: 'document',
  icon: DocumentIcon,
  groups: GROUPS,
  fields: [
    defineField({
      name: 'shop',
      title: 'Shop',
      type: 'array',
      of: [{type: 'navigationSubItem'}],
    }),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'array',
      of: [{type: 'navigationSubItemStr'}],
    }),
    defineField({
      name: 'connect',
      title: 'Connect',
      type: 'array',
      of: [{type: 'navigationSubItemStr'}],
    }),
  ],
  preview: {
    prepare() {
      return {
        media: DocumentIcon,
        subtitle: 'Index',
        title: TITLE,
      };
    },
  },
});
