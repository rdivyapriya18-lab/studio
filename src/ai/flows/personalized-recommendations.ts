'use server';

/**
 * @fileOverview An AI agent that provides personalized recommendations for local resources, events, and mentorship opportunities.
 *
 * - getPersonalizedRecommendations - A function that generates personalized recommendations based on user profile information.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  memberProfile: z
    .string()
    .describe('The profile information of the member, including business details, expertise tags, and professional needs/offers.'),
  chapterResources: z
    .string()
    .describe('A description of the available chapter-specific resources.'),
  chapterEvents: z.string().describe('A description of the upcoming chapter events.'),
  mentorshipOpportunities: z
    .string()
    .describe('A description of the available mentorship opportunities.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendedResources: z
    .string()
    .describe('A list of recommended resources with brief explanations of why they are relevant.'),
  recommendedEvents: z
    .string()
    .describe('A list of recommended events with brief explanations of why they are relevant.'),
  recommendedMentorshipOpportunities: z
    .string()
    .describe(
      'A list of recommended mentorship opportunities with brief explanations of why they are relevant.'
    ),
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
  prompt: `You are an AI assistant designed to provide personalized recommendations to members of a business forum.

  Based on the member's profile information, available chapter-specific resources, upcoming chapter events, and mentorship opportunities, provide a list of recommendations that are most relevant to the member's needs and interests.

  Member Profile:
  {{memberProfile}}

  Chapter Resources:
  {{chapterResources}}

  Chapter Events:
  {{chapterEvents}}

  Mentorship Opportunities:
  {{mentorshipOpportunities}}

  Consider the member's business details, expertise, and professional needs/offers when generating recommendations. Explain why each recommendation is relevant to the member.

  Format your response as follows:

  Recommended Resources:
  - [Resource Name]: [Explanation of Relevance]

  Recommended Events:
  - [Event Name]: [Explanation of Relevance]

  Recommended Mentorship Opportunities:
  - [Mentorship Opportunity]: [Explanation of Relevance]`,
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
