import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Badge} from '@/components/ui/badge';
import Header from './Header';
import Footer from './Footer';
import PlansSummary from './plans/PlansSummary';
import {BarChart3, Target, Zap, Shield, Users, TrendingUp, Globe, CheckCircle, Star, ArrowRight, Play} from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <Header currentPage="product" />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-50 py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
                    All your advertising.
                    <br />
                    <span className="text-green-600">One ad tracking tool</span>
                  </h1>
                  <p className="text-xl text-gray-600 max-w-2xl">
                    Looking for an <span className="font-semibold text-gray-900">ad tracking software</span> to optimize{' '}
                    <span className="font-semibold text-gray-900">all your campaigns</span>, not just Google & Facebook Ads? You found it!
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/sign-up">
                    <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg">
                      Sign up now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-lg">
                    <Play className="mr-2 h-5 w-5" />
                    See Demo
                  </Button>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Free 14-day trial</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>No credit card required</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-2xl bg-white p-6 shadow-2xl border">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Campaign Dashboard</h3>
                      <Badge className="bg-green-100 text-green-800">Live</Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">26,283</div>
                        <div className="text-sm text-purple-600">Conversions</div>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">$35,477.96</div>
                        <div className="text-sm text-green-600">Profit</div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">495.52%</div>
                        <div className="text-sm text-blue-600">ROI</div>
                      </div>
                    </div>

                    <div className="h-32 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-16 w-16 text-green-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Integration Logos */}
        <section className="py-16 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-8">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Integrated with</p>
                <p className="text-2xl font-bold text-gray-900">70+ Ad Platforms</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center justify-items-center opacity-60">
                <div className="text-lg font-bold text-gray-700">Google Ads</div>
                <div className="text-lg font-bold text-gray-700">Meta</div>
                <div className="text-lg font-bold text-gray-700">PropellerAds</div>
                <div className="text-lg font-bold text-gray-700">Taboola</div>
                <div className="text-lg font-bold text-gray-700">TikTok</div>
                <div className="text-lg font-bold text-gray-700">Outbrain</div>
                <div className="text-lg font-bold text-gray-700">Yahoo</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">Everything you need to track and optimize</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Get complete visibility into your advertising performance with our comprehensive tracking solution
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <BarChart3 className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Real-time Analytics</CardTitle>
                  <CardDescription className="text-base">
                    Monitor your campaigns with live data updates and instant performance insights
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Target className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Advanced Targeting</CardTitle>
                  <CardDescription className="text-base">
                    Precise audience targeting with AI-powered optimization for better conversions
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Zap className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Lightning Fast</CardTitle>
                  <CardDescription className="text-base">Ultra-fast tracking with 99.9% uptime and millisecond response times</CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Fraud Protection</CardTitle>
                  <CardDescription className="text-base">
                    Advanced fraud detection to protect your ad spend and ensure quality traffic
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Team Collaboration</CardTitle>
                  <CardDescription className="text-base">Work together with role-based access and shared campaign insights</CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Globe className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Global Scale</CardTitle>
                  <CardDescription className="text-base">Track campaigns worldwide with multi-currency and timezone support</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-green-600 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-center">
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">50M+</div>
                <div className="text-green-100">Events tracked daily</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">99.9%</div>
                <div className="text-green-100">Uptime guarantee</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">10K+</div>
                <div className="text-green-100">Active advertisers</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold">70+</div>
                <div className="text-green-100">Platform integrations</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">Trusted by top advertisers worldwide</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">See what our customers say about Growth Sales</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "Growth Sales has revolutionized how we manage our advertising campaigns. The real-time insights are incredible."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 font-semibold">JD</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">John Doe</div>
                      <div className="text-sm text-gray-600">Marketing Director</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "The fraud protection alone has saved us thousands. Best investment we've made for our ad operations."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 font-semibold">SM</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Sarah Miller</div>
                      <div className="text-sm text-gray-600">Performance Manager</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "Easy to use, powerful features, and excellent support. Growth Sales is everything we needed and more."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 font-semibold">MJ</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Mike Johnson</div>
                      <div className="text-sm text-gray-600">Agency Owner</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <PlansSummary />

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="container px-4 md:px-6 text-center">
            <div className="space-y-8 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Ready to optimize your advertising?</h2>
              <p className="text-xl text-green-100">
                Join thousands of advertisers who trust Growth Sales to maximize their ROI. Start your free trial today.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 text-lg">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-green-600 hover:bg-white/10 hover:text-white px-8 py-3 text-lg">
                  Schedule Demo
                </Button>
              </div>

              <div className="flex items-center justify-center space-x-8 text-sm text-green-100">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>No setup fees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
