"use server";

import { summarizeContent } from '@/ai/flows/content-summarization';
import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';


const summarizeSchema = z.object({
  content: z.string(),
  language: z.string().optional(),
});

export async function handleSummarize(formData: FormData) {
  try {
    const rawContent = formData.get('content');
    if (typeof rawContent !== 'string') {
      throw new Error('Invalid content');
    }

    // Remove HTML tags for better summarization
    const cleanedContent = rawContent.replace(/<[^>]*>/g, ' ');

    const validatedData = summarizeSchema.parse({ 
      content: cleanedContent,
      language: formData.get('language') || 'English'
    });
    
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
    
    await addDoc(collection(db, "newsletter-subscriptions"), {
      email: validatedData.email,
      subscribedAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Please enter a valid email address." };
    }
    return { success: false, error: 'Could not subscribe. Please try again.' };
  }
}

// In a real app, you would use Firebase Admin SDK here to interact with Firebase Auth.
// For this prototyping environment, we'll simulate the actions on the client-side.
export async function handleLogin(formData: FormData) {
  console.log("Login attempt with:", formData.get('email'));
  return { success: true, message: "Logged in successfully (simulated)." };
}

export async function handleSignup(formData: FormData) {
  console.log("Signup attempt with:", formData.get('email'));
  return { success: true, message: "Signed up successfully (simulated)." };
}

const helpFormSchema = z.object({
  name: z.string().min(2, { message: "Please enter your name." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Please tell us a little more in your message." }),
});

export async function handleHelpRequest(formData: FormData) {
  try {
    const validatedData = helpFormSchema.parse({
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    });

    await addDoc(collection(db, "help-requests"), {
      ...validatedData,
      submittedAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    if (error instanceof z.ZodError) {
      // This can happen if client-side validation is bypassed
      return { success: false, error: "The data provided was invalid. Please check the form and try again." };
    }
    return { success: false, error: "We couldn't submit your request. Please try again later." };
  }
}
