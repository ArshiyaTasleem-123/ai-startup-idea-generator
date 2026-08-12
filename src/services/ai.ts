import { StartupFormData, StartupPlan } from '../types';

// Environment variables
const AI_PROVIDER = import.meta.env.VITE_AI_PROVIDER || 'gemini';
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const GEMINI_MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.0-flash';
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';
const OPENAI_MODEL = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini';

interface OpenAIResponse {
  choices: { message: { content: string } }[];
}

interface GeminiResponse {
  candidates: { content: { parts: { text: string }[] } }[];
}

const SYSTEM_PROMPT =
  'You are an expert startup consultant and business planner. Always respond with valid JSON when asked. Be creative but practical. Never wrap JSON in markdown code blocks.';

async function callGemini(prompt: string): Promise<string> {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: `${SYSTEM_PROMPT}\n\n${prompt}` }],
        },
      ],
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: 8192,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${error}`);
  }

  const data: GeminiResponse = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
}

async function callOpenAI(prompt: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      temperature: 0.8,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data: OpenAIResponse = await response.json();
  return data.choices[0]?.message?.content || '';
}

async function callAI(prompt: string): Promise<string> {
  try {
    if (AI_PROVIDER === 'gemini') {
      if (!GEMINI_API_KEY) {
        throw new Error('VITE_GEMINI_API_KEY is not set in environment variables');
      }
      return await callGemini(prompt);
    } else {
      if (!OPENAI_API_KEY) {
        throw new Error('VITE_OPENAI_API_KEY is not set in environment variables');
      }
      return await callOpenAI(prompt);
    }
  } catch (error) {
    console.error('AI API call failed:', error);
    throw error;
  }
}

export async function generateStartupPlan(
  formData: StartupFormData
): Promise<Partial<StartupPlan>> {
  const prompt = `Generate a comprehensive startup business plan for the following inputs. Respond ONLY with valid JSON matching the structure provided.

User Inputs:
- Full Name: ${formData.fullName}
- Startup Category: ${formData.startupCategory}
- Interests: ${formData.interests}
- Skills: ${formData.skills}
- Budget: ${formData.budget}
- Country: ${formData.country}
- Target Audience: ${formData.targetAudience}
- Business Type: ${formData.businessType}

Generate a complete startup plan with the following fields (respond ONLY with valid JSON, no markdown):
{
  "startupName": "creative startup name",
  "tagline": "memorable tagline",
  "businessIdea": "detailed business idea description",
  "problemStatement": "the problem being solved",
  "solution": "the proposed solution",
  "uniqueSellingProposition": "what makes this unique",
  "targetCustomers": "description of target customers",
  "customerPersona": {
    "name": "persona name",
    "age": "age range",
    "occupation": "typical occupation",
    "income": "income range",
    "interests": ["interest1", "interest2"],
    "painPoints": ["pain1", "pain2"]
  },
  "competitorAnalysis": [
    {
      "name": "competitor name",
      "strengths": "their strengths",
      "weaknesses": "their weaknesses",
      "marketShare": "estimated market share"
    }
  ],
  "revenueModel": "how the business makes money",
  "marketingStrategy": "detailed marketing approach",
  "swotAnalysis": {
    "strengths": ["strength1", "strength2", "strength3"],
    "weaknesses": ["weakness1", "weakness2"],
    "opportunities": ["opportunity1", "opportunity2"],
    "threats": ["threat1", "threat2"]
  },
  "estimatedInvestment": "estimated initial investment needed",
  "expectedRevenue": "expected monthly revenue in first year",
  "growthPlan": "5-year growth strategy",
  "risks": "potential risks and challenges",
  "fundingSuggestions": "funding options and suggestions",
  "launchPlan": [
    {"day": 1, "task": "task description"},
    {"day": 2, "task": "task description"}
  ],
  "elevatorPitch": "30-second pitch",
  "investorPitch": "2-minute investor pitch",
  "successScore": 75,
  "improvementSuggestions": "suggestions for improving success chances"
}`;

  try {
    const response = await callAI(prompt);
    return JSON.parse(response);
  } catch {
    return generateFallbackPlan(formData);
  }
}

export async function generateLogoPrompt(
  startupName: string,
  category: string,
  businessIdea: string
): Promise<string> {
  const prompt = `Generate a detailed AI image generation prompt for a professional startup logo.

Startup Name: ${startupName}
Category: ${category}
Business Idea: ${businessIdea}

Respond with a single paragraph describing the logo design for an AI image generator. Include:
- Style (minimalist, modern, vintage, etc.)
- Color palette
- Typography style
- Icon/symbol suggestions
- Overall mood and feel

Keep it concise but descriptive. Respond with ONLY the prompt text, no JSON.`;

  try {
    return await callAI(prompt);
  } catch {
    return `A professional minimalist logo for ${startupName}, a ${category} startup. Modern flat design with a clean icon representing ${businessIdea.slice(0, 80)}. Blue and white color palette, bold sans-serif typography, centered on a white background.`;
  }
}

export async function generateSocialMediaPosts(
  startupName: string,
  tagline: string,
  businessIdea: string
): Promise<StartupPlan['socialMediaPosts']> {
  const prompt = `Generate social media content for this startup.

Startup Name: ${startupName}
Tagline: ${tagline}
Business Idea: ${businessIdea}

