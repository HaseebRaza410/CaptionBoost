import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, X } from "lucide-react";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Free",
      price: { monthly: 0, yearly: 0 },
      description: "Perfect for getting started",
      features: [
        { name: "10 captions per month", included: true },
        { name: "Basic hashtag generator", included: true },
        { name: "All social platforms", included: true },
        { name: "Custom tones", included: false },
        { name: "Unlimited generations", included: false },
        { name: "Priority support", included: false }
      ],
      buttonText: "Get Started Free",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Pro Monthly",
      price: { monthly: 19, yearly: 190 },
      description: "For content creators",
      features: [
        { name: "Unlimited captions", included: true },
        { name: "Advanced hashtag optimizer", included: true },
        { name: "Custom tones & styles", included: true },
        { name: "Bulk processing", included: true },
        { name: "Analytics dashboard", included: false },
        { name: "API access", included: false }
      ],
      buttonText: "Start Pro Trial",
      buttonVariant: "default" as const,
      popular: true,
      savings: isYearly ? "Save $38/year" : null
    },
    {
      name: "Pro Yearly",
      price: { monthly: 19, yearly: 190 },
      description: "Best value for professionals",
      features: [
        { name: "Everything in Pro Monthly", included: true },
        { name: "Priority support", included: true },
        { name: "Analytics dashboard", included: true },
        { name: "API access", included: true },
        { name: "Advanced integrations", included: true },
        { name: "White-label options", included: true }
      ],
      buttonText: "Choose Yearly",
      buttonVariant: "default" as const,
      popular: false,
      savings: "Save $38/year"
    }
  ];

  const faqs = [
    {
      question: "How does the AI caption generator work?",
      answer: "Our AI analyzes your content description and creates engaging, platform-specific captions that match your desired tone and style. It uses advanced natural language processing to understand context and generate relevant, engaging content."
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your subscription at any time. Your account will remain active until the end of your current billing period."
    },
    {
      question: "Which social media platforms are supported?",
      answer: "We support Instagram, TikTok, Twitter, LinkedIn, Facebook, and more. Each platform has specific optimizations for character limits and best practices."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, contact our support team for a full refund."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! Our Free plan gives you 10 captions per month with no time limit. Pro plans also include a 7-day free trial to test all features."
    },
    {
      question: "Can I upgrade or downgrade my plan?",
      answer: "Absolutely! You can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at the next billing cycle."
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Start free and upgrade when you're ready to supercharge your social media
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative glass border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                plan.popular ? 'transform scale-105 bg-gradient-to-b from-indigo-500 to-purple-600 text-white' : ''
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold">
                  Most Popular
                </Badge>
              )}
              
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold mb-2">
                    ${isYearly ? plan.price.yearly : plan.price.monthly}
                    <span className={`text-lg font-normal ${plan.popular ? 'opacity-80' : 'text-slate-500'}`}>
                      /{isYearly ? 'year' : 'month'}
                    </span>
                  </div>
                  {plan.savings && isYearly && (
                    <div className="text-sm text-green-600 font-medium mb-2">{plan.savings}</div>
                  )}
                  <p className={plan.popular ? 'opacity-90' : 'text-slate-600 dark:text-slate-300'}>
                    {plan.description}
                  </p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      {feature.included ? (
                        <Check className={`w-5 h-5 ${plan.popular ? 'text-green-300' : 'text-green-500'}`} />
                      ) : (
                        <X className={`w-5 h-5 ${plan.popular ? 'text-red-300' : 'text-slate-400'}`} />
                      )}
                      <span className={feature.included ? '' : plan.popular ? 'text-red-300' : 'text-slate-400'}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full py-3 font-semibold transition-all duration-300 ${
                    plan.popular 
                      ? 'bg-white text-indigo-600 hover:shadow-lg' 
                      : plan.buttonVariant === 'outline'
                        ? 'border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950'
                        : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-lg'
                  }`}
                  variant={plan.popular ? "secondary" : plan.buttonVariant}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="glass rounded-xl border-white/20 px-6"
              >
                <AccordionTrigger className="font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-slate-300 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
