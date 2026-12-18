import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "packageTier",
  title: "Package",
  type: "object",
  description: "One hosting package/pricing tier.",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "internationalizedArrayString",
      description: "Package name.",
    }),
    defineField({
      name: "price",
      title: "Price line",
      type: "internationalizedArrayString",
      description: 'E.g. "Price: 2000 kr. ex VAT".',
    }),
    defineField({
      name: "items",
      title: "Details",
      type: "array",
      of: [defineArrayMember({ type: "bulletText" })],
      description:
        "Bullet list of what's included and the time window.",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      const en = (title as { _key: string; language?: string; value?: string }[] | undefined)?.find(
        (v) => v.language === "en" || v._key === "en",
      );
      return { title: en?.value ?? "(untitled package)" };
    },
  },
});
