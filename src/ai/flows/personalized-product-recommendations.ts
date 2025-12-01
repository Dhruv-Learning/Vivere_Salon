'use server';

/**
 * @fileOverview Provides personalized product recommendations based on user data.
 *
 * - getPersonalizedRecommendations - A function to retrieve personalized product recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  pastPurchases: z.array(z.string()).describe('List of past product purchases by the user.'),
  browsingHistory: z.array(z.string()).describe('List of products the user has viewed.'),
  preferences: z.string().describe('User preferences or search queries.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendedProducts: z
    .array(z.string())
    .describe('A list of personalized product recommendations.'),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI product recommendation specialist for a beauty and salon e-commerce website.
  Based on the user's purchase history, browsing history, and preferences, provide a list of personalized product recommendations.

  User ID: {{{userId}}}
  Past Purchases: {{#each pastPurchases}}{{{this}}}, {{/each}}
  Browsing History: {{#each browsingHistory}}{{{this}}}, {{/each}}
  Preferences: {{{preferences}}}

  Provide a list of recommended products that the user might be interested in. Use a comma separated list.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
