import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  FileText,
  Download,
  Save,
  TrendingUp,
  Calendar,
  ArrowRight,
  Rocket,
  Zap,
  Target,
  Users,
  Star,
  ChevronRight,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { FEATURES, TESTIMONIALS } from '../utils/constants';

const featureIcons: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  Download: <Download className="w-6 h-6" />,
  Save: <Save className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Calendar: <Calendar className="w-6 h-6" />,
};

export const HomePage: React.FC = () => {
  return (
    <div className="overflow-hidden">
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-8 animate-fade-in">
            <Zap className="w-4 h-4 text-yellow-400" />
            Powered by Advanced AI Technology
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-slide-up">
            Transform Ideas Into{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Successful Startups
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-blue-100/80 max-w-3xl mx-auto mb-10 animate-fade-in delay-200">
            Generate comprehensive business plans, SWOT analyses, marketing strategies, and more with the power of AI.
            Your entrepreneurial journey starts here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-300">
            <Link to="/generator">
              <Button size="lg" className="group bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 text-lg rounded-xl shadow-2xl">
                <Rocket className="w-5 h-5 mr-2" />
                Generate Your Startup
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/about">
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-4 text-lg rounded-xl border-white/30 text-white hover:bg-white/10"
              >
                Learn More
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in delay-500">
            {[
              { icon: <Target className="w-5 h-5" />, value: '20+', label: 'Analysis Sections' },
              { icon: <Users className="w-5 h-5" />, value: '13+', label: 'Industry Categories' },
              { icon: <Star className="w-5 h-5" />, value: '95%', label: 'Success Rate' },
              { icon: <Zap className="w-5 h-5" />, value: '< 30s', label: 'Generation Time' },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="text-blue-300 mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-blue-200/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="p-2 rounded-full bg-white/10 backdrop-blur-sm">
            <ChevronRight className="w-6 h-6 text-white rotate-90" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Launch
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              From idea validation to investor pitches, our AI generates everything you need for your startup journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => (
              <Card
                key={index}
                className="group hover:scale-105 transition-transform duration-300"
              >
                <div className="p-2 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {featureIcons[feature.icon]}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Entrepreneurs Choose Us
            </h2>
            <p className="text-lg text-blue-100/80 max-w-2xl mx-auto">
              Join thousands of founders who have transformed their ideas into actionable business plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '10K+', label: 'Plans Generated', icon: <FileText /> },
              { value: '5K+', label: 'Happy Founders', icon: <Users /> },
              { value: '95%', label: 'Satisfaction Rate', icon: <Star /> },
              { value: '24/7,', label: 'AI Availability', icon: <Zap /> },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <div className="inline-flex p-3 rounded-lg bg-white/20 text-white mb-4">
                  {React.cloneElement(stat.icon, { className: 'w-6 h-6' })}
                </div>
                <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-blue-100/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Users Say
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Real stories from real entrepreneurs who have used our platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <Card key={index} className="relative">
                <div className="absolute -top-4 left-6">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="pt-4">
                  <p className="text-gray-600 dark:text-gray-400 italic mb-6">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Build Your Dream Startup?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
            Join thousands of entrepreneurs who have already transformed their ideas into reality.
            Start generating your comprehensive business plan today.
          </p>
          <Link to="/generator">
            <Button size="lg" className="px-10 py-4 text-lg rounded-xl shadow-2xl group">
              <Sparkles className="w-5 h-5 mr-2" />
              Start Generating Now
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
