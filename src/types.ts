// src/types.ts
export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  description?: string;
  cover_image?: string;
}
