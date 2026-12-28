import { blogCategories as categories, blogPosts as posts } from './blog-posts';

export interface BlogCategory {
  slug: string;
  label: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  coverImage?: string;
}

export const blogCategories: BlogCategory[] = categories.map(({ slug, label }) => ({
  slug,
  label,
}));

export const blogPosts: BlogPost[] = posts.map((post) => ({
  id: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  date: post.published,
}));
