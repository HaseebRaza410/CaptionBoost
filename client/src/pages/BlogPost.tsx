import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { type BlogPost } from "@shared/schema";

export default function BlogPostPage() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;

  const { data: post, isLoading, error } = useQuery<BlogPost>({
    queryKey: ["/api/blog-posts", slug],
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="pt-20 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-8"></div>
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-6"></div>
            <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-8"></div>
            <div className="space-y-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Blog Post Not Found</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            The blog post you're looking for doesn't exist or has been moved.
          </p>
          <Link href="/blog">
            <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link href="/blog">
            <Button variant="ghost" className="mb-8 p-0 hover:bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>

          {/* Article Header */}
          <article className="glass rounded-3xl overflow-hidden">
            {/* Featured Image Area */}
            <div className="w-full h-64 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <div className="text-center text-white">
                <Badge variant="secondary" className="bg-white/20 text-white mb-4">
                  {post.category}
                </Badge>
                <h1 className="text-2xl md:text-3xl font-bold px-8">{post.title}</h1>
              </div>
            </div>

            {/* Article Content */}
            <div className="p-8 md:p-12">
              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300 mb-8 pb-8 border-b border-white/20">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(post.createdAt!).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime} min read</span>
                </div>
                <Badge variant="outline">{post.category}</Badge>
              </div>

              {/* Excerpt */}
              <div className="text-xl text-slate-600 dark:text-slate-300 mb-8 p-6 glass rounded-xl">
                {post.excerpt}
              </div>

              {/* Article Content */}
              <div 
                className="prose prose-lg dark:prose-invert max-w-none prose-headings:gradient-text prose-a:text-indigo-600 dark:prose-a:text-indigo-400"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Article Footer */}
              <div className="mt-12 pt-8 border-t border-white/20">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Found this helpful?</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Share it with your fellow content creators!
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Share on Twitter</Button>
                    <Button variant="outline" size="sm">Share on LinkedIn</Button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Related Articles */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Placeholder for related articles */}
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Badge variant="outline" className="mb-3">Tips</Badge>
                <h3 className="text-lg font-semibold mb-2 hover:text-indigo-600 transition-colors">
                  <Link href="/blog/social-media-trends-2024">
                    <a>Social Media Trends to Watch in 2024</a>
                  </Link>
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Stay ahead of the curve with these emerging social media trends...
                </p>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Badge variant="outline" className="mb-3">Strategy</Badge>
                <h3 className="text-lg font-semibold mb-2 hover:text-indigo-600 transition-colors">
                  <Link href="/blog/content-calendar-guide">
                    <a>How to Create a Content Calendar That Works</a>
                  </Link>
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Organize your content strategy with a proven calendar system...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
