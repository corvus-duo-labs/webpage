// Content rules
//
// todo("NAME")   information nobody has supplied yet. Shows as [NAME].
// draft: true    text that was written for you and still needs a founder's yes.
//
// `npm run build` refuses to finish while either is present, so neither can go
// live by accident. `npm run build:preview` allows both.
export const todo = (label: string) => `[${label}]`;

export const isPlaceholder = (text: string) => text.startsWith("[");

export const isPreview =
  process.env.ALLOW_PLACEHOLDERS === "1" || process.env.NODE_ENV === "development";
