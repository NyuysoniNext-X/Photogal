export const photo = {
  name: 'photo',
  title: 'Photo / Video',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'image',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Used as poster for videos and thumbnail in the grid.'
    },
    {
      name: 'video',
      title: 'Video File',
      type: 'file',
      options: {
        accept: ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']
      },
      description: 'Optional video. If provided, the gallery will play it instead of the image.'
    },
    {
      name: 'caption',
      title: 'Caption',
      type: 'text',
      rows: 3
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Nature', value: 'nature' },
          { title: 'Farm & Agriculture', value: 'farm' },
          { title: 'Portraits', value: 'portraits' },
          { title: 'Street', value: 'street' },
          { title: 'Architecture', value: 'architecture' },
          { title: 'Abstract', value: 'abstract' },
        ],
        layout: 'radio'
      },
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false
    },
    {
      name: 'dateTaken',
      title: 'Date Taken',
      type: 'date'
    }
  ]
};
