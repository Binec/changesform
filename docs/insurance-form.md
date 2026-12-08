# Insurance verification

The landing page uses the fields published at `https://changeswellness.com/verify-insurance/`: name, email, subject, and an optional message. It does not request member IDs, dates of birth, or insurance-card uploads.

At widths of 1024px and above, the form is part of the hero. Smaller screens use a fixed bottom tab and a native modal sheet. All insurance CTAs open the same form. Drafts remain in memory only while the page is open.

## Submission

`src/lib/insuranceSubmission.ts` reads the current public form metadata from the center's WordPress REST API. It checks the published action and extracts the current form token. The visitor's information is not included in this request.

Only a user-initiated, valid submission posts the form to the center's existing HTTPS handler. The center supplies the confirmation or error on its own website. No local success message substitutes for delivery confirmation.

Host this page on the center's domain or an origin permitted by its API. A deployment using a Content Security Policy must permit the center's origin in `connect-src` and `form-action`. If the metadata cannot be loaded, no details are sent; the draft is preserved and the official form and admissions phone number are offered instead.