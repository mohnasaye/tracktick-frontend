'use client';
import {Button} from '@/components/ui/button';
import {Target, LogOut, User, Settings} from 'lucide-react';
import Link from 'next/link';
import {useAuth} from '@/hooks/useApi';
import {useState, useEffect, useRef} from 'react';

const Header = ({currentPage = ''}) => {
  const {user, isAuthenticated, logout, loading} = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsDropdownOpen(false);
    // Redirect to home page after logout
    window.location.href = '/';
  };
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600">
            <Target className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">Growth Sales</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              currentPage === 'product' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-700 hover:text-green-600'
            }`}>
            Product
          </Link>
          <Link
            href="/pricing"
            className={`text-sm font-medium transition-colors ${
              currentPage === 'pricing' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-700 hover:text-green-600'
            }`}>
            Pricing
          </Link>
          <Link
            href="/integrations"
            className={`text-sm font-medium transition-colors ${
              currentPage === 'integrations' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-700 hover:text-green-600'
            }`}>
            Integrations
          </Link>
          <Link
            href="/resources"
            className={`text-sm font-medium transition-colors ${
              currentPage === 'resources' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-700 hover:text-green-600'
            }`}>
            Resources
          </Link>
          <Link
            href="#"
            className={`text-sm font-medium transition-colors ${
              currentPage === 'company' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-700 hover:text-green-600'
            }`}>
            Company
          </Link>
        </nav>

        {/* Auth Section */}
        {loading ? (
          // Loading state - skeleton matching the button layout
          <div className="flex items-center space-x-3">
            {/* Skeleton for login button */}
            <div className="h-9 w-16 bg-gray-200 rounded-md animate-pulse"></div>
            {/* Skeleton for signup button */}
            <div className="h-9 w-20 bg-gray-200 rounded-md animate-pulse"></div>
          </div>
        ) : isAuthenticated ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white">
                <User className="h-4 w-4" />
              </div>
              <span className="hidden md:block">{user?.name || user?.email || 'User'}</span>
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-md border border-gray-200 bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                <Link
                  href="/dashboard"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsDropdownOpen(false)}>
                  <User className="mr-3 h-4 w-4" />
                  Dashboard
                </Link>
                <Link
                  href="/settings"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsDropdownOpen(false)}>
                  <Settings className="mr-3 h-4 w-4" />
                  Settings
                </Link>
                <hr className="my-1" />
                <button onClick={handleLogout} className="flex w-full items-center px-4 py-2 text-left text-sm text-red-700 hover:bg-red-50">
                  <LogOut className="mr-3 h-4 w-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <Link href="/sign-in">
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                Log In
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button className="bg-green-600 text-white hover:bg-green-700">Sign Up</Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
