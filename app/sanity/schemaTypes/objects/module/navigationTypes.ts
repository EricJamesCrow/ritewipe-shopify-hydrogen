import {defineField, defineType} from 'sanity';

export const navigationSubItemType = defineType({
  name: 'navigationSubItem',
  title: 'Navigation Sub Item',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'link',
      type: 'linkInternal',
    }),
  ],
});

export const navigationSubItemStringType = defineType({
  name: 'navigationSubItemStr',
  title: 'Navigation Sub Item',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'href',
      type: 'string',
    }),
  ],
});

export const navigationSectionType = defineType({
  name: 'navigationSection',
  title: 'Navigation Section',
  type: 'object',
  fields: [
    defineField({
      name: 'id',
      title: 'ID',
      type: 'string',
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [{type: 'navigationSubItem'}],
    }),
  ],
});

export const featuredItemType = defineType({
  name: 'featuredItem',
  title: 'Featured Item',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'link',
      type: 'linkInternal',
    }),
    defineField({
      name: 'imageSrc',
      title: 'Image Source',
      type: 'image',
    }),
    defineField({
      name: 'imageAlt',
      title: 'Image Alt Text',
      type: 'string',
    }),
  ],
});

export const navigationCategoryType = defineType({
  name: 'navigationCategory',
  title: 'Navigation Category',
  type: 'object',
  fields: [
    defineField({
      name: 'id',
      title: 'ID',
      type: 'string',
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'featured',
      title: 'Featured Items',
      type: 'array',
      of: [{type: 'featuredItem'}],
      validation: (Rule) =>
        Rule.min(2).max(2).error('You must select exactly two featured items.'),
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [{type: 'navigationSection'}],
      validation: (Rule) =>
        Rule.min(3).max(3).error('You must select exactly three sections.'),
    }),
  ],
});
