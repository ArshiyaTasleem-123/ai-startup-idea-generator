export interface StartupFormData {
  fullName: string;
  email: string;
  startupCategory: string;
  interests: string;
  skills: string;
  budget: string;
  country: string;
  targetAudience: string;
  businessType: 'Online' | 'Offline' | 'Hybrid';
}

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface CustomerPersona {
  name: string;
  age: string;
  occupation: string;
  income: string;
  interests: string[];
  painPoints: string[];
}

export interface CompetitorAnalysis {
  name: string;
  strengths: string;
  weaknesses: string;
  marketShare: string;
}

export interface LaunchPlanItem {
  day: number;
  task: string;
  completed?: boolean;
}

export interface SocialMediaPosts {
  instagram: string;
  linkedin: string;
  twitter: string;
  facebook: string;
  hashtags: string[];
  adCaption: string;
  emailCampaign: string;
}

export interface StartupPlan {
  id: string;
  userName: string;
  userEmail: string;
  startupCategory: string;
  interests: string;
  skills: string;
  budget: string;
  country: string;
  targetAudience: string;
  businessType: string;
  startupName: string;
  tagline: string;
  businessIdea: string;
  problemStatement: string;
  solution: string;
  uniqueSellingProposition: string;
  targetCustomers: string;
  customerPersona: CustomerPersona;
  competitorAnalysis: CompetitorAnalysis[];
  revenueModel: string;
  marketingStrategy: string;
  swotAnalysis: SWOTAnalysis;
  estimatedInvestment: string;
  expectedRevenue: string;
  growthPlan: string;
  risks: string;
  fundingSuggestions: string;
  launchPlan: LaunchPlanItem[];
  elevatorPitch: string;
  investorPitch: string;
  successScore: number;
  improvementSuggestions: string;
  logoPrompt: string;
  socialMediaPosts: SocialMediaPosts;
  isSaved: boolean;
  createdAt: string;
}

export interface FormDataErrors {
  fullName?: string;
  email?: string;
  startupCategory?: string;
  interests?: string;
  skills?: string;
  budget?: string;
  country?: string;
  targetAudience?: string;
  businessType?: string;
}

export type ThemeMode = 'light' | 'dark';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

export interface DatabaseStartupPlan {
  id: string;
  user_name: string;
  user_email: string;
  startup_category: string;
  interests: string;
  skills: string;
  budget: string;
  country: string;
  target_audience: string;
  business_type: string;
  startup_name: string;
  tagline: string;
  business_idea: string;
  problem_statement: string;
  solution: string;
  unique_selling_proposition: string;
  target_customers: string;
  customer_persona: CustomerPersona;
  competitor_analysis: CompetitorAnalysis[];
  revenue_model: string;
  marketing_strategy: string;
  swot_analysis: SWOTAnalysis;
  estimated_investment: string;
  expected_revenue: string;
  growth_plan: string;
  risks: string;
  funding_suggestions: string;
  launch_plan: LaunchPlanItem[];
  elevator_pitch: string;
  investor_pitch: string;
  success_score: number;
  improvement_suggestions: string;
  logo_prompt: string;
  social_media_posts: SocialMediaPosts;
  is_saved: boolean;
  created_at: string;
}
