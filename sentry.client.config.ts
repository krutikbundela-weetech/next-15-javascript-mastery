import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://10d21f2dc8a68f89f14c4e60d9770776@o4508657235984384.ingest.us.sentry.io/4508657246142465",
  integrations: [
    Sentry.feedbackIntegration({
      // Additional SDK configuration goes in here, for example:
      colorScheme: "system",
      isNameRequired: true,
      isEmailRequired: true,
    }),
  ],
});
