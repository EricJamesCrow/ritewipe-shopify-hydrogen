import {ClockIcon} from '@sanity/icons';
import {defineField} from 'sanity';
import {GROUPS} from '../../constants';

const TITLE = 'Store Info';

export const storeType = defineField({
  name: 'store',
  title: TITLE,
  type: 'document',
  icon: ClockIcon,
  groups: GROUPS,
  fields: [
    defineField({
      name: 'storeLocation',
      title: 'Store Locations',
      type: 'array',
      of: [{type: 'storeLocation'}],
      group: 'editorial',
      validation: (Rule) =>
        Rule.min(3).error('You must select at least three store locations.'),
    }),
  ],
  preview: {
    prepare() {
      return {
        media: ClockIcon,
        subtitle: 'Index',
        title: TITLE,
      };
    },
  },
});
