import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  plan: text("plan").notNull().default("free"), // free, pro_monthly, pro_yearly
  createdAt: timestamp("created_at").defaultNow(),
});

export const captions = pgTable("captions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  content: text("content").notNull(),
  platform: text("platform").notNull(), // instagram, tiktok, twitter, linkedin, facebook
  tone: text("tone").notNull(), // casual, professional, inspirational, witty, educational
  hashtags: text("hashtags").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(),
  readTime: integer("read_time").notNull(), // in minutes
  published: boolean("published").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertCaptionSchema = createInsertSchema(captions).omit({
  id: true,
  createdAt: true,
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  createdAt: true,
});

export const generateCaptionSchema = z.object({
  description: z.string().min(1, "Description is required"),
  platform: z.enum(["instagram", "tiktok", "twitter", "linkedin", "facebook"]),
  tone: z.enum(["casual", "professional", "inspirational", "witty", "educational"]),
});

export const generateHashtagsSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  platform: z.enum(["instagram", "tiktok", "twitter"]),
  count: z.number().min(5).max(30).default(10),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertCaption = z.infer<typeof insertCaptionSchema>;
export type Caption = typeof captions.$inferSelect;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;
export type GenerateCaptionRequest = z.infer<typeof generateCaptionSchema>;
export type GenerateHashtagsRequest = z.infer<typeof generateHashtagsSchema>;
