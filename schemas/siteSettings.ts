import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Site Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'homepageStats',
      title: 'Homepage Statistics',
      type: 'object',
      fields: [
        {name: 'happyTravelers', type: 'string', title: 'Happy Travelers', initialValue: '5000+'},
        {name: 'partnerHotels', type: 'string', title: 'Partner Hotels', initialValue: '200+'},
        {name: 'localGuides', type: 'string', title: 'Local Guides', initialValue: '50+'},
        {name: 'yearsExperience', type: 'string', title: 'Years Experience', initialValue: '15+'},
      ],
    }),
    defineField({
      name: 'featuredSections',
      title: 'Featured Sections',
      type: 'object',
      fields: [
        {
          name: 'eat',
          type: 'object',
          title: 'Eat Section',
          fields: [
            {name: 'title', type: 'string', title: 'Title'},
            {name: 'description', type: 'text', title: 'Description'},
            {name: 'image', type: 'image', title: 'Image', options: {hotspot: true}},
          ],
        },
        {
          name: 'stay',
          type: 'object',
          title: 'Stay Section',
          fields: [
            {name: 'title', type: 'string', title: 'Title'},
            {name: 'description', type: 'text', title: 'Description'},
            {name: 'image', type: 'image', title: 'Image', options: {hotspot: true}},
          ],
        },
        {
          name: 'do',
          type: 'object',
          title: 'Do Section',
          fields: [
            {name: 'title', type: 'string', title: 'Title'},
            {name: 'description', type: 'text', title: 'Description'},
            {name: 'image', type: 'image', title: 'Image', options: {hotspot: true}},
          ],
        },
      ],
    }),
    defineField({
      name: 'heroSection',
      title: 'Hero Section',
      type: 'object',
      fields: [
        {name: 'title', type: 'string', title: 'Main Title'},
        {name: 'subtitle', type: 'text', title: 'Subtitle'},
        {name: 'backgroundImage', type: 'image', title: 'Background Image', options: {hotspot: true}},
      ],
    }),
    defineField({
      name: 'sorrentoPageStats',
      title: 'Sorrento Page Statistics',
      type: 'object',
      fields: [
        {name: 'restaurantCount', type: 'number', title: 'Restaurant Count'},
        {name: 'accommodationCount', type: 'number', title: 'Accommodation Count'},
        {name: 'activityCount', type: 'number', title: 'Activity Count'},
      ],
    }),
    defineField({
      name: 'sorrentoIntro',
      title: 'Sorrento Page Introduction',
      type: 'object',
      fields: [
        {name: 'title', type: 'string', title: 'Title'},
        {name: 'description', type: 'text', title: 'Description', rows: 6},
      ],
    }),
    defineField({
      name: 'insiderTips',
      title: 'Insider Tips',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', type: 'string', title: 'Tip Title'},
            {name: 'description', type: 'text', title: 'Tip Description'},
            {name: 'icon', type: 'string', title: 'Icon Name', description: 'Lucide icon name'},
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

