/*
 * Client testimonials for the home page. Only real clients, quoted with their permission.
 *
 * STORIES fill "Don't take our word for it", the photo cards that scroll sideways. Each needs a photo of that person:
 * put it in public/images/ and give its path, e.g. "/images/clients/jane-doe.webp" (portrait, 4:5, about 800 px wide).
 * QUOTES fill the "More customer love" wall. Each person gets their initials on one of six colours, given out in
 * list order. Six show first (three on a phone), then "View more".
 *
 * A section with no entries is left off the page, so nothing half-finished goes live. Example entry:
 *
 *   { quote: "They sent five people in the first week and we hired two of them.", name: "Jane Doe",
 *     title: "CTO", company: "Acme" },
 */
export type Testimonial = {
  /** Their words, without quote marks. */
  quote: string;
  name: string;
  title: string;
  company: string;
  /** Only for STORIES: the path of their photo under public/. */
  photo?: string;
};

export const STORIES: Testimonial[] = [];

export const QUOTES: Testimonial[] = [];
