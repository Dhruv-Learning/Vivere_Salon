'use server';

import { getPersonalizedRecommendations } from '@/ai/flows/personalized-product-recommendations';
import type { PersonalizedRecommendationsInput } from '@/ai/flows/personalized-product-recommendations';

export async function getAiRecommendations(input: PersonalizedRecommendationsInput) {
  try {
    const result = await getPersonalizedRecommendations(input);
    return { success: true, data: result.recommendedProducts };
  } catch (error) {
    console.error('Error getting AI recommendations:', error);
    return { success: false, error: 'Failed to get recommendations.' };
  }
}
