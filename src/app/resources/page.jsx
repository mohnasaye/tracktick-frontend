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
  BookOpen,
  Video,
  FileText,
  Download,
  Calendar,
  Users,
  TrendingUp,
  Search,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Growth Sales - Resources | Learn, Grow, and Optimize',
  description: 'Access comprehensive resources to help you master Growth Sales and optimize your advertising campaigns.',
};

export default function ResourcesPage() {
  const blogPosts = [
    {
      title: '10 Advanced Attribution Models for Performance Marketing',
      excerpt:
        'Learn how to implement sophisticated attribution models to better understand your customer journey.',
      category: 'Attribution',
      readTime: '8 min read',
      date: 'Dec 15, 2024',
    },
    {
      title: 'iOS 14.5 Impact: How to Adapt Your Tracking Strategy',
      excerpt:
        'Navigate the challenges of iOS privacy changes and maintain accurate campaign tracking.',
      category: 'Privacy',
      readTime: '12 min read',
      date: 'Dec 10, 2024',
    },
    {
      title: 'Cross-Platform Campaign Optimization: A Complete Guide',
      excerpt:
        'Master the art of optimizing campaigns across multiple advertising platforms simultaneously.',
      category: 'Optimization',
      readTime: '15 min read',
      date: 'Dec 5, 2024',
    },
  ];

  const guides = [
    {
      title: 'Getting Started with Growth Sales',
      description: 'Complete setup guide for new users',
      type: 'PDF Guide',
      pages: '24 pages',
    },
    {
      title: 'Advanced Analytics Playbook',
      description: 'Deep dive into analytics and reporting features',
      type: 'PDF Guide',
      pages: '48 pages',
    },
    {
      title: 'API Integration Manual',
      description: 'Technical documentation for developers',
      type: 'PDF Guide',
      pages: '36 pages',
    },
  ];

  const webinars = [
    {
      title: 'Mastering Multi-Touch Attribution',
      presenter: 'Sarah Johnson, Head of Analytics',
      date: 'Dec 20, 2024',
      time: '2:00 PM EST',
      status: 'upcoming',
    },
    {
      title: 'Advanced Fraud Detection Techniques',
      presenter: 'Mike Chen, Security Engineer',
      date: 'Dec 18, 2024',
      time: '3:00 PM EST',
      status: 'recorded',
    },
    {
      title: 'ROI Optimization Strategies for 2025',
      presenter: 'Alex Rodriguez, Performance Marketing',
      date: 'Dec 15, 2024',
      time: '1:00 PM EST',
      status: 'recorded',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <Header currentPage="resources" />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-green-50 via-white to-green-50">
          <div className="container px-4 md:px-6 text-center">
            <div className="space-y-8 max-w-4xl mx-auto">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                  Learn, grow, and{' '}
                  <span className="text-green-600">optimize</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Access our comprehensive library of guides, tutorials,
                  webinars, and best practices to master ad tracking and
                  performance marketing.
                </p>
              </div>

              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search resources..."
                  className="pl-10 h-12 text-lg border-gray-300 focus:border-green-500 focus:ring-green-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Resource Categories */}
        <section className="py-16 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                    <BookOpen className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Documentation</CardTitle>
                  <CardDescription>
                    Complete guides and tutorials
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                    <Video className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Webinars</CardTitle>
                  <CardDescription>Live and recorded sessions</CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                    <FileText className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Blog</CardTitle>
                  <CardDescription>Latest insights and tips</CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                    <Download className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Downloads</CardTitle>
                  <CardDescription>Templates and tools</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Blog Posts */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="flex items-center justify-between mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Latest from our blog
                </h2>
                <p className="text-xl text-gray-600">
                  Stay updated with the latest trends and best practices
                </p>
              </div>
              <Button
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50"
              >
                View All Posts
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                      <span className="text-sm text-gray-500">{post.date}</span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-green-600 transition-colors line-clamp-2">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-base line-clamp-3">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {post.readTime}
                      </span>
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Guides and Downloads */}
        <section className="py-20 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Guides and resources
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Download our comprehensive guides to master ad tracking and
                optimization
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {guides.map((guide, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                      <Download className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle className="text-xl">{guide.title}</CardTitle>
                    <CardDescription className="text-base">
                      {guide.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-gray-900">
                          {guide.type}
                        </div>
                        <div className="text-sm text-gray-500">
                          {guide.pages}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Webinars */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Webinars and events
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join our experts for live sessions and access our library of
                recorded webinars
              </p>
            </div>

            <div className="space-y-6">
              {webinars.map((webinar, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                            <Video className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">
                              {webinar.title}
                            </h3>
                            <p className="text-gray-600">{webinar.presenter}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {webinar.date}
                          </div>
                          <div className="text-sm text-gray-500">
                            {webinar.time}
                          </div>
                        </div>
                        {webinar.status === 'upcoming' ? (
                          <Button className="bg-green-600 hover:bg-green-700">
                            <Calendar className="mr-2 h-4 w-4" />
                            Register
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            className="border-green-600 text-green-600 hover:bg-green-50"
                          >
                            <Video className="mr-2 h-4 w-4" />
                            Watch
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Help Center */}
        <section className="py-20 bg-green-600 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Need help getting started?
                  </h2>
                  <p className="text-xl text-green-100">
                    Our support team is here to help you succeed. Access our
                    help center or contact us directly.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 text-lg"
                  >
                    Visit Help Center
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-green-600 hover:bg-white/10 px-8 py-3 text-lg"
                  >
                    Contact Support
                  </Button>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-white/10 border-white/20 text-white">
                  <CardHeader>
                    <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center mb-4">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-lg">Community Forum</CardTitle>
                    <CardDescription className="text-green-100">
                      Connect with other users and share best practices
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="bg-white/10 border-white/20 text-white">
                  <CardHeader>
                    <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center mb-4">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-lg">Success Stories</CardTitle>
                    <CardDescription className="text-green-100">
                      Learn from real customer success stories and case studies
                    </CardDescription>
                  </CardHeader>
                </Card>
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
