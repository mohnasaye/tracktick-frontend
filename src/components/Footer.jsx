import {Target} from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600">
                <Target className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">Growth Sales</span>
            </div>
            <p className="text-gray-400">The most powerful ad tracking platform for modern advertisers.</p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Product</h4>
            <div className="space-y-2">
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Features
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Integrations
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                API
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Security
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Company</h4>
            <div className="space-y-2">
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                About
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Blog
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Careers
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Support</h4>
            <div className="space-y-2">
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Help Center
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Documentation
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Status
              </Link>
              <Link href="#" className="block text-gray-400 hover:text-white transition-colors">
                Community
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Growth Sales. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
              Terms of Service
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
