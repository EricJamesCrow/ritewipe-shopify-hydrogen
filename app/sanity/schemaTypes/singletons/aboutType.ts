import {UserIcon} from '@sanity/icons';
import {defineField, defineType} from 'sanity';
import {GROUPS} from '../../constants';

const TITLE = 'About Us';

export const aboutType = defineField({
  name: 'about',
  title: TITLE,
  type: 'document',
  icon: UserIcon,
  groups: GROUPS,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'editorial',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'portableText',
      group: 'editorial',
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'object',
      fields: [
        defineField({
          name: 'image1',
          title: 'Image 1',
          type: 'image',
        }),
        defineField({
          name: 'image2',
          title: 'Image 2',
          type: 'image',
        }),
        defineField({
          name: 'image3',
          title: 'Image 3',
          type: 'image',
        }),
        defineField({
          name: 'image4',
          title: 'Image 4',
          type: 'image',
        }),
        defineField({
          name: 'image5',
          title: 'Image 5',
          type: 'image',
        }),
      ],
      group: 'editorial',
    }),
  ],
  preview: {
    prepare() {
      return {
        media: UserIcon,
        subtitle: 'Index',
        title: TITLE,
      };
    },
  },
});
