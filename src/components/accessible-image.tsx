"use client";

import Image, { type ImageProps } from 'next/image';
import { Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface AccessibleImageProps extends ImageProps {
  alt: string;
}

export function AccessibleImage({ alt, ...props }: AccessibleImageProps) {
  const handleSpeak = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(alt);
      window.speechSynthesis.cancel(); // Stop any previous speech
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="group relative">
      <Image alt={alt} {...props} />
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              className="absolute bottom-2 right-2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity focus-within:opacity-100"
              onClick={handleSpeak}
              aria-label="Read image description"
            >
              <Volume2 className="h-5 w-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Read image description</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
