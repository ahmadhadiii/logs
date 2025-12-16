import type { Blog as PrismaBlog } from '@prisma/client';

export class Blog implements PrismaBlog {
  id: number;
  title: string;
  content: string 
  published: boolean 
  authorId: number;
}

