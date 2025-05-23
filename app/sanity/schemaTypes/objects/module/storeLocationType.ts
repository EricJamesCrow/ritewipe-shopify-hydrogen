import {defineField} from 'sanity';

export const storeLocationType = defineField({
  name: 'storeLocation',
  title: 'Store Location',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
    }),
    defineField({
      name: 'mapLink',
      title: 'Map Link',
      type: 'url',
    }),
    defineField({
      name: 'hours',
      title: 'Hours',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
    }),
    defineField({
      name: 'alt',
      title: 'Alt Text for Image',
      type: 'string',
    }),
  ],
});
