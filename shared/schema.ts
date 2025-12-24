import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const pages = pgTable("pages", {
  id: serial("id").primaryKey(),
  content: text("content").notNull(),
  pageOrder: integer("page_order").notNull(),
});

export const gallery = pgTable("gallery", {
  id: serial("id").primaryKey(),
  filename: text("filename").notNull(),
  type: text("type").notNull(), // 'image' or 'video'
  dataUrl: text("data_url").notNull(),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const insertPageSchema = createInsertSchema(pages).omit({ id: true });
export const insertGallerySchema = createInsertSchema(gallery).omit({ id: true, uploadedAt: true });

export type Page = typeof pages.$inferSelect;
export type InsertPage = z.infer<typeof insertPageSchema>;
export type UpdatePage = Partial<InsertPage>;
export type GalleryItem = typeof gallery.$inferSelect;
export type InsertGalleryItem = z.infer<typeof insertGallerySchema>;
