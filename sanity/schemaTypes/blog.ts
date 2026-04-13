import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'blogPost',
  title: 'Bibliothica Blog Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'scrollLabel',
      title: 'Scroll Label',
      type: 'string',
      description: 'E.g., "Scroll I · Market Wisdom"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gist',
      title: 'Gist / Summary',
      type: 'text',
      description: 'The short paragraph shown on the front of the scroll.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Add keyword tags (e.g., "Bitcoin", "Philosophy")',
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        }
      ]
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
      subtitle: 'scrollLabel',
    },
  },
})
