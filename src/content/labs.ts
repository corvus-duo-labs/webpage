export type Article = { title: string; category: string; date: string; summary: string; href: string };

// The Labs link appears in the navigation once this list has an entry.
export const articles: Article[] = [];

export const labCategories = [
  "Engineering",
  "Systems",
  "Automation",
  "Artificial Intelligence",
  "Product Development",
  "Research & Experiments",
];
