"use client";

import { useState, useTransition } from 'react';
import { handleSummarize } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Loader2, Sparkles } from 'lucide-react';

export function SummarizeButton({ content, language }: { content: string, language?: string }) {
  const [isPending, startTransition] = useTransition();
  const [summary, setSummary] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);

  const onSummarizeClick = () => {
    const formData = new FormData();
    formData.append('content', content);
    if (language) {
      formData.append('language', language);
    }
    
    startTransition(async () => {
      setDialogOpen(true);
      const result = await handleSummarize(formData);
      if (result.success) {
        setSummary(result.summary);
        setError(null);
      } else {
        setSummary(null);
        setError(result.error || 'An unknown error occurred.');
      }
    });
  };

  return (
    <>
      <Button onClick={onSummarizeClick} disabled={isPending} size="lg" className="gap-2 text-lg">
        {isPending ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : (
          <Sparkles className="h-6 w-6" />
        )}
        Summarize This Article
      </Button>

      <AlertDialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent className="max-w-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl">Article Summary</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="text-base text-foreground max-h-[60vh] overflow-y-auto pt-4">
                {isPending ? (
                   <div className="flex items-center justify-center py-8">
                     <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
                   </div>
                ) : error ? (
                  <p className="text-destructive">{error}</p>
                ) : (
                  <p>{summary}</p>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setDialogOpen(false)} className="text-lg px-6 py-4">
              Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
