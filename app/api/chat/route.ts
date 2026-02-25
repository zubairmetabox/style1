import { openai } from '@ai-sdk/openai';
import { stepCountIs, streamText, tool } from 'ai';
import { z } from 'zod';

const CompatibilityInput = z.object({
  industry: z.string().min(2),
  employeeCount: z.number().int().positive(),
  challenges: z.array(z.string()).min(1),
  budgetTier: z.enum(['starter', 'growth', 'advanced']),
});

type CompatibilityInput = z.infer<typeof CompatibilityInput>;

async function getModuleCatalog() {
  'use cache';

  return {
    manufacturing: ['Zoho Inventory', 'Zoho Books', 'Zoho Analytics'],
    retail: ['Zoho Commerce', 'Zoho Books', 'Zoho Inventory', 'Zoho CRM'],
    distribution: ['Zoho Inventory', 'Zoho Books', 'Zoho CRM', 'Zoho Analytics'],
    professional_services: ['Zoho CRM', 'Zoho Projects', 'Zoho Desk', 'Zoho Books'],
    hospitality: ['Zoho Books', 'Zoho Inventory', 'Zoho CRM'],
    logistics: ['Zoho Inventory', 'Zoho CRM', 'Zoho Analytics', 'Zoho Books'],
    default: ['Zoho Books', 'Zoho CRM', 'Zoho Projects'],
  } as const;
}

function normalizeIndustry(input: string) {
  const value = input.toLowerCase();
  if (value.includes('manufact')) return 'manufacturing';
  if (value.includes('retail')) return 'retail';
  if (value.includes('distrib') || value.includes('wholesale')) return 'distribution';
  if (value.includes('service') || value.includes('consult')) return 'professional_services';
  if (value.includes('hospital')) return 'hospitality';
  if (value.includes('logistic') || value.includes('transport')) return 'logistics';
  return 'default';
}

function selectByBudget(modules: string[], budgetTier: CompatibilityInput['budgetTier']) {
  if (budgetTier === 'advanced') return modules;
  if (budgetTier === 'growth') return modules.slice(0, 3);
  return modules.slice(0, 2);
}

function applyChallenges(modules: string[], challenges: string[]) {
  const lower = challenges.map((c) => c.toLowerCase());
  const withExtras = [...modules];

  if (lower.some((c) => c.includes('support') || c.includes('ticket'))) {
    withExtras.push('Zoho Desk');
  }
  if (lower.some((c) => c.includes('pipeline') || c.includes('lead'))) {
    withExtras.push('Zoho CRM');
  }
  if (lower.some((c) => c.includes('insight') || c.includes('report') || c.includes('kpi'))) {
    withExtras.push('Zoho Analytics');
  }

  return [...new Set(withExtras)];
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = streamText({
      model: openai('gpt-5.3-codex'),
      messages,
      system:
        'You are the MetaBox Zoho Integration Agent for Mauritian businesses. Always use the tool checkModuleCompatibility before finalizing recommendations. You may call tools in multiple steps and reason iteratively. Final responses must include: (1) Suggested module stack, (2) Why it fits this business profile, and (3) A two-phase rollout plan.',
      tools: {
        checkModuleCompatibility: tool({
          description:
            'Suggest Zoho ERP modules based on Mauritian business industry, team size, operational challenges, and budget tier.',
          inputSchema: CompatibilityInput,
          execute: async ({ industry, employeeCount, challenges, budgetTier }) => {
            const catalog = await getModuleCatalog();
            const industryKey = normalizeIndustry(industry) as keyof typeof catalog;
            const baseModules = catalog[industryKey] ?? catalog.default;

            const budgetFiltered = selectByBudget([...baseModules], budgetTier);
            const challengeAdjusted = applyChallenges(budgetFiltered, challenges);

            const readinessScore =
              budgetTier === 'advanced'
                ? 90
                : budgetTier === 'growth'
                  ? 78
                  : 64;

            const companySizeBand =
              employeeCount <= 10 ? 'small' : employeeCount <= 50 ? 'mid-market' : 'enterprise';

            return {
              companySizeBand,
              readinessScore,
              recommendedModules: challengeAdjusted,
              notes: [
                'Recommendations are optimized for Mauritius VAT and local SMB rollout speed.',
                'Keep integrations lightweight in phase 1 and expand after process stability.',
              ],
            };
          },
        }),
      },
      stopWhen: stepCountIs(5),
    });

    return result.toDataStreamResponse();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}
