import { Link } from "wouter";
import { Zap, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-16 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold gradient-text">CaptionBoost</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-md">
              AI-powered caption generation for all your social media needs. Create engaging content that resonates with your audience and drives results.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300">
              <li><Link href="/tool"><a className="hover:text-indigo-600 transition-colors">Caption Generator</a></Link></li>
              <li><Link href="/tool"><a className="hover:text-indigo-600 transition-colors">Hashtag Tools</a></Link></li>
              <li><Link href="/pricing"><a className="hover:text-indigo-600 transition-colors">Pricing</a></Link></li>
              <li><Link href="/blog"><a className="hover:text-indigo-600 transition-colors">Blog</a></Link></li>
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-slate-600 dark:text-slate-300">
              <li><Link href="/contact"><a className="hover:text-indigo-600 transition-colors">Contact Us</a></Link></li>
              <li><Link href="/about"><a className="hover:text-indigo-600 transition-colors">About Us</a></Link></li>
              <li><Link href="/privacy"><a className="hover:text-indigo-600 transition-colors">Privacy Policy</a></Link></li>
              <li><Link href="/terms"><a className="hover:text-indigo-600 transition-colors">Terms of Service</a></Link></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            © 2023 CaptionBoost. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-300 mt-4 md:mt-0">
            <span>Made with ❤️ for creators</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
