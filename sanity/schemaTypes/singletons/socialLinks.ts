import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "socialLinks",
  title: "Social links",
  type: "document",
  description: "The social media links shown on the Contact page.",
  fields: [
    defineField({
      name: "links",
      title: "Links",
      type: "array",
      of: [defineArrayMember({ type: "socialLink" })],
      description: "One entry per social platform (Instagram, Facebook, etc).",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Social links" };
    },
  },
});
