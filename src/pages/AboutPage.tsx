import React from 'react';
import { Link } from 'react-router-dom';
import {
  Lightbulb,
  Code,
  Database,
  Cpu,
  Sparkles,
  FileText,
  Download,
  TrendingUp,
  Zap,
  Target,
  Users,
} from 'lucide-react';
import { Button, Card } from '../components/ui';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
            <Lightbulb className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About StartupAI
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A powerful AI-driven platform that transforms your entrepreneurial ideas into
            comprehensive, actionable business plans in minutes.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Our Mission
          </h2>
          <Card className="p-8">
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We believe that everyone with a great idea deserves access to professional
              business planning tools. Our mission is to democratize entrepreneurship by
              leveraging cutting-edge AI technology to generate comprehensive startup plans,
              market analyses, and strategic roadmaps that would typically require teams
              of consultants and thousands of dollars.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
              Whether you're a first-time founder, a serial entrepreneur exploring new
              ventures, or a student learning about business, our platform provides you
              with the insights and planning tools you need to succeed.
            </p>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: 'AI-Powered Generation',
                description:
                  'Advanced AI analyzes your inputs to create tailored, comprehensive business plans.',
              },
              {
                icon: <FileText className="w-6 h-6" />,
                title: '20+ Analysis Sections',
                description:
                  'From SWOT to competitor analysis, elevator pitches to 30-day launch plans.',
              },
              {
                icon: <Target className="w-6 h-6" />,
                title: 'Success Scoring',
                description:
                  'Get an AI-calculated score evaluating your startup\'s potential success.',
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: 'Customer Personas',
                description:
                  'Detailed buyer personas help you understand your target market.',
              },
              {
                icon: <Download className="w-6 h-6" />,
                title: 'PDF Export',
                description:
                  'Download professional PDF reports ready to share with investors.',
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: 'Market Analysis',
                description:
                  'Comprehensive competitor and market analysis to validate your idea.',
              },
            ].map((feature, i) => (
              <Card key={i}>
                <div className="p-3 w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Technology Stack
          </h2>
          <Card className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Code className="w-6 h-6" />,
                  title: 'Frontend',
                  items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
                },
                {
                  icon: <Database className="w-6 h-6" />,
                  title: 'Backend',
                  items: ['Supabase', 'PostgreSQL', 'Row Level Security'],
                },
                {
                  icon: <Cpu className="w-6 h-6" />,
                  title: 'AI Engine',
                  items: ['OpenAI API', 'GPT-4', 'Prompt Engineering'],
                },
                {
                  icon: <Zap className="w-6 h-6" />,
                  title: 'Features',
                  items: ['PDF Generation', 'Real-time Data', 'Responsive Design'],
                },
              ].map((tech, i) => (
                <div key={i}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="text-blue-600 dark:text-blue-400">{tech.icon}</div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {tech.title}
                    </h3>
                  </div>
                  <ul className="space-y-1">
                    {tech.items.map((item, j) => (
                      <li
                        key={j}
                        className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-blue-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            How to Use
          </h2>
          <div className="space-y-4">
            {[
              {
                step: 1,
                title: 'Enter Your Information',
                description:
                  'Fill out the generator form with your background, interests, skills, and target market.',
              },
              {
                step: 2,
                title: 'AI Generates Your Plan',
                description:
                  'Our AI analyzes your inputs and creates a comprehensive startup plan in seconds.',
              },
              {
                step: 3,
                title: 'Review & Customize',
                description:
                  'Explore your dashboard, generate additional content like social media posts and logo prompts.',
              },
              {
                step: 4,
                title: 'Export & Share',
                description:
                  'Download your plan as a PDF, save it for later, or share with potential investors.',
              },
            ].map((item) => (
              <Card key={item.step} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {item.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="text-center">
          <Card className="p-8 bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0">
            <h2 className="text-2xl font-bold mb-4">Ready to Start?</h2>
            <p className="text-blue-100 mb-6">
              Generate your first startup plan and turn your ideas into reality.
            </p>
            <Link to="/generator">
              <Button className="bg-white text-blue-600 hover:bg-gray-100">
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Startup Plan
              </Button>
            </Link>
          </Card>
        </section>
      </div>
    </div>
  );
};
