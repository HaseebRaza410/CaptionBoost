import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock } from "lucide-react";
import { type BlogPost } from "@shared/schema";

export default function Blog() {
  const { data: posts, isLoading, error } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  if (isLoading) {
    return (
      <div className="pt-20 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="glass border-0">
                <div className="w-full h-48 bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
                <CardContent className="p-6">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-4"></div>
                  <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-3"></div>
                  <div className="h-16 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Failed to Load Blog Posts</h2>
          <p className="text-slate-600 dark:text-slate-300">Please try again later.</p>
        </div>
      </div>
    );
  }

  const featuredPost = posts?.[0];
  const otherPosts = posts?.slice(1) || [];

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Latest from Our Blog</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Tips, trends, and insights to boost your social media game
          </p>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <Card className="glass border-0 mb-16 max-w-4xl mx-auto overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <div className="w-full h-64 md:h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-xl font-bold">Featured Article</h3>
                    <p className="opacity-80">Latest insights</p>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center space-x-2 text-sm mb-3">
                  <Badge variant="secondary">{featuredPost.category}</Badge>
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-500">{featuredPost.readTime} min read</span>
                </div>
                <h2 className="text-2xl font-bold mb-4 hover:text-indigo-600 transition-colors">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    <a>{featuredPost.title}</a>
                  </Link>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 mb-6 line-clamp-3">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">
                    {new Date(featuredPost.createdAt!).toLocaleDateString()}
                  </div>
                  <Link href={`/blog/${featuredPost.slug}`}>
                    <Button variant="ghost" className="text-indigo-600 hover:text-indigo-700 p-0">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Other Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {otherPosts.map((post) => (
            <Card key={post.id} className="group glass border-0 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-full h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <div className="text-center text-white">
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    {post.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 text-sm mb-3">
                  <Badge variant="outline">{post.category}</Badge>
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-500">{post.readTime} min read</span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-600 transition-colors">
                  <Link href={`/blog/${post.slug}`}>
                    <a>{post.title}</a>
                  </Link>
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">
                    {new Date(post.createdAt!).toLocaleDateString()}
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="ghost" className="text-indigo-600 hover:text-indigo-700 p-0">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-4 h-auto font-semibold hover:shadow-xl transition-all duration-300">
            View All Articles
          </Button>
        </div>
      </div>
    </div>
  );
}
