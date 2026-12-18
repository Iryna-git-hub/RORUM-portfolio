import { defineField, defineType } from "sanity";

// Singleton (one document, fixed id "siteSettings" — see structure.ts).
// Company/legal fields (CVR, registered name, canonical website) are not
// localized: they're facts, not editorial copy.
export default defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  description:
    "Site-wide settings: legal company details, default SEO fallback, and the optional announcement banner.",
  groups: [
    { name: "org", title: "Organization", default: true },
    { name: "seo", title: "Default SEO" },
    { name: "announcement", title: "Announcement" },
  ],
  fields: [
    defineField({
      name: "companyName",
      title: "Legal company name",
      type: "string",
      group: "org",
      description: "The registered company name.",
    }),
    defineField({
      name: "cvr",
      title: "CVR number",
      type: "string",
      group: "org",
      description: "Danish company registration number.",
    }),
    defineField({
      name: "website",
      title: "Public website domain",
      type: "string",
      group: "org",
      description: 'E.g. "ro-rum.dk" — shown as text in the privacy policy, not a link.',
    }),
    defineField({
      name: "siteUrl",
      title: "Canonical site URL (fixed, not used by the site)",
      type: "url",
      group: "org",
      readOnly: true,
      initialValue: "https://ro-rum.dk",
      description:
        "Fixed infrastructure, not an editable setting — the site's live web address for canonical/hreflang/Open Graph URLs and the sitemap is set up separately by the development team when the site is deployed, regardless of this field's value. Kept read-only for reference; edit \"Public website domain\" above for display text instead.",
    }),
    defineField({
      name: "defaultSeo",
      title: "Default SEO",
      type: "seo",
      group: "seo",
      description: "Used as a fallback for any page/document without its own SEO fields filled in.",
    }),
    defineField({
      name: "announcementEnabled",
      title: "Show announcement banner",
      type: "boolean",
      group: "announcement",
      initialValue: false,
      description: "Turn the site-wide announcement banner on or off.",
    }),
    defineField({
      name: "announcementText",
      title: "Announcement text",
      type: "internationalizedArrayString",
      group: "announcement",
      description: "The announcement banner's text.",
      hidden: ({ document }) => !document?.announcementEnabled,
    }),
    defineField({
      name: "announcementLink",
      title: "Announcement link (optional)",
      type: "ctaLink",
      group: "announcement",
      description: "Optional button/link inside the announcement banner.",
      hidden: ({ document }) => !document?.announcementEnabled,
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site settings" };
    },
  },
});
