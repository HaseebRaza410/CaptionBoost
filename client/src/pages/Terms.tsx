import { Card, CardContent } from "@/components/ui/card";
import { FileText, Scale, Users, Shield } from "lucide-react";

export default function Terms() {
  const highlights = [
    {
      icon: FileText,
      title: "Service Terms",
      description: "Clear guidelines on how to use CaptionBoost responsibly and effectively."
    },
    {
      icon: Scale,
      title: "Fair Usage",
      description: "Reasonable usage limits to ensure quality service for all users."
    },
    {
      icon: Users,
      title: "User Rights",
      description: "Your rights and responsibilities when using our AI-powered platform."
    },
    {
      icon: Shield,
      title: "Content Policy",
      description: "Guidelines for appropriate content and AI-generated material usage."
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Please read these terms carefully before using CaptionBoost services.
            </p>
            <p className="text-sm text-slate-500 mt-4">Last updated: December 15, 2023</p>
          </div>

          {/* Key Points */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {highlights.map((highlight, index) => (
              <Card key={index} className="glass border-0 text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <highlight.icon className="text-white w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">{highlight.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Terms Content */}
          <Card className="glass border-0">
            <CardContent className="p-8 md:p-12 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>
                    By accessing and using CaptionBoost ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use our service.
                  </p>
                  <p>
                    These terms apply to all visitors, users, and others who access or use the service.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>
                    CaptionBoost provides AI-powered social media caption and hashtag generation services. Our platform uses artificial intelligence to help users create engaging content for various social media platforms.
                  </p>
                  <p>The Service includes:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>AI-generated social media captions</li>
                    <li>Hashtag optimization and suggestions</li>
                    <li>Platform-specific content optimization</li>
                    <li>Content analytics and insights (Pro users)</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">3. User Accounts</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>To access certain features of the Service, you may be required to create an account. You agree to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide accurate and complete information when creating your account</li>
                    <li>Maintain the security of your password and account</li>
                    <li>Notify us immediately of any unauthorized use of your account</li>
                    <li>Accept responsibility for all activities that occur under your account</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">4. Acceptable Use</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>You agree not to use the Service to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Generate content that is illegal, harmful, or violates third-party rights</li>
                    <li>Create misleading, false, or deceptive content</li>
                    <li>Spam or harass other users or third parties</li>
                    <li>Attempt to reverse engineer or duplicate our AI technology</li>
                    <li>Violate any applicable laws or regulations</li>
                    <li>Interfere with or disrupt the Service or servers</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">5. Content and Intellectual Property</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>
                    You retain ownership of the content descriptions and inputs you provide to our Service. However, by using our Service, you grant us a license to process this content to generate captions and hashtags.
                  </p>
                  <p>
                    The AI-generated content is provided to you under a non-exclusive license for your use. Our AI technology, algorithms, and platform remain our intellectual property.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">6. Payment and Billing</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>For paid subscription plans:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Subscription fees are billed in advance on a monthly or annual basis</li>
                    <li>All payments are non-refundable unless otherwise stated</li>
                    <li>We may change pricing with 30 days notice to existing subscribers</li>
                    <li>Failure to pay may result in service suspension or termination</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">7. Service Availability</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>
                    We strive to maintain high service availability but cannot guarantee uninterrupted access. The Service may be temporarily unavailable due to maintenance, updates, or circumstances beyond our control.
                  </p>
                  <p>
                    We reserve the right to modify, suspend, or discontinue the Service at any time with reasonable notice.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>
                    To the fullest extent permitted by law, CaptionBoost shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues.
                  </p>
                  <p>
                    Our total liability for any claim related to the Service shall not exceed the amount paid by you for the Service in the 12 months preceding the claim.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">9. Termination</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>
                    You may terminate your account at any time by contacting us or using the account deletion feature. We may terminate or suspend your account if you violate these terms.
                  </p>
                  <p>
                    Upon termination, your right to use the Service ceases immediately, and we may delete your account data in accordance with our Privacy Policy.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">10. Changes to Terms</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>
                    We reserve the right to modify these terms at any time. We will provide notice of material changes and, where required, obtain your consent.
                  </p>
                  <p>
                    Continued use of the Service after changes constitutes acceptance of the new terms.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">11. Contact Information</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>If you have questions about these Terms of Service, please contact us:</p>
                  <ul className="list-none space-y-2">
                    <li>Email: legal@captionboost.com</li>
                    <li>Address: 123 Innovation Drive, San Francisco, CA 94105</li>
                  </ul>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
