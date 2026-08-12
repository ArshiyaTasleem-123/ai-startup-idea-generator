import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Copy,
  Share2,
  Bookmark,
  RefreshCw,
  Download,
  Palette,
  Lightbulb,
  Target,
  Users,
  TrendingUp,
  DollarSign,
  BarChart3,
  Shield,
  AlertTriangle,
  Gift,
  Calendar,
  MessageSquare,
  Rocket,
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  Hash,
  Mail,
  Check,
} from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  CircularProgress,
  Progress,
  Modal,
  AILoader,
  EmptyState,
} from '../components/ui';
import { StartupPlan } from '../types';
import { getStartupPlan, updateStartupPlan } from '../services/api';
import {
  generateLogoPrompt,
  generateSocialMediaPosts,
  regenerateStartupName,
} from '../services/ai';
import { downloadPDF } from '../services/pdf';
import { copyToClipboard, formatDate, cn } from '../utils/helpers';

export const DashboardPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const planId = searchParams.get('id');
  const [plan, setPlan] = useState<StartupPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [socialModal, setSocialModal] = useState(false);
  const [regenerating, setRegenerating] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlan = async () => {
      if (!planId) {
        setLoading(false);
        return;
      }
      const data = await getStartupPlan(planId);
      setPlan(data);
      setLoading(false);
    };
    fetchPlan();
  }, [planId]);

  const handleCopy = useCallback(async (text: string, key: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    }
  }, []);

  const handleSave = useCallback(async () => {
    if (!plan) return;
    await updateStartupPlan(plan.id, { isSaved: true });
    setPlan({ ...plan, isSaved: true });
  }, [plan]);

  const handleDownloadPDF = useCallback(() => {
    if (plan) downloadPDF(plan);
  }, [plan]);

  const handleShare = useCallback(async () => {
    if (!plan) return;
    const shareUrl = `${window.location.origin}/dashboard?id=${plan.id}`;
    if (navigator.share) {
      await navigator.share({
        title: plan.startupName,
        text: plan.tagline,
        url: shareUrl,
      });
    } else {
      handleCopy(shareUrl, 'share');
    }
  }, [plan, handleCopy]);

  const handleGenerateLogoPrompt = useCallback(async () => {
    if (!plan) return;
    setRegenerating('logo');
    try {
      const prompt = await generateLogoPrompt(
        plan.startupName,
        plan.startupCategory,
        plan.businessIdea
      );
      await updateStartupPlan(plan.id, { logoPrompt: prompt });
      setPlan({ ...plan, logoPrompt: prompt });
    } finally {
      setRegenerating(null);
    }
  }, [plan]);

  const handleGenerateSocialPosts = useCallback(async () => {
    if (!plan) return;
    setRegenerating('social');
    try {
      const posts = await generateSocialMediaPosts(
        plan.startupName,
        plan.tagline,
        plan.businessIdea
      );
      await updateStartupPlan(plan.id, { socialMediaPosts: posts as any });
      setPlan({ ...plan, socialMediaPosts: posts });
      setSocialModal(true);
    } finally {
      setRegenerating(null);
    }
  }, [plan]);

  const handleRegenerateName = useCallback(async () => {
    if (!plan) return;
    setRegenerating('name');
    try {
      const newName = await regenerateStartupName(
        {
          fullName: plan.userName,
          email: plan.userEmail,
          startupCategory: plan.startupCategory,
          interests: plan.interests,
          skills: plan.skills,
          budget: plan.budget,
          country: plan.country,
          targetAudience: plan.targetAudience,
          businessType: plan.businessType as any,
        },
        plan.startupName
      );
      await updateStartupPlan(plan.id, { startupName: newName });
      setPlan({ ...plan, startupName: newName });
    } finally {
      setRegenerating(null);
    }
  }, [plan]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <AILoader message="Loading your startup plan..." />
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <EmptyState
          icon={<Lightbulb className="w-12 h-12" />}
          title="No Startup Plan Found"
          description="Generate a new startup plan to see it displayed here."
          action={
            <Button onClick={() => (window.location.href = '/generator')}>
              Generate New Plan
            </Button>
          }
        />
      </div>
    );
  }

  const swot = plan.swotAnalysis || {
    strengths: [],
    weaknesses: [],
    opportunities: [],
    threats: [],
  };

  return (
    <div className="py-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  {plan.startupName}
                  <button
                    onClick={handleRegenerateName}
                    disabled={regenerating === 'name'}
                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <RefreshCw
                      className={cn(
                        'w-4 h-4 text-gray-400',
                        regenerating === 'name' && 'animate-spin'
                      )}
                    />
                  </button>
                </h1>
                <p className="text-lg text-gray-500 dark:text-gray-400 italic">
                  "{plan.tagline}"
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Generated on {formatDate(plan.createdAt)}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopy(JSON.stringify(plan, null, 2), 'copy')}
            >
              {copied === 'copy' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button
              variant={plan.isSaved ? 'secondary' : 'outline'}
              size="sm"
              onClick={handleSave}
              disabled={plan.isSaved}
            >
              <Bookmark className="w-4 h-4" />
              {plan.isSaved ? 'Saved' : 'Save'}
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
              <Download className="w-4 h-4" />
              Export PDF
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <Card className="lg:col-span-1 flex flex-col items-center justify-center p-8">
            <CircularProgress value={plan.successScore} size="lg" />
            <p className="mt-4 text-sm font-medium text-gray-500">Success Score</p>
          </Card>

          <Card className="lg:col-span-3 p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Key Metrics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  label: 'Business Readiness',
                  value: Math.min(plan.successScore + 10, 100),
                  color: 'blue' as const,
                },
                {
                  label: 'Market Potential',
                  value: Math.min(plan.successScore - 5, 85),
                  color: 'green' as const,
                },
                {
                  label: 'Investment Difficulty',
                  value: plan.budget.includes('Over') ? 80 : 40,
                  color: 'yellow' as const,
                },
                {
                  label: 'Growth Potential',
                  value: Math.min(plan.successScore + 15, 95),
                  color: 'gradient' as const,
                },
              ].map((metric, i) => (
                <div key={i}>
                  <Progress
                    value={metric.value}
                    color={metric.color}
                    label={metric.label}
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card padding="md">
            <CardHeader
              title="Business Idea"
              icon={<Lightbulb className="w-5 h-5" />}
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(plan.businessIdea, 'idea')}
                >
                  {copied === 'idea' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              }
            />
            <p className="text-gray-600 dark:text-gray-400">{plan.businessIdea}</p>
          </Card>

          <Card padding="md">
            <CardHeader
              title="Problem Statement"
              icon={<AlertTriangle className="w-5 h-5" />}
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(plan.problemStatement, 'problem')}
                >
                  {copied === 'problem' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              }
            />
            <p className="text-gray-600 dark:text-gray-400">{plan.problemStatement}</p>
          </Card>

          <Card padding="md" className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <CardHeader
              title="Solution"
              icon={<Shield className="w-5 h-5 text-green-600" />}
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(plan.solution, 'solution')}
                >
                  {copied === 'solution' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              }
            />
            <p className="text-gray-600 dark:text-gray-400">{plan.solution}</p>
          </Card>

          <Card padding="md">
            <CardHeader
              title="Unique Selling Proposition"
              icon={<Target className="w-5 h-5" />}
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(plan.uniqueSellingProposition, 'usp')}
                >
                  {copied === 'usp' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              }
            />
            <p className="text-lg font-medium text-blue-600 dark:text-blue-400">
              {plan.uniqueSellingProposition}
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card padding="md">
            <CardHeader title="Target Customers" icon={<Users className="w-5 h-5" />} />
            <p className="text-gray-600 dark:text-gray-400 mb-4">{plan.targetCustomers}</p>
            {plan.customerPersona && (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Customer Persona
                </h4>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Name:</span> {plan.customerPersona.name}</p>
                  <p><span className="font-medium">Age:</span> {plan.customerPersona.age}</p>
                  <p><span className="font-medium">Occupation:</span> {plan.customerPersona.occupation}</p>
                  <p><span className="font-medium">Income:</span> {plan.customerPersona.income}</p>
                  <p>
                    <span className="font-medium">Interests:</span>{' '}
                    {plan.customerPersona.interests?.join(', ')}
                  </p>
                  <p>
                    <span className="font-medium">Pain Points:</span>{' '}
                    {plan.customerPersona.painPoints?.join(', ')}
                  </p>
                </div>
              </div>
            )}
          </Card>

          <Card padding="md">
            <CardHeader title="Competitor Analysis" icon={<BarChart3 className="w-5 h-5" />} />
            <div className="space-y-4">
              {plan.competitorAnalysis?.map((competitor, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900 border-l-4 border-blue-500"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {competitor.name}
                    </h4>
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                      {competitor.marketShare}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="font-medium text-green-600">Strengths:</span>{' '}
                      {competitor.strengths}
                    </div>
                    <div>
                      <span className="font-medium text-red-600">Weaknesses:</span>{' '}
                      {competitor.weaknesses}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card padding="md">
            <CardHeader title="Revenue Model" icon={<DollarSign className="w-5 h-5" />} />
            <p className="text-gray-600 dark:text-gray-400">{plan.revenueModel}</p>
          </Card>

          <Card padding="md">
            <CardHeader title="Marketing Strategy" icon={<TrendingUp className="w-5 h-5" />} />
            <p className="text-gray-600 dark:text-gray-400">{plan.marketingStrategy}</p>
          </Card>

          <Card padding="md">
            <CardHeader title="Growth Plan" icon={<Rocket className="w-5 h-5" />} />
            <p className="text-gray-600 dark:text-gray-400">{plan.growthPlan}</p>
          </Card>
        </div>

        <Card padding="lg" className="mb-8">
          <CardHeader title="SWOT Analysis" icon={<BarChart3 className="w-5 h-5" />} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">
                Strengths
              </h4>
              <ul className="space-y-1">
                {swot.strengths.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <h4 className="font-semibold text-red-700 dark:text-red-400 mb-2">
                Weaknesses
              </h4>
              <ul className="space-y-1">
                {swot.weaknesses.map((w, i) => (
                  <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
                Opportunities
              </h4>
              <ul className="space-y-1">
                {swot.opportunities.map((o, i) => (
                  <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
              <h4 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-2">
                Threats
              </h4>
              <ul className="space-y-1">
                {swot.threats.map((t, i) => (
                  <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card padding="md">
            <CardHeader title="Estimated Investment" icon={<DollarSign className="w-5 h-5" />} />
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {plan.estimatedInvestment}
            </p>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <span className="text-sm text-gray-500">Expected Monthly Revenue</span>
              <p className="text-lg font-semibold text-green-600">{plan.expectedRevenue}</p>
            </div>
          </Card>

          <Card padding="md">
            <CardHeader title="Risks & Challenges" icon={<AlertTriangle className="w-5 h-5" />} />
            <p className="text-gray-600 dark:text-gray-400">{plan.risks}</p>
          </Card>

          <Card padding="md">
            <CardHeader title="Funding Suggestions" icon={<Gift className="w-5 h-5" />} />
            <p className="text-gray-600 dark:text-gray-400">{plan.fundingSuggestions}</p>
          </Card>

          <Card padding="md">
            <CardHeader title="Improvement Suggestions" icon={<TrendingUp className="w-5 h-5" />} />
            <p className="text-gray-600 dark:text-gray-400">{plan.improvementSuggestions}</p>
          </Card>
        </div>

        <Card padding="lg" className="mb-8">
          <CardHeader title="30-Day Launch Plan" icon={<Calendar className="w-5 h-5" />} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {plan.launchPlan?.map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    D{item.day}
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{item.task}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card
            padding="lg"
            className="bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0"
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" /> Elevator Pitch
            </h3>
            <p className="text-lg leading-relaxed">{plan.elevatorPitch}</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-4 text-white/90 hover:text-white hover:bg-white/10"
              onClick={() => handleCopy(plan.elevatorPitch, 'elevator')}
            >
              {copied === 'elevator' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy
            </Button>
          </Card>

          <Card padding="md">
            <CardHeader title="Investor Pitch" icon={<Rocket className="w-5 h-5" />} />
            <p className="text-gray-600 dark:text-gray-400">{plan.investorPitch}</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-4"
              onClick={() => handleCopy(plan.investorPitch, 'investor')}
            >
              {copied === 'investor' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy
            </Button>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card padding="md">
            <CardHeader
              title="Logo Design Prompt"
              icon={<Palette className="w-5 h-5" />}
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleGenerateLogoPrompt}
                  loading={regenerating === 'logo'}
                >
                  <RefreshCw className="w-4 h-4" />
                </Button>
              }
            />
            {plan.logoPrompt ? (
              <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 border border-blue-200 dark:border-blue-800">
                <p className="text-gray-600 dark:text-gray-400 mb-3">{plan.logoPrompt}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(plan.logoPrompt, 'logo')}
                >
                  {copied === 'logo' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  Copy Prompt
                </Button>
              </div>
            ) : (
              <Button onClick={handleGenerateLogoPrompt} loading={regenerating === 'logo'}>
                Generate Logo Prompt
              </Button>
            )}
          </Card>

          <Card padding="md">
            <CardHeader
              title="Social Media Content"
              icon={<Share2 className="w-5 h-5" />}
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleGenerateSocialPosts}
                  loading={regenerating === 'social'}
                >
                  <RefreshCw className="w-4 h-4" />
                </Button>
              }
            />
            {plan.socialMediaPosts ? (
              <Button variant="outline" onClick={() => setSocialModal(true)}>
                View Social Posts
              </Button>
            ) : (
              <Button onClick={handleGenerateSocialPosts} loading={regenerating === 'social'}>
                Generate Social Posts
              </Button>
            )}
          </Card>
        </div>

        <Modal
          isOpen={socialModal}
          onClose={() => setSocialModal(false)}
          title="Social Media Content"
          size="lg"
        >
          {plan.socialMediaPosts && (
            <div className="space-y-6">
              {[
                {
                  platform: 'Instagram',
                  icon: <Instagram className="w-5 h-5 text-pink-500" />,
                  content: plan.socialMediaPosts.instagram,
                },
                {
                  platform: 'LinkedIn',
                  icon: <Linkedin className="w-5 h-5 text-blue-600" />,
                  content: plan.socialMediaPosts.linkedin,
                },
                {
                  platform: 'Twitter/X',
                  icon: <Twitter className="w-5 h-5" />,
                  content: plan.socialMediaPosts.twitter,
                },
                {
                  platform: 'Facebook',
                  icon: <Facebook className="w-5 h-5 text-blue-500" />,
                  content: plan.socialMediaPosts.facebook,
                },
              ].map((post, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {post.icon}
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {post.platform}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{post.content}</p>
                </div>
              ))}

              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Hash className="w-5 h-5 text-gray-500" />
                  <span className="font-semibold text-gray-900 dark:text-white">Hashtags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {plan.socialMediaPosts.hashtags?.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Email Campaign
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm whitespace-pre-line">
                  {plan.socialMediaPosts.emailCampaign}
                </p>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};
