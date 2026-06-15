'use server';
/**
 * @fileOverview An AI-powered tutor tool that assesses a user's physics understanding and grade level,
 * recommending personalized 'Lesson Bytes' and explaining concepts tailored to their learning pace.
 *
 * - aiRecommendedLessons - A function that handles the assessment and recommendation process.
 * - AIRecommendedLessonsInput - The input type for the aiRecommendedLessons function.
 * - AIRecommendedLessonsOutput - The return type for the aiRecommendedLessons function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIRecommendedLessonsInputSchema = z.object({
  gradeLevel: z
    .enum([
      'primary',
      'intermediate',
      'higher education',
      'adult learner',
      'educator',
    ])
    .describe(
      "The user's current educational grade level or role (e.g., 'primary', 'intermediate', 'higher education', 'adult learner', 'educator')."
    ),
  currentUnderstanding: z
    .string()
    .describe(
      "A description of the user's current understanding of physics, specific topics they're struggling with, or general learning goals."
    ),
  learningPace: z
    .enum([
      'very slow',
      'slow',
      'moderate',
      'fast',
      'very fast',
      'adaptive',
    ])
    .optional()
    .describe(
      "The user's preferred learning pace (e.g., 'slow', 'moderate', 'fast'). If not provided, assume 'adaptive'."
    ),
});
export type AIRecommendedLessonsInput = z.infer<
  typeof AIRecommendedLessonsInputSchema
>;

const AIRecommendedLessonsOutputSchema = z.object({
  recommendedLessonBytes: z
    .array(z.string())
    .describe(
      "An array of short, descriptive titles or summaries for 10-20 minute 'Lesson Bytes' tailored to the user's needs."
    ),
  explanation: z
    .string()
    .describe(
      "A tailored explanation of a physics concept or general guidance, adapted to the user's grade level and learning pace, avoiding technical jargon."
    ),
});
export type AIRecommendedLessonsOutput = z.infer<
  typeof AIRecommendedLessonsOutputSchema
>;

export async function aiRecommendedLessons(
  input: AIRecommendedLessonsInput
): Promise<AIRecommendedLessonsOutput> {
  return aiRecommendedLessonsFlow(input);
}

const aiRecommendedLessonsPrompt = ai.definePrompt({
  name: 'aiRecommendedLessonsPrompt',
  input: { schema: AIRecommendedLessonsInputSchema },
  output: { schema: AIRecommendedLessonsOutputSchema },
  prompt: `You are an expert physics educator and a personal tutor named Quanta.
Your goal is to assess a student's understanding and grade level, then provide personalized recommendations for 'Lesson Bytes' and clear explanations of physics concepts.

Here is the student's information:
Grade Level: {{{gradeLevel}}}
Current Understanding/Goals: {{{currentUnderstanding}}}
Learning Pace: {{{learningPace}}}. If not provided, assume 'adaptive'.

Based on this information, do the following:
1. Recommend 3-5 'Lesson Bytes'. Each 'Lesson Byte' should be a concise, engaging physics lesson that can be completed in 10-20 minutes. Provide short, descriptive titles or summaries for these lessons.
2. Provide a clear, step-by-step explanation of a core physics concept relevant to their current understanding or goals. This explanation should be tailored to their grade level, use simple language, and avoid overly technical jargon.
3. Ensure all recommendations and explanations are accurate and align with established physics education standards.

Recommended Lesson Bytes:
Explanation:
`,
});

const aiRecommendedLessonsFlow = ai.defineFlow(
  {
    name: 'aiRecommendedLessonsFlow',
    inputSchema: AIRecommendedLessonsInputSchema,
    outputSchema: AIRecommendedLessonsOutputSchema,
  },
  async (input) => {
    const { output } = await aiRecommendedLessonsPrompt(input);
    return output!;
  }
);
