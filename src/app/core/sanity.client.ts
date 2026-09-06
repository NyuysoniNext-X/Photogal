import { createClient } from '@sanity/client';

export const sanityClient = createClient({
  projectId: 'f0a1svvy',    // from sanity.io/manage
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01'
});