Respond ONLY with valid JSON:
{
  "instagram": "engaging Instagram post with emojis",
  "linkedin": "professional LinkedIn post",
  "twitter": "engaging tweet under 280 characters",
  "facebook": "engaging Facebook post",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3", "hashtag4", "hashtag5"],
  "adCaption": "short ad copy for paid campaigns",
  "emailCampaign": "email subject line and body for outreach"
}`;

  try {
    const response = await callAI(prompt);
    return JSON.parse(response);
  } catch {
    return {
      instagram: `Exciting news! Introducing ${startupName} - ${tagline}. We're here to change the game!`,
      linkedin: `Proud to announce ${startupName}. ${businessIdea}`,
      twitter: `${startupName} is launching soon! ${tagline} #Startup #Innovation`,
      facebook: `Hello world! We're ${startupName}. ${tagline}. Stay tuned for updates!`,
      hashtags: ['startup', 'innovation', 'business', 'entrepreneur', 'launch'],
      adCaption: `Discover ${startupName} - Innovation starts here.`,
      emailCampaign: `Subject: Introducing ${startupName}\n\nHello,\n\nWe're excited to introduce ${startupName}!\n\n${businessIdea}\n\nStay tuned for updates.\n\nBest,\nThe ${startupName} Team`,
    };
  }
}

export async function regenerateStartupName(
  formData: StartupFormData,
  currentName: string
): Promise<string> {
  const prompt = `Generate 5 alternative startup names for this business.

Current Name: ${currentName}
Category: ${formData.startupCategory}
Interests: ${formData.interests}
Business Type: ${formData.businessType}

Respond with ONLY a JSON array of 5 strings, like: ["Name1", "Name2", "Name3", "Name4", "Name5"]`;

  const response = await callAI(prompt);
  try {
    const names = JSON.parse(response);
    return names[Math.floor(Math.random() * names.length)];
  } catch {
    return `${formData.startupCategory} Innovators ${Math.floor(Math.random() * 100)}`;
  }
}

export async function generateFAQ(
  startupName: string,
  businessIdea: string
): Promise<Array<{ question: string; answer: string }>> {
  const prompt = `Generate 5 FAQ items for this startup.

Startup Name: ${startupName}
Business Idea: ${businessIdea}

Respond ONLY with valid JSON array:
[
  {"question": "What is...?", "answer": "..."},
  {"question": "How does...?", "answer": "..."}
]`;

  const response = await callAI(prompt);
  try {
    return JSON.parse(response);
  } catch {
    return [
      {
        question: `What is ${startupName}?`,
        answer: businessIdea,
      },
      {
        question: 'How do I get started?',
        answer: 'Simply sign up on our platform and follow the onboarding process.',
      },
    ];
  }
}

export async function generateSlogan(
  startupName: string,
  tagline: string
): Promise<string[]> {
  const prompt = `Generate 5 catchy slogans for this startup.

Name: ${startupName}
Tagline: ${tagline}

Respond ONLY with a JSON array of 5 strings.`;

  const response = await callAI(prompt);
  try {
    return JSON.parse(response);
  } catch {
    return [
      tagline,
      `${startupName} - Innovation Redefined`,
      `The Future is ${startupName}`,
      `${startupName} - Where Ideas Come to Life`,
      `Experience ${startupName} Today`,
    ];
  }
}

function generateFallbackPlan(formData: StartupFormData): Partial<StartupPlan> {
  const category = formData.startupCategory.toLowerCase();
  const name = `${category.charAt(0).toUpperCase() + category.slice(1)}Hub`;

  return {
    startupName: name,
    tagline: 'Innovating the future, today.',
    businessIdea: `A ${formData.businessType.toLowerCase()} business in ${category} sector targeting ${formData.targetAudience}.`,
    problemStatement: `Finding quality ${category} solutions is challenging for ${formData.targetAudience}.`,
    solution: `${name} provides accessible, innovative ${category} solutions tailored for ${formData.targetAudience}.`,
    uniqueSellingProposition: 'Combining innovation with user-centric design.',
    targetCustomers: formData.targetAudience,
    customerPersona: {
      name: 'Typical User',
      age: '25-45',
      occupation: 'Professional',
      income: '$50,000-$100,000',
      interests: formData.interests.split(',').map((i) => i.trim()),
      painPoints: ['Time constraints', 'Quality concerns', 'Budget limitations'],
    },
    competitorAnalysis: [
      {
        name: 'Market Leader',
        strengths: 'Brand recognition',
        weaknesses: 'Higher prices',
        marketShare: '30%',
      },
    ],
    revenueModel: 'Subscription + Premium features',
    marketingStrategy: 'Digital marketing, content creation, partnerships',
    swotAnalysis: {
      strengths: ['Innovative approach', 'User-focused'],
      weaknesses: ['New entrant', 'Limited resources'],
      opportunities: ['Growing market', 'Digital transformation'],
      threats: ['Competition', 'Economic factors'],
    },
    estimatedInvestment: formData.budget,
    expectedRevenue: '$5,000 - $15,000/month',
    growthPlan: 'Year 1: Establish presence. Year 2-3: Expand. Year 4-5: Scale.',
    risks: 'Market competition, regulatory changes',
    fundingSuggestions: 'Bootstrapping, angel investors, crowdfunding',
    launchPlan: [
      { day: 1, task: 'Define MVP features' },
      { day: 7, task: 'Build landing page' },
      { day: 14, task: 'Launch beta' },
      { day: 21, task: 'Gather feedback' },
      { day: 30, task: 'Full launch' },
    ],
    elevatorPitch: `${name} helps ${formData.targetAudience} solve ${category} challenges.`,
    investorPitch: `${name} is a ${formData.businessType} platform addressing the $10B ${category} market.`,
    successScore: 65,
    improvementSuggestions: 'Focus on user acquisition and product-market fit.',
  };
}
