export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  image: string;
  tags: string[];
  readTime: string;
  linkedinUrl?: string; // Link to the original LinkedIn post
}
