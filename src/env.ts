import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  GA_MEASUREMENT_ID: {
    description: 'The Google Analytics 4 measurement id. The analytics are off without it.',
    public: true,
    schema: (value) => value || undefined,
  },
});
