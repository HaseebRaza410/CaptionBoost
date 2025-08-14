import { Card, CardContent } from "@/components/ui/card";
import { Shield, Eye, Lock, Users } from "lucide-react";

export default function Privacy() {
  const principles = [
    {
      icon: Shield,
      title: "Data Protection",
      description: "We implement industry-standard security measures to protect your personal information."
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "We're clear about what data we collect and how we use it to improve your experience."
    },
    {
      icon: Lock,
      title: "Secure Storage",
      description: "All data is encrypted and stored securely with restricted access controls."
    },
    {
      icon: Users,
      title: "No Selling",
      description: "We never sell your personal information to third parties or advertisers."
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="text-sm text-slate-500 mt-4">Last updated: December 15, 2023</p>
          </div>

          {/* Privacy Principles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {principles.map((principle, index) => (
              <Card key={index} className="glass border-0 text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <principle.icon className="text-white w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">{principle.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{principle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Privacy Policy Content */}
          <Card className="glass border-0">
            <CardContent className="p-8 md:p-12 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>We collect information you provide directly to us, such as when you:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Create an account and use our services</li>
                    <li>Generate captions or hashtags using our AI tools</li>
                    <li>Contact us for support or feedback</li>
                    <li>Subscribe to our newsletter or blog updates</li>
                  </ul>
                  <p>This may include your name, email address, content descriptions, and usage preferences.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>We use the information we collect to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide, maintain, and improve our AI caption generation services</li>
                    <li>Process your requests and provide customer support</li>
                    <li>Send you service-related communications and updates</li>
                    <li>Analyze usage patterns to enhance user experience</li>
                    <li>Protect against fraud and ensure platform security</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Information Sharing</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>We do not sell, trade, or otherwise transfer your personal information to third parties, except:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>With your explicit consent</li>
                    <li>To trusted service providers who assist in operating our platform</li>
                    <li>When required by law or to protect our rights and safety</li>
                    <li>In connection with a business transfer or acquisition</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Data Security</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>We implement appropriate security measures to protect your information:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Encryption of data in transit and at rest</li>
                    <li>Regular security audits and monitoring</li>
                    <li>Access controls and authentication requirements</li>
                    <li>Secure cloud infrastructure with industry-standard protections</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>You have the right to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Access, update, or delete your personal information</li>
                    <li>Opt out of marketing communications</li>
                    <li>Request a copy of your data</li>
                    <li>Restrict or object to certain data processing activities</li>
                    <li>File a complaint with relevant data protection authorities</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Cookies and Tracking</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>We use cookies and similar technologies to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Remember your preferences and settings</li>
                    <li>Analyze site traffic and usage patterns</li>
                    <li>Provide personalized content and experiences</li>
                    <li>Ensure platform security and prevent fraud</li>
                  </ul>
                  <p>You can control cookie settings through your browser preferences.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Changes to This Policy</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>
                    We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>If you have any questions about this Privacy Policy, please contact us:</p>
                  <ul className="list-none space-y-2">
                    <li>Email: privacy@captionboost.com</li>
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
