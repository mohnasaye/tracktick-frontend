import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Target,
  Search,
  CheckCircle,
  ArrowRight,
  Globe,
  Smartphone,
  Monitor,
} from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Growth Sales - Integrations | Connect with Every Platform You Use',
  description: 'Integrate Growth Sales with your favorite platforms and tools. Seamless connections for maximum efficiency.',
};

export default function IntegrationsPage() {
  const integrations = [
    {
      name: 'Google Ads',
      category: 'Search',
      logo: '🔍',
      description: 'Track Google Ads campaigns with advanced attribution',
    },
    {
      name: 'Meta (Facebook)',
      category: 'Social',
      logo: '📘',
      description: 'Facebook and Instagram advertising integration',
    },
    {
      name: 'TikTok Ads',
      category: 'Social',
      logo: '🎵',
      description: 'Track TikTok advertising campaigns and conversions',
    },
    {
      name: 'Snapchat Ads',
      category: 'Social',
      logo: '👻',
      description: 'Snapchat advertising platform integration',
    },
    {
      name: 'Twitter Ads',
      category: 'Social',
      logo: '🐦',
      description: 'Twitter advertising campaign tracking',
    },
    {
      name: 'LinkedIn Ads',
      category: 'Social',
      logo: '💼',
      description: 'LinkedIn B2B advertising integration',
    },
    {
      name: 'Microsoft Ads',
      category: 'Search',
      logo: '🔍',
      description: 'Bing and Microsoft advertising network',
    },
    {
      name: 'Amazon DSP',
      category: 'Display',
      logo: '📦',
      description: 'Amazon advertising platform integration',
    },
    {
      name: 'Taboola',
      category: 'Native',
      logo: '📰',
      description: 'Native advertising platform integration',
    },
    {
      name: 'Outbrain',
      category: 'Native',
      logo: '🧠',
      description: 'Content discovery platform tracking',
    },
    {
      name: 'PropellerAds',
      category: 'Display',
      logo: '🚀',
      description: 'Multi-format advertising network',
    },
    {
      name: 'Yahoo DSP',
      category: 'Display',
      logo: '🟣',
      description: 'Yahoo advertising platform integration',
    },
    {
      name: 'Pinterest Ads',
      category: 'Social',
      logo: '📌',
      description: 'Pinterest advertising campaign tracking',
    },
    {
      name: 'Reddit Ads',
      category: 'Social',
      logo: '🔴',
      description: 'Reddit advertising platform integration',
    },
    {
      name: 'Quora Ads',
      category: 'Social',
      logo: '❓',
      description: 'Quora advertising campaign tracking',
    },
    {
      name: 'YouTube Ads',
      category: 'Video',
      logo: '📺',
      description: 'YouTube advertising integration via Google',
    },
    {
      name: 'Spotify Ad Studio',
      category: 'Audio',
      logo: '🎧',
      description: 'Spotify audio advertising platform',
    },
    {
      name: 'Pandora',
      category: 'Audio',
      logo: '🎵',
      description: 'Pandora audio advertising integration',
    },
    {
      name: 'Unity Ads',
      category: 'Mobile',
      logo: '🎮',
      description: 'Mobile gaming advertising platform',
    },
    {
      name: 'AdMob',
      category: 'Mobile',
      logo: '📱',
      description: "Google's mobile advertising platform",
    },
    {
      name: 'Apple Search Ads',
      category: 'Mobile',
      logo: '🍎',
      description: 'Apple App Store advertising platform',
    },
    {
      name: 'Criteo',
      category: 'Retargeting',
      logo: '🎯',
      description: 'Commerce marketing ecosystem',
    },
    {
      name: 'RTB House',
      category: 'Retargeting',
      logo: '🏠',
      description: 'Personalized retargeting platform',
    },
    {
      name: 'AdRoll',
      category: 'Retargeting',
      logo: '🔄',
      description: 'Growth marketing platform',
    },
  ];

  const categories = [
    'All',
    'Search',
    'Social',
    'Display',
    'Native',
    'Video',
    'Audio',
    'Mobile',
    'Retargeting',
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <Header currentPage="integrations" />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-green-50 via-white to-green-50">
          <div className="container px-4 md:px-6 text-center">
            <div className="space-y-8 max-w-4xl mx-auto">
              <div className="space-y-4">
                <Badge className="bg-green-100 text-green-800 px-3 py-1">
                  70+ Integrations
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                  Connect with{' '}
                  <span className="text-green-600">every platform</span> you use
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Track campaigns across all major advertising platforms from a
                  single dashboard. Set up integrations in minutes, not hours.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-lg"
                >
                  View Documentation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-green-600 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-4 text-center">
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">70+</div>
                <div className="text-green-100">Platform integrations</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">5min</div>
                <div className="text-green-100">Average setup time</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">99.9%</div>
                <div className="text-green-100">Integration uptime</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">24/7</div>
                <div className="text-green-100">Real-time sync</div>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-12 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search integrations..."
                  className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={category === 'All' ? 'default' : 'outline'}
                    size="sm"
                    className={
                      category === 'All'
                        ? 'bg-green-600 hover:bg-green-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integrations Grid */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {integrations.map((integration, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{integration.logo}</div>
                      <div className="flex-1">
                        <CardTitle className="text-lg group-hover:text-green-600 transition-colors">
                          {integration.name}
                        </CardTitle>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {integration.category}
                        </Badge>
                      </div>
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {integration.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Integration Categories */}
        <section className="py-20 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Integrations by category
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Find the perfect integration for your advertising needs
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Globe className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Search & Display</CardTitle>
                  <CardDescription className="text-base">
                    Connect with major search engines and display networks
                    including Google, Microsoft, and Yahoo.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Smartphone className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Social Media</CardTitle>
                  <CardDescription className="text-base">
                    Track campaigns across all major social platforms including
                    Facebook, Instagram, TikTok, and LinkedIn.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Monitor className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Native & Video</CardTitle>
                  <CardDescription className="text-base">
                    Integrate with native advertising platforms and video
                    networks for comprehensive campaign tracking.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* API Section */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Need a custom integration?
                  </h2>
                  <p className="text-xl text-gray-600">
                    Use our powerful API to build custom integrations with any
                    platform. Complete documentation and SDKs available.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-gray-900">
                        RESTful API
                      </h3>
                      <p className="text-gray-600">
                        Clean, well-documented REST API with comprehensive
                        endpoints.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-gray-900">
                        Real-time Webhooks
                      </h3>
                      <p className="text-gray-600">
                        Get instant notifications for campaign events and
                        conversions.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-gray-900">
                        SDKs Available
                      </h3>
                      <p className="text-gray-600">
                        Official SDKs for popular programming languages and
                        frameworks.
                      </p>
                    </div>
                  </div>
                </div>

                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  View API Documentation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="relative">
                <Card className="p-6 border-0 shadow-lg bg-gray-900 text-white">
                  <div className="space-y-4">
                    <div className="text-green-400 text-sm">
                      // Example API Request
                    </div>
                    <div className="font-mono text-sm">
                      <div className="text-blue-300">POST</div>
                      <div className="text-gray-300">/api/v1/events</div>
                      <div className="mt-4 text-gray-300">{'{'}</div>
                      <div className="ml-4 text-gray-300">
                        "event_type": "conversion",
                      </div>
                      <div className="ml-4 text-gray-300">
                        "campaign_id": "12345",
                      </div>
                      <div className="ml-4 text-gray-300">"value": 29.99</div>
                      <div className="text-gray-300">{'}'}</div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="container px-4 md:px-6 text-center">
            <div className="space-y-8 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold !leading-none">
                Ready to connect your platforms?
              </h2>
              <p className="text-xl text-green-100">
                Start tracking campaigns across all your advertising platforms
                in minutes.
              </p>
              <Button
                size="lg"
                className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 text-lg"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
