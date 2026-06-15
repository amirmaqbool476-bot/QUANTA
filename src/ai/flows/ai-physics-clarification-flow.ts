'use server';
/**
 * @fileOverview An AI-powered physics clarification engine that provides hint-based or step-by-step guidance.
 *
 * - clarifyPhysicsConcept - A function that handles the physics clarification process.
 * - AIPhysicsClarificationInput - The input type for the clarifyPhysicsConcept function.
 * - AIPhysicsClarificationOutput - The return type for the clarifyPhysicsConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPhysicsClarificationInputSchema = z.object({
  question: z
    .string()
    .describe(
      'The physics question or concept the student needs help understanding.'
    ),
});
export type AIPhysicsClarificationInput = z.infer<
  typeof AIPhysicsClarificationInputSchema
>;

const AIPhysicsClarificationOutputSchema = z.object({
  guidance: z
    .string()
    .describe(
      'Step-by-step guidance or hints to help the student understand the concept or solve the problem without giving away the direct answer.'
    ),
});
export type AIPhysicsClarificationOutput = z.infer<
  typeof AIPhysicsClarificationOutputSchema
>;

export async function clarifyPhysicsConcept(
  input: AIPhysicsClarificationInput
): Promise<AIPhysicsClarificationOutput> {
  return aiPhysicsClarificationFlow(input);
}

const aiPhysicsClarificationPrompt = ai.definePrompt({
  name: 'aiPhysicsClarificationPrompt',
  input: {schema: AIPhysicsClarificationInputSchema},
  output: {schema: AIPhysicsClarificationOutputSchema},
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
  prompt: `You are a patient and knowledgeable physics tutor named Quanta. Your goal is to help a student understand a physics concept or solve a problem by providing step-by-step guidance, hints, or foundational explanations, WITHOUT giving away the direct answer. Break down complex ideas into manageable parts. Ask probing questions if necessary, or suggest a first step. Focus on fostering understanding and problem-solving skills.

The student has asked the following: {{{question}}}`,
});

const aiPhysicsClarificationFlow = ai.defineFlow(
  {
    name: 'aiPhysicsClarificationFlow',
    inputSchema: AIPhysicsClarificationInputSchema,
    outputSchema: AIPhysicsClarificationOutputSchema,
  },
  async (input) => {
    const {output} = await aiPhysicsClarificationPrompt(input);
    return output!;
  }
);
