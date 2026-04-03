"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { farmType, projectType, fundingSource, budgetRange, environmentalPractices, communityImpact, applicantExperience } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a grant writing specialist with deep expertise in USDA agricultural grants, SBA small business funding, environmental quality incentive programs, and agricultural business development." },
        { role: "user", content: `Generate a comprehensive agribusiness grant proposal.

**Applicant Details:**
- Farm/Business Type: ${farmType}
- Project Type: ${projectType}
- Funding Source: ${fundingSource}
- Budget Range: ${budgetRange}
- Environmental Practices: ${environmentalPractices || "Not specified"}
- Community Impact: ${communityImpact || "Not specified"}
- Applicant Experience: ${applicantExperience || "Not specified"}

Generate a complete grant proposal covering ALL of the following sections:

## 1. Grant Narrative
A compelling executive summary (300-500 words) that explains the ${farmType} operation, the ${projectType} project, and why the applicant deserves ${fundingSource} funding.

## 2. Project Description
Detailed description of the proposed project aligned with ${projectType} priorities for ${fundingSource}. Include specific goals, measurable objectives, and implementation timeline.

## 3. Budget Justification
Detailed budget breakdown for ${budgetRange}, including:
- Personnel costs
- Equipment/materials
- Contractor costs
- Indirect costs
- Match/in-kind contributions
Explain how each line item directly supports project goals.

## 4. Environmental Impact Statement
How the project ${environmentalPractices ? `will enhance environmental practices: ${environmentalPractices}` : "will incorporate sustainable agricultural practices and minimize environmental footprint"}.

## 5. Community Benefit Analysis
${communityImpact ? `How the project addresses community needs: ${communityImpact}` : "Analyze the local economic impact, job creation potential, and food security benefits of this project"}.

## 6. Supporting Documents Checklist
List of required and recommended supporting documents for ${fundingSource}, including:
- SF-424 forms
- Environmental questionnaire
- Financial statements
- Maps/site plans
- Letters of support
- Certifications

Format as clean markdown with headers, tables for budget, and numbered lists for compliance items.` },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
