import { type User, type InsertUser, type Caption, type InsertCaption, type BlogPost, type InsertBlogPost } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Captions
  createCaption(caption: InsertCaption): Promise<Caption>;
  getUserCaptions(userId: string): Promise<Caption[]>;
  
  // Blog Posts
  getBlogPosts(published?: boolean): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private captions: Map<string, Caption>;
  private blogPosts: Map<string, BlogPost>;

  constructor() {
    this.users = new Map();
    this.captions = new Map();
    this.blogPosts = new Map();
    
    // Seed some blog posts
    this.seedBlogPosts();
  }

  private seedBlogPosts() {
    const posts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "10 Caption Writing Tips That Actually Work",
        slug: "caption-writing-tips-that-work",
        excerpt: "Master the art of caption writing with these proven strategies that will boost your engagement and grow your following.",
        content: `<h2>Introduction</h2><p>Writing compelling captions is an art form that can make or break your social media presence...</p>`,
        category: "Tips",
        readTime: 5,
        published: true,
        createdAt: new Date("2023-12-15")
      },
      {
        id: randomUUID(),
        title: "Instagram Algorithm Changes 2024",
        slug: "instagram-algorithm-changes-2024",
        excerpt: "Stay ahead of the latest Instagram algorithm updates and learn how to adapt your content strategy for maximum reach.",
        content: `<h2>Algorithm Overview</h2><p>Instagram's algorithm continues to evolve...</p>`,
        category: "Algorithm",
        readTime: 8,
        published: true,
        createdAt: new Date("2023-12-12")
      },
      {
        id: randomUUID(),
        title: "The Ultimate Hashtag Strategy Guide",
        slug: "ultimate-hashtag-strategy-guide",
        excerpt: "Learn how to research, select, and use hashtags effectively to increase your content's visibility and reach the right audience.",
        content: `<h2>Hashtag Fundamentals</h2><p>Hashtags are the backbone of social media discovery...</p>`,
        category: "Strategy",
        readTime: 6,
        published: true,
        createdAt: new Date("2023-12-10")
      }
    ];
    
    posts.forEach(post => this.blogPosts.set(post.id, post));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      plan: insertUser.plan || 'free',
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async createCaption(insertCaption: InsertCaption): Promise<Caption> {
    const id = randomUUID();
    const caption: Caption = {
      ...insertCaption,
      id,
      userId: insertCaption.userId || null,
      hashtags: insertCaption.hashtags || null,
      createdAt: new Date()
    };
    this.captions.set(id, caption);
    return caption;
  }

  async getUserCaptions(userId: string): Promise<Caption[]> {
    return Array.from(this.captions.values()).filter(caption => caption.userId === userId);
  }

  async getBlogPosts(published?: boolean): Promise<BlogPost[]> {
    let posts = Array.from(this.blogPosts.values());
    
    if (published !== undefined) {
      posts = posts.filter(post => post.published === published);
    }
    
    return posts.sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(post => post.slug === slug);
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const post: BlogPost = {
      ...insertPost,
      id,
      published: insertPost.published || false,
      createdAt: new Date()
    };
    this.blogPosts.set(id, post);
    return post;
  }
}

export const storage = new MemStorage();
