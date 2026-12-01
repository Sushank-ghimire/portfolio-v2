export interface BlogFrontmatter {
  title: string;
  description: string;
  /** ISO date string: YYYY-MM-DD */
  date: string;
  category: string;
  tags: string[];
  published: boolean;
  cover?: string;
  /** ISO date string: YYYY-MM-DD */
  updatedAt?: string;
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  readingTime: string;
}

export interface BlogPostWithContent extends BlogPost {
  content: string;
}
