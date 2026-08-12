import { supabase } from '../lib/supabase';
import { StartupPlan, StartupFormData, DatabaseStartupPlan } from '../types';

function transformToPlan(db: DatabaseStartupPlan): StartupPlan {
  return {
    id: db.id,
    userName: db.user_name,
    userEmail: db.user_email,
    startupCategory: db.startup_category,
    interests: db.interests,
    skills: db.skills,
    budget: db.budget,
    country: db.country,
    targetAudience: db.target_audience,
    businessType: db.business_type,
    startupName: db.startup_name,
    tagline: db.tagline,
    businessIdea: db.business_idea,
    problemStatement: db.problem_statement,
    solution: db.solution,
    uniqueSellingProposition: db.unique_selling_proposition,
    targetCustomers: db.target_customers,
    customerPersona: db.customer_persona,
    competitorAnalysis: db.competitor_analysis,
    revenueModel: db.revenue_model,
    marketingStrategy: db.marketing_strategy,
    swotAnalysis: db.swot_analysis,
    estimatedInvestment: db.estimated_investment,
    expectedRevenue: db.expected_revenue,
    growthPlan: db.growth_plan,
    risks: db.risks,
    fundingSuggestions: db.funding_suggestions,
    launchPlan: db.launch_plan,
    elevatorPitch: db.elevator_pitch,
    investorPitch: db.investor_pitch,
    successScore: db.success_score,
    improvementSuggestions: db.improvement_suggestions,
    logoPrompt: db.logo_prompt,
    socialMediaPosts: db.social_media_posts,
    isSaved: db.is_saved,
    createdAt: db.created_at,
  };
}

function transformToDb(updates: Partial<StartupPlan>): Record<string, unknown> {
  const db: Record<string, unknown> = {};
  if (updates.startupName !== undefined) db.startup_name = updates.startupName;
  if (updates.tagline !== undefined) db.tagline = updates.tagline;
  if (updates.businessIdea !== undefined) db.business_idea = updates.businessIdea;
  if (updates.problemStatement !== undefined) db.problem_statement = updates.problemStatement;
  if (updates.solution !== undefined) db.solution = updates.solution;
  if (updates.uniqueSellingProposition !== undefined) db.unique_selling_proposition = updates.uniqueSellingProposition;
  if (updates.targetCustomers !== undefined) db.target_customers = updates.targetCustomers;
  if (updates.customerPersona !== undefined) db.customer_persona = updates.customerPersona;
  if (updates.competitorAnalysis !== undefined) db.competitor_analysis = updates.competitorAnalysis;
  if (updates.revenueModel !== undefined) db.revenue_model = updates.revenueModel;
  if (updates.marketingStrategy !== undefined) db.marketing_strategy = updates.marketingStrategy;
  if (updates.swotAnalysis !== undefined) db.swot_analysis = updates.swotAnalysis;
  if (updates.estimatedInvestment !== undefined) db.estimated_investment = updates.estimatedInvestment;
  if (updates.expectedRevenue !== undefined) db.expected_revenue = updates.expectedRevenue;
  if (updates.growthPlan !== undefined) db.growth_plan = updates.growthPlan;
  if (updates.risks !== undefined) db.risks = updates.risks;
  if (updates.fundingSuggestions !== undefined) db.funding_suggestions = updates.fundingSuggestions;
  if (updates.launchPlan !== undefined) db.launch_plan = updates.launchPlan;
  if (updates.elevatorPitch !== undefined) db.elevator_pitch = updates.elevatorPitch;
  if (updates.investorPitch !== undefined) db.investor_pitch = updates.investorPitch;
  if (updates.successScore !== undefined) db.success_score = updates.successScore;
  if (updates.improvementSuggestions !== undefined) db.improvement_suggestions = updates.improvementSuggestions;
  if (updates.logoPrompt !== undefined) db.logo_prompt = updates.logoPrompt;
  if (updates.socialMediaPosts !== undefined) db.social_media_posts = updates.socialMediaPosts;
  if (updates.isSaved !== undefined) db.is_saved = updates.isSaved;
  return db;
}

export const saveStartupPlan = async (
  formData: StartupFormData,
  planData: Partial<StartupPlan>
): Promise<StartupPlan | null> => {
  const dbUpdates = transformToDb(planData);

  const { data, error } = await supabase
    .from('startup_plans')
    .insert({
      user_name: formData.fullName,
      user_email: formData.email,
      startup_category: formData.startupCategory,
      interests: formData.interests,
      skills: formData.skills,
      budget: formData.budget,
      country: formData.country,
      target_audience: formData.targetAudience,
      business_type: formData.businessType,
      ...dbUpdates,
    })
    .select()
    .single();

  if (error) {
    console.error('Error saving startup plan:', error);
    return null;
  }

  return transformToPlan(data as DatabaseStartupPlan);
};

export const getStartupPlan = async (id: string): Promise<StartupPlan | null> => {
  const { data, error } = await supabase
    .from('startup_plans')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error fetching startup plan:', error);
    return null;
  }

  return data ? transformToPlan(data as DatabaseStartupPlan) : null;
};

export const getAllStartupPlans = async (): Promise<StartupPlan[]> => {
  const { data, error } = await supabase
    .from('startup_plans')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching startup plans:', error);
    return [];
  }

  return (data as DatabaseStartupPlan[]).map(transformToPlan);
};

export const getSavedStartupPlans = async (): Promise<StartupPlan[]> => {
  const { data, error } = await supabase
    .from('startup_plans')
    .select('*')
    .eq('is_saved', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching saved startup plans:', error);
    return [];
  }

  return (data as DatabaseStartupPlan[]).map(transformToPlan);
};

export const updateStartupPlan = async (
  id: string,
  updates: Partial<StartupPlan>
): Promise<boolean> => {
  const dbUpdates = transformToDb(updates);

  const { error } = await supabase
    .from('startup_plans')
    .update(dbUpdates)
    .eq('id', id);

  if (error) {
    console.error('Error updating startup plan:', error);
    return false;
  }

  return true;
};

export const deleteStartupPlan = async (id: string): Promise<boolean> => {
  const { error } = await supabase.from('startup_plans').delete().eq('id', id);

  if (error) {
    console.error('Error deleting startup plan:', error);
    return false;
  }

  return true;
};

export const searchStartupPlans = async (
  query: string
): Promise<StartupPlan[]> => {
  const { data, error } = await supabase
    .from('startup_plans')
    .select('*')
    .or(
      `startup_name.ilike.%${query}%,user_name.ilike.%${query}%,startup_category.ilike.%${query}%`
    )
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error searching startup plans:', error);
    return [];
  }

  return (data as DatabaseStartupPlan[]).map(transformToPlan);
};
