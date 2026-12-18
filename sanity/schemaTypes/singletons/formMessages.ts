import { defineArrayMember, defineField, defineType } from "sanity";

// Singleton. Only the strings genuinely shared across every form on the site
// (Contact, Catering inquiry, booking/decoration inquiry, Volunteer,
// application modal). Each form's own success/"thank you" copy is
// page-specific content and lives on that page's own document instead —
// see e.g. `contactPage.successMessage`.
export default defineType({
  name: "formMessages",
  title: "Shared form messages",
  type: "document",
  description:
    "Text shared across every form on the site (field labels, validation messages, the FAQ prompt, the Privacy Policy popup's buttons). Each form's own title/success message lives on its own page instead.",
  fields: [
    defineField({
      name: "requiredFieldTemplate",
      title: "Required-field message",
      type: "internationalizedArrayString",
      description:
        'Use "{field}" as a placeholder for the field\'s label, e.g. "{field} is required."',
    }),
    defineField({
      name: "invalidEmailMessage",
      title: "Invalid email message",
      type: "internationalizedArrayString",
      description: "Shown when the email field doesn't look valid.",
    }),
    defineField({
      name: "privacyConsentRequiredMessage",
      title: "Privacy consent required message",
      type: "internationalizedArrayString",
      description: "Shown when a form is submitted without checking the privacy consent box.",
    }),
    defineField({
      name: "privacyConsentPrefixText",
      title: "Privacy consent checkbox prefix text",
      type: "internationalizedArrayString",
      description:
        'The text before the "Privacy Policy" link/button, e.g. "I have read and agree to the" — the policy\'s own title (legalPage "privacy-policy") supplies the link text itself, so it isn\'t duplicated here.',
    }),
    defineField({
      name: "faqQuestion",
      title: "FAQ inline prompt question",
      type: "internationalizedArrayString",
      description: 'E.g. "Have questions?" — used by the FAQ prompt on catering/decoration/host-at-rorum sections.',
    }),
    defineField({
      name: "faqLabel",
      title: "FAQ inline prompt link label",
      type: "internationalizedArrayString",
      description: 'E.g. "Read our FAQs".',
    }),
    defineField({
      name: "fullNameLabel",
      title: "\"Full Name\" field label",
      type: "internationalizedArrayString",
      description: 'E.g. "Full Name".',
    }),
    defineField({
      name: "phoneLabel",
      title: "\"Phone number\" field label",
      type: "internationalizedArrayString",
      description: 'E.g. "Phone number".',
    }),
    defineField({
      name: "emailLabel",
      title: "\"Email\" field label",
      type: "internationalizedArrayString",
      description: 'E.g. "Email".',
    }),
    defineField({
      name: "messageLabel",
      title: "\"Message\" field label",
      type: "internationalizedArrayString",
      description: 'E.g. "Message".',
    }),
    defineField({
      name: "eventDateLabel",
      title: "\"Event date\" field label",
      type: "internationalizedArrayString",
      description: 'E.g. "Event date".',
    }),
    defineField({
      name: "agreeButtonLabel",
      title: "Privacy Policy modal \"agree\" button",
      type: "internationalizedArrayString",
      description: 'E.g. "I Have Read and Agree".',
    }),
    defineField({
      name: "closeLabel",
      title: "Generic \"Close\" label",
      type: "internationalizedArrayString",
      description: 'E.g. "Close" — used for close buttons across popups.',
    }),
    defineField({
      name: "successTitle",
      title: "Success title",
      type: "internationalizedArrayString",
      description:
        'Title shown after a form is submitted successfully, e.g. "Thank you!" — shared by every form\'s success popup (each form\'s own message text below it stays specific to that form).',
    }),
    defineField({
      name: "doneLabel",
      title: "Done button",
      type: "internationalizedArrayString",
      description:
        'Label for the primary button in the successful-submission message, e.g. "Done".',
    }),
    defineField({
      name: "copyLabel",
      title: "Generic \"Copy\" button label",
      type: "internationalizedArrayString",
      description: 'E.g. "Copy" — used to copy bank details.',
    }),
    defineField({
      name: "copiedLabel",
      title: "Generic \"Copied\" confirmation label",
      type: "internationalizedArrayString",
      description: 'E.g. "Copied" — shown briefly after copying.',
    }),
    defineField({
      name: "packageLabel",
      title: "\"Package\" field label (booking form)",
      type: "internationalizedArrayString",
      description: 'E.g. "Package".',
    }),
    defineField({
      name: "selectPackagePlaceholder",
      title: "\"Select package\" placeholder option (booking form)",
      type: "internationalizedArrayString",
      description: 'E.g. "Select package".',
    }),
    defineField({
      name: "eventTimeLabel",
      title: "\"Event time\" field label (booking form)",
      type: "internationalizedArrayString",
      description: 'E.g. "Event time".',
    }),
    defineField({
      name: "numberOfPeopleLabel",
      title: "\"Number of people\" field label (booking form)",
      type: "internationalizedArrayString",
      description: 'E.g. "Number of people".',
    }),
    defineField({
      name: "guestsPlaceholder",
      title: "\"Approx. number\" placeholder (booking form)",
      type: "internationalizedArrayString",
      description: 'E.g. "Approx. number".',
    }),
    defineField({
      name: "additionalServicesLabel",
      title: "\"Additional services\" fieldset legend (booking form)",
      type: "internationalizedArrayString",
      description: 'E.g. "Additional services".',
    }),
    defineField({
      name: "commentLabel",
      title: "\"Comment\" field label (booking form)",
      type: "internationalizedArrayString",
      description: 'E.g. "Comment".',
    }),
    defineField({
      name: "guestsRangeMessage",
      title: "Guest-count out-of-range validation message (booking form)",
      type: "internationalizedArrayString",
      description: 'E.g. "Please enter a whole number between 1 and 12." (RORUM holds up to 12 guests.)',
    }),
    // The fields above predate this project's Sanity Content-Lake attribute-
    // path cap and were "cheap" when added. Everything below was added later,
    // once the project was already close to that cap — modeled as one array
    // of {key, value} pairs (see objects/keyedString.ts) instead of one named
    // field per string, since a named field per label would each count
    // separately toward the cap, while every array row here reuses the same
    // two shared paths regardless of how many labels exist. Keys used:
    // invalidPhoneMessage, sendingLabel, sendApplicationLabel,
    // formNotConfiguredMessage, formSubmitFailedMessage,
    // contactFormMessagePlaceholder, contactFallbackNote.
    // (successTitle/doneLabel were briefly added here, then promoted to
    // first-class fields above — see git history if that row-based approach
    // is ever relevant again; production's extraLabels never actually
    // contained rows for those two keys, so nothing needed to be removed.
    // fileRequiredMessage/fileTypeMessage/fileSizeMessage/uploadCvLabel/
    // removeFileLabel/shortMessageLabel/submitCvLabel were the Work With Us
    // CV-upload form's own labels — removed along with that architecture
    // when Work With Us became a fully text-based application form; see git
    // history and scripts/migrate-work-with-us-application-form.ts.
    // applicationSentLabel became dead once VolunteerApplicationForm's submit
    // button stopped showing a post-success label state — removed along with
    // that change; see scripts/migrate-remove-cv-form-messages.ts.)
    defineField({
      name: "extraLabels",
      title: "Additional shared labels",
      type: "array",
      of: [defineArrayMember({ type: "keyedString" })],
      description:
        "More shared form text (volunteer form button states, contact form). Each row is identified by its key — do not rename keys or add rows with new keys.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Shared form messages" };
    },
  },
});
