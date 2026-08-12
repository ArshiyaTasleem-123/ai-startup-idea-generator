import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button, Input, TextArea, Select, RadioGroup, Card, AILoader } from '../components/ui';
import { CATEGORIES, COUNTRIES, getBudgetRanges } from '../utils/constants';
import { validateEmail } from '../utils/helpers';
import { generateStartupPlan, generateLogoPrompt, generateSocialMediaPosts } from '../services/ai';
import { saveStartupPlan } from '../services/api';
import { StartupFormData, FormDataErrors } from '../types';

export const GeneratorPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<StartupFormData>({
    fullName: '',
    email: '',
    startupCategory: '',
    interests: '',
    skills: '',
    budget: '',
    country: '',
    targetAudience: '',
    businessType: 'Online',
  });
  const [errors, setErrors] = useState<FormDataErrors>({});

  const validate = (): boolean => {
    const newErrors: FormDataErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.startupCategory) {
      newErrors.startupCategory = 'Please select a category';
    }
    if (!formData.interests.trim()) {
      newErrors.interests = 'Interests are required';
    }
    if (!formData.skills.trim()) {
      newErrors.skills = 'Skills are required';
    }
    if (!formData.budget) {
      newErrors.budget = 'Please select a budget range';
    }
    if (!formData.country) {
      newErrors.country = 'Please select a country';
    }
    if (!formData.targetAudience.trim()) {
      newErrors.targetAudience = 'Target audience is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const planData = await generateStartupPlan(formData);

      const logoPrompt = await generateLogoPrompt(
        planData.startupName || '',
        formData.startupCategory,
        planData.businessIdea || ''
      );

      const socialPosts = await generateSocialMediaPosts(
        planData.startupName || '',
        planData.tagline || '',
        planData.businessIdea || ''
      );

      const savedPlan = await saveStartupPlan(formData, {
        ...planData,
        logoPrompt,
        socialMediaPosts: socialPosts,
      });

      if (savedPlan) {
        navigate(`/dashboard?id=${savedPlan.id}`);
      }
    } catch (error) {
      console.error('Error generating plan:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof StartupFormData, value: string) => {
    if (field === 'country') {
      setFormData((prev) => ({ ...prev, country: value, budget: '' }));
      setErrors((prev) => ({ ...prev, country: undefined, budget: undefined }));
      return;
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-2xl">
          <AILoader message="Analyzing your inputs and generating your comprehensive startup plan..." />
        </Card>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Startup Idea Generator
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Fill in the details below and let our AI generate a comprehensive business plan tailored to your vision.
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                error={errors.fullName}
              />
              <Input
                label="Email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                error={errors.email}
              />
            </div>

            <Select
              label="Startup Category"
              placeholder="Select a category"
              options={CATEGORIES.map((c) => ({ value: c, label: c }))}
              value={formData.startupCategory}
              onChange={(e) => updateField('startupCategory', e.target.value)}
              error={errors.startupCategory}
            />

            <TextArea
              label="Interests"
              placeholder="e.g., Technology, Innovation, Sustainability..."
              value={formData.interests}
              onChange={(e) => updateField('interests', e.target.value)}
              error={errors.interests}
              rows={3}
              helperText="What topics excite you the most?"
            />

            <TextArea
              label="Skills"
              placeholder="e.g., Programming, Marketing, Design..."
              value={formData.skills}
              onChange={(e) => updateField('skills', e.target.value)}
              error={errors.skills}
              rows={3}
              helperText="What skills do you bring to the table?"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Budget Range"
                placeholder={formData.country ? 'Select budget' : 'Select a country first'}
                options={getBudgetRanges(formData.country).map((b) => ({ value: b, label: b }))}
                value={formData.budget}
                onChange={(e) => updateField('budget', e.target.value)}
                error={errors.budget}
                disabled={!formData.country}
              />
              <Select
                label="Country"
                placeholder="Select country"
                options={COUNTRIES.map((c) => ({ value: c, label: c }))}
                value={formData.country}
                onChange={(e) => updateField('country', e.target.value)}
                error={errors.country}
              />
            </div>

            <TextArea
              label="Target Audience"
              placeholder="Describe your ideal customers..."
              value={formData.targetAudience}
              onChange={(e) => updateField('targetAudience', e.target.value)}
              error={errors.targetAudience}
              rows={3}
              helperText="Who will benefit from your startup?"
            />

            <RadioGroup
              label="Business Type"
              name="businessType"
              options={[
                { value: 'Online', label: 'Online' },
                { value: 'Offline', label: 'Offline' },
                { value: 'Hybrid', label: 'Hybrid' },
              ]}
              value={formData.businessType}
              onChange={(value) =>
                updateField('businessType', value as StartupFormData['businessType'])
              }
            />

            <div className="pt-6">
              <Button
                type="submit"
                size="lg"
                className="w-full py-4 text-lg rounded-xl group"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Startup Plan
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};
