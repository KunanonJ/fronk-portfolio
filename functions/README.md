# Cloud Functions (Gen 2)

Deploy a Firestore `onDocumentCreated` trigger for `contacts/{id}` that sends email via Resend, per project infrastructure rules.

1. Initialize Firebase in this repo (`firebase init functions`) if not already present.
2. Use `firebase-functions/v2/firestore` and Secret Manager for `RESEND_API_KEY`.
3. Keep the handler minimal: validate payload, call Resend, log failures to Cloud Logging.

This directory is a placeholder until Firebase is wired to your GCP project.
