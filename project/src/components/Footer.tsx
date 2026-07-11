import { FileText, Github, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-primary-600" />
              <span className="text-lg font-bold text-gradient">AI Resume</span>
            </Link>
            <p className="text-sm text-secondary-500">
              AI-powered resume analysis to help you land your dream job.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-secondary-500">
              <li><Link to="/" className="hover:text-primary-600">Features</Link></li>
              <li><Link to="/" className="hover:text-primary-600">Pricing</Link></li>
              <li><Link to="/" className="hover:text-primary-600">API</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-secondary-500">
              <li><Link to="/" className="hover:text-primary-600">About</Link></li>
              <li><Link to="/" className="hover:text-primary-600">Contact</Link></li>
              <li><Link to="/" className="hover:text-primary-600">Privacy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-secondary-100 hover:bg-secondary-200 dark:bg-secondary-700 dark:hover:bg-secondary-600 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-secondary-100 hover:bg-secondary-200 dark:bg-secondary-700 dark:hover:bg-secondary-600 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-secondary-100 hover:bg-secondary-200 dark:bg-secondary-700 dark:hover:bg-secondary-600 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-secondary-500">
          &copy; {new Date().getFullYear()} AI Resume Analyzer. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
