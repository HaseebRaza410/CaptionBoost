import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, PlayCircle, Brain, Hash, TrendingUp, Star } from "lucide-react";

export default function Home() {
  const [currentPlatform, setCurrentPlatform] = useState(0);
  const platforms = ['Instagram', 'TikTok', 'Twitter', 'LinkedIn', 'Facebook'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlatform((prev) => (prev + 1) % platforms.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Brain,
      title: "AI Caption Generator", 
      description: "Advanced AI analyzes your content and generates engaging, platform-specific captions that resonate with your audience.",
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      icon: Hash,
      title: "Smart Hashtag Optimizer",
      description: "Get trending, relevant hashtags that increase your reach and engagement across all social media platforms.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      icon: TrendingUp,
      title: "Trending Ideas",
      description: "Stay ahead of trends with real-time suggestions and content ideas tailored to your niche and audience.",
      gradient: "from-cyan-500 to-blue-600"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      handle: "@sarahcreates • 50K followers",
      content: "CaptionBoost has completely transformed my content creation process. I've seen a 40% increase in engagement since I started using it!",
      rating: 5
    },
    {
      name: "Mike Chen", 
      handle: "Marketing Manager • TechCorp",
      content: "As a marketing manager, this tool saves me hours every week. The AI understands different platform requirements perfectly.",
      rating: 5
    },
    {
      name: "Emma Wilson",
      handle: "Entrepreneur • @emmastyle", 
      content: "The hashtag suggestions are spot-on! My posts reach way more people now. This tool is a game-changer for small businesses.",
      rating: 5
    }
  ];

  const howItWorksSteps = [
    {
      number: 1,
      title: "Describe Your Content",
      description: "Simply describe what your post is about. Our AI understands context, emotions, and visual elements to create the perfect caption.",
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      number: 2,
      title: "Choose Platform & Tone", 
      description: "Select your target platform and desired tone. Each platform has unique requirements and audience expectations we optimize for.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      number: 3,
      title: "Get Perfect Captions",
      description: "Receive engaging captions with relevant hashtags. Copy, customize, and post to boost your social media engagement instantly.",
      gradient: "from-cyan-500 to-blue-600"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Generate Amazing Captions for
                <span className="gradient-text typing-animation block mt-2">
                  {platforms[currentPlatform]}
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                AI-powered caption generator that creates engaging content for all your social media platforms. 
                Boost engagement with perfect captions and trending hashtags.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link href="/tool">
                <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-4 h-auto text-lg font-semibold hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105 transition-all duration-300">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Captions Now
                </Button>
              </Link>
              <Button variant="outline" className="glass px-8 py-4 h-auto text-lg font-semibold hover:scale-105 transition-all duration-300">
                <PlayCircle className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex justify-center items-center space-x-8 opacity-60 text-sm">
              <div>10K+ Happy Users</div>
              <div className="w-1 h-1 bg-current rounded-full"></div>
              <div>1M+ Captions Generated</div>
              <div className="w-1 h-1 bg-current rounded-full"></div>
              <div>5⭐ Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose CaptionBoost?</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Our AI understands your content and creates perfect captions that engage your audience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="group glass border-0 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-8">
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="text-white w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Users Say</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Join thousands of content creators boosting their social media engagement
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="mb-4">
                    <div className="flex text-yellow-400 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 italic">
                      "{testimonial.content}"
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-slate-500">{testimonial.handle}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Generate perfect captions in just three simple steps
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-16 lg:space-y-24">
              {howItWorksSteps.map((step, index) => (
                <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8`}>
                  <div className="lg:w-1/2">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${step.gradient} text-white rounded-xl flex items-center justify-center font-bold text-lg`}>
                        {step.number}
                      </div>
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                    </div>
                    <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="lg:w-1/2">
                    <div className="w-full h-64 glass rounded-2xl flex items-center justify-center">
                      <div className="text-center">
                        <div className={`w-16 h-16 bg-gradient-to-br ${step.gradient} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                          <span className="text-white text-2xl font-bold">{step.number}</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">Step {step.number} Visual</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Boost Your Captions?</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Join thousands of content creators who are already using CaptionBoost to create engaging social media content.
            </p>
            <Link href="/tool">
              <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-4 h-auto text-lg font-semibold hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105 transition-all duration-300">
                <Sparkles className="w-5 h-5 mr-2" />
                Start Creating Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
