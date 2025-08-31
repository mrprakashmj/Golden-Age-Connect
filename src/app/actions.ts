"use server";

import { summarizeContent } from '@/ai/flows/content-summarization';
import { z } from 'zod';

const summarizeSchema = z.object({
  content: z.string(),
});

export async function handleSummarize(formData: FormData) {
  try {
    const rawContent = formData.get('content');
    if (typeof rawContent !== 'string') {
      throw new Error('Invalid content');
    }

    // Remove HTML tags for better summarization
    const cleanedContent = rawContent.replace(/<[^>]*>/g, ' ');

    const validatedData = summarizeSchema.parse({ content: cleanedContent });
    
    const result = await summarizeContent(validatedData);

    return { success: true, summary: result.summary };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Could not generate summary. Please try again.' };
  }
}
