import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Award, Lightbulb } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To democratize social media success by providing powerful, AI-driven tools that help anyone create compelling content.",
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      icon: Users,
      title: "Our Team",
      description: "A diverse group of AI researchers, social media experts, and product designers working together to build the future of content creation.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      icon: Award,
      title: "Our Commitment",
      description: "We're committed to providing the highest quality AI-powered tools while maintaining user privacy and data security.",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "We constantly push the boundaries of what's possible with AI to give our users a competitive edge in social media.",
      gradient: "from-green-500 to-emerald-600"
    }
  ];

  const stats = [
    { number: "10K+", label: "Happy Users" },
    { number: "1M+", label: "Captions Generated" },
    { number: "5", label: "Social Platforms" },
    { number: "99.9%", label: "Uptime" }
  ];

  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-founder",
      description: "Former social media strategist with 8+ years helping brands grow their online presence.",
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-founder", 
      description: "AI researcher and engineer with expertise in natural language processing and machine learning.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      name: "Emily Watson",
      role: "Head of Product",
      description: "Product designer focused on creating intuitive user experiences for content creators.",
      gradient: "from-cyan-500 to-blue-600"
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-8">About CaptionBoost</h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-12">
              We're passionate about helping content creators and businesses succeed on social media. Our AI-powered platform makes it easy to create engaging captions and find the perfect hashtags for any post, saving you time and boosting your engagement.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-slate-600 dark:text-slate-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="group glass border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                    <value.icon className="text-white w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              The people behind CaptionBoost
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="glass border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className={`w-24 h-24 bg-gradient-to-br ${member.gradient} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <Users className="text-white w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <div className="text-indigo-600 dark:text-indigo-400 font-medium mb-4">{member.role}</div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="glass border-0">
              <CardContent className="p-8 md:p-12">
                <h2 className="text-3xl font-bold mb-8 text-center">Our Story</h2>
                <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  <p>
                    CaptionBoost was born out of frustration. As content creators ourselves, we spent countless hours staring at blank screens, trying to come up with the perfect caption that would engage our audience and boost our reach.
                  </p>
                  <p>
                    We realized that while AI was revolutionizing many industries, social media content creation was still largely manual and time-consuming. That's when we decided to build something different – an AI-powered platform that understands the nuances of different social media platforms and can generate engaging, authentic captions in seconds.
                  </p>
                  <p>
                    Since launching, we've helped thousands of content creators, small businesses, and marketing teams save time while improving their social media engagement. Our AI continues to learn and improve, ensuring that every caption is perfectly tailored to your audience and platform.
                  </p>
                  <p className="font-semibold gradient-text">
                    Today, we're proud to be the go-to platform for AI-powered social media content creation, and we're just getting started.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Mission</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Ready to transform your social media content creation? Join thousands of creators who are already using CaptionBoost.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/tool" className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105 transition-all duration-300 inline-block">
                Start Creating Now
              </a>
              <a href="/contact" className="glass px-8 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition-all duration-300 inline-block">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
