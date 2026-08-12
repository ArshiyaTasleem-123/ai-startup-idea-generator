import { StartupPlan } from '../types';
import { formatDate } from '../utils/helpers';

export function generatePDFContent(plan: StartupPlan): string {
  const swot = plan.swotAnalysis;
  const launchPlanHTML = plan.launchPlan
    ?.map((item) => `<tr><td>Day ${item.day}</td><td>${item.task}</td></tr>`)
    .join('');

  const competitorHTML = plan.competitorAnalysis
    ?.map(
      (c) => `
        <div style="margin-bottom: 15px; padding: 15px; border-left: 4px solid #3b82f6;">
          <strong>${c.name}</strong><br>
          <span style="color: #666;">Market Share: ${c.marketShare}</span><br>
          <p><strong>Strengths:</strong> ${c.strengths}</p>
          <p><strong>Weaknesses:</strong> ${c.weaknesses}</p>
        </div>
      `
    )
    .join('');

  const socialHTML = plan.socialMediaPosts
    ? `
    <div style="margin-top: 30px;">
      <h2 style="color: #3b82f6;">Social Media Content</h2>
      <div style="background: #f3f4f6; padding: 15px; margin: 10px 0;">
        <strong>Instagram:</strong><br>${plan.socialMediaPosts.instagram}
      </div>
      <div style="background: #f3f4f6; padding: 15px; margin: 10px 0;">
        <strong>LinkedIn:</strong><br>${plan.socialMediaPosts.linkedin}
      </div>
      <div style="background: #f3f4f6; padding: 15px; margin: 10px 0;">
        <strong>Twitter/X:</strong><br>${plan.socialMediaPosts.twitter}
      </div>
      <div style="background: #f3f4f6; padding: 15px; margin: 10px 0;">
        <strong>Hashtags:</strong><br>${plan.socialMediaPosts.hashtags?.join(' ') || ''}
      </div>
    </div>
  `
    : '';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${plan.startupName} - Business Plan</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #333; }
    h1 { color: #1e3a5f; border-bottom: 3px solid #3b82f6; padding-bottom: 10px; }
    h2 { color: #3b82f6; margin-top: 30px; }
    h3 { color: #4b5563; }
    .header { text-align: center; margin-bottom: 40px; }
    .logo-prompt { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 20px; border-radius: 10px; margin: 20px 0; }
    .section { margin: 25px 0; }
    .swot-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
    .swot-box { padding: 15px; border-radius: 8px; }
    .strengths { background: #dcfce7; }
    .weaknesses { background: #fee2e2; }
    .opportunities { background: #dbeafe; }
    .threats { background: #fef3c7; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
    th { background: #f3f4f6; }
    .score { display: inline-block; padding: 10px 20px; border-radius: 50px; font-weight: bold; font-size: 24px; }
    .score-high { background: #dcfce7; color: #166534; }
    .score-medium { background: #dbeafe; color: #1e40af; }
    .score-low { background: #fef3c7; color: #92400e; }
    .footer { margin-top: 50px; text-align: center; color: #666; border-top: 1px solid #ddd; padding-top: 20px; }
    ul { margin: 10px 0; padding-left: 20px; }
  </style>
</head>
<body>
  <div class="header">
    <h1 style="font-size: 36px; margin-bottom: 5px;">${plan.startupName}</h1>
    <p style="font-size: 20px; color: #666; font-style: italic;">"${plan.tagline}"</p>
    <p style="color: #888; margin-top: 10px;">Generated on ${formatDate(plan.createdAt)}</p>
  </div>

  <div class="logo-prompt">
    <h3 style="color: white; margin-top: 0;">Logo Design Prompt</h3>
    <p>${plan.logoPrompt || 'Generate a professional logo for this startup'}</p>
  </div>

  <div style="text-align: center; margin: 30px 0;">
    <span class="score ${plan.successScore >= 70 ? 'score-high' : plan.successScore >= 50 ? 'score-medium' : 'score-low'}">
      Success Score: ${plan.successScore}/100
    </span>
  </div>

  <h2>Business Overview</h2>
  <div class="section">
    <h3>Business Idea</h3>
    <p>${plan.businessIdea}</p>
  </div>

  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
    <div class="section" style="background: #f0f9ff; padding: 20px; border-radius: 10px;">
      <h3 style="margin-top: 0;">Problem Statement</h3>
      <p>${plan.problemStatement}</p>
    </div>
    <div class="section" style="background: #f0fdf4; padding: 20px; border-radius: 10px;">
      <h3 style="margin-top: 0;">Solution</h3>
      <p>${plan.solution}</p>
    </div>
  </div>

  <div class="section">
    <h3>Unique Selling Proposition</h3>
    <p style="font-size: 18px; font-weight: bold; color: #3b82f6;">${plan.uniqueSellingProposition}</p>
  </div>

  <div class="section">
    <h3>Target Customers</h3>
    <p>${plan.targetCustomers}</p>
  </div>

  <div class="section">
    <h3>Customer Persona</h3>
    <div style="background: #f8fafc; padding: 20px; border-radius: 10px; border-left: 4px solid #3b82f6;">
      <p><strong>Name:</strong> ${plan.customerPersona?.name || 'N/A'}</p>
      <p><strong>Age:</strong> ${plan.customerPersona?.age || 'N/A'}</p>
      <p><strong>Occupation:</strong> ${plan.customerPersona?.occupation || 'N/A'}</p>
      <p><strong>Income:</strong> ${plan.customerPersona?.income || 'N/A'}</p>
      <p><strong>Interests:</strong> ${plan.customerPersona?.interests?.join(', ') || 'N/A'}</p>
      <p><strong>Pain Points:</strong> ${plan.customerPersona?.painPoints?.join(', ') || 'N/A'}</p>
    </div>
  </div>

  <h2>Competitor Analysis</h2>
  ${competitorHTML || '<p>No competitor analysis available</p>'}

  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 30px;">
    <div class="section" style="background: #f0fdf4; padding: 20px; border-radius: 10px;">
      <h3 style="margin-top: 0;">Revenue Model</h3>
      <p>${plan.revenueModel}</p>
    </div>
    <div class="section" style="background: #fef3c7; padding: 20px; border-radius: 10px;">
      <h3 style="margin-top: 0;">Estimated Investment</h3>
      <p><strong>${plan.estimatedInvestment}</strong></p>
      <h4 style="margin-top: 15px;">Expected Monthly Revenue</h4>
      <p>${plan.expectedRevenue}</p>
    </div>
  </div>

  <h2>Marketing Strategy</h2>
  <p>${plan.marketingStrategy}</p>

  <h2>SWOT Analysis</h2>
  <div class="swot-grid">
    <div class="swot-box strengths">
      <h3 style="margin-top: 0; color: #166534;">Strengths</h3>
      <ul>${swot?.strengths?.map((s) => `<li>${s}</li>`).join('') || ''}</ul>
    </div>
    <div class="swot-box weaknesses">
      <h3 style="margin-top: 0; color: #991b1b;">Weaknesses</h3>
      <ul>${swot?.weaknesses?.map((w) => `<li>${w}</li>`).join('') || ''}</ul>
    </div>
    <div class="swot-box opportunities">
      <h3 style="margin-top: 0; color: #1e40af;">Opportunities</h3>
      <ul>${swot?.opportunities?.map((o) => `<li>${o}</li>`).join('') || ''}</ul>
    </div>
    <div class="swot-box threats">
      <h3 style="margin-top: 0; color: #92400e;">Threats</h3>
      <ul>${swot?.threats?.map((t) => `<li>${t}</li>`).join('') || ''}</ul>
    </div>
  </div>

  <h2>Growth Plan</h2>
  <p>${plan.growthPlan}</p>

  <h2>Risks & Challenges</h2>
  <p>${plan.risks}</p>

  <h2>Funding Suggestions</h2>
  <p>${plan.fundingSuggestions}</p>

  <h2>30-Day Launch Plan</h2>
  <table>
    <thead><tr><th>Day</th><th>Task</th></tr></thead>
    <tbody>${launchPlanHTML || ''}</tbody>
  </table>

  <h2>Elevator Pitch</h2>
  <div style="background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); color: white; padding: 25px; border-radius: 10px; font-size: 18px;">
    ${plan.elevatorPitch}
  </div>

  <h2>Investor Pitch</h2>
  <div style="background: #f8fafc; padding: 25px; border-radius: 10px; border-left: 4px solid #3b82f6;">
    ${plan.investorPitch}
  </div>

  ${socialHTML}

  <h2>Improvement Suggestions</h2>
  <p>${plan.improvementSuggestions}</p>

  <div class="footer">
    <p>Generated by AI Startup Idea Generator</p>
    <p style="font-size: 12px;">This plan was created based on user inputs and AI analysis.</p>
  </div>
</body>
</html>
  `;
}

export function downloadPDF(plan: StartupPlan): void {
  const content = generatePDFContent(plan);
  const blob = new Blob([content], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${plan.startupName.replace(/\s+/g, '_')}_Business_Plan.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
