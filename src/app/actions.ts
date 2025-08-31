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

const newsletterSchema = z.object({
  email: z.string().email(),
});

export async function handleNewsletterSubscribe(formData: FormData) {
  try {
    const validatedData = newsletterSchema.parse({
      email: formData.get('email'),
    });
    
    // In a real app, you would save this to your database
    console.log(`New newsletter subscription: ${validatedData.email}`);

    return { success: true };
  } catch (error) {
    console.error(error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Please enter a valid email address." };
    }
    return { success: false, error: 'Could not subscribe. Please try again.' };
  }
}
