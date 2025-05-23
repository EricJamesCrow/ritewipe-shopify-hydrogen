import {EnvelopeIcon} from '@sanity/icons';
import {defineField} from 'sanity';
import {GROUPS} from '../../constants';

const TITLE = 'Contact Us';

export const contactType = defineField({
  name: 'contact',
  title: TITLE,
  type: 'document',
  icon: EnvelopeIcon,
  groups: GROUPS,
  fields: [
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      group: 'editorial',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'editorial',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      group: 'editorial',
    }),
  ],
  preview: {
    prepare() {
      return {
        media: EnvelopeIcon,
        subtitle: 'Index',
        title: TITLE,
      };
    },
  },
});
