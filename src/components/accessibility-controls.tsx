"use client";

import { useState, useEffect } from 'react';
import { Cog, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';

const FONT_SIZES = [
  { name: 'Default', className: 'text-base' },
  { name: 'Medium', className: 'text-lg' },
  { name: 'Large', className: 'text-xl' },
  { name: 'Extra Large', className: 'text-2xl' },
];
const FONT_SIZE_COOKIE = 'gac_font_size';
const HIGH_CONTRAST_COOKIE = 'gac_high_contrast';
const READING_GUIDE_COOKIE = 'gac_reading_guide';

export function AccessibilityControls() {
  const [fontSizeIndex, setFontSizeIndex] = useState(0);
  const [isHighContrast, setHighContrast] = useState(false);
  const [isReadingGuide, setReadingGuide] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const storedFontSize = document.cookie.split('; ').find(row => row.startsWith(`${FONT_SIZE_COOKIE}=`))?.split('=')[1];
    const storedHighContrast = document.cookie.split('; ').find(row => row.startsWith(`${HIGH_CONTRAST_COOKIE}=`))?.split('=')[1];
    const storedReadingGuide = document.cookie.split('; ').find(row => row.startsWith(`${READING_GUIDE_COOKIE}=`))?.split('=')[1];
    
    if (storedFontSize) setFontSizeIndex(parseInt(storedFontSize, 10));
    if (storedHighContrast) setHighContrast(storedHighContrast === 'true');
    if (storedReadingGuide) setReadingGuide(storedReadingGuide === 'true');
    
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    FONT_SIZES.forEach(size => document.body.classList.remove(size.className));
    document.body.classList.add(FONT_SIZES[fontSizeIndex].className);
    document.cookie = `${FONT_SIZE_COOKIE}=${fontSizeIndex}; path=/; max-age=31536000`;
  }, [fontSizeIndex, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    
    if (isHighContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    document.cookie = `${HIGH_CONTRAST_COOKIE}=${isHighContrast}; path=/; max-age=31536000`;
  }, [isHighContrast, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    
    document.body.dataset.readingGuide = isReadingGuide ? 'true' : 'false';
    document.cookie = `${READING_GUIDE_COOKIE}=${isReadingGuide}; path=/; max-age=31536000`;
  }, [isReadingGuide, isMounted]);
  
  if (!isMounted) {
    return (
       <Button variant="outline" size="lg" className="gap-2">
        <Cog className="h-6 w-6" />
        <span className="hidden sm:inline">Settings</span>
      </Button>
    );
  }

  const canDecrease = fontSizeIndex > 0;
  const canIncrease = fontSizeIndex < FONT_SIZES.length - 1;

  const increaseFontSize = () => {
    if (canIncrease) setFontSizeIndex(prev => prev + 1);
  };

  const decreaseFontSize = () => {
    if (canDecrease) setFontSizeIndex(prev => prev - 1);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="lg" className="gap-2">
          <Cog className="h-6 w-6" />
          <span className="hidden sm:inline">Settings</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Accessibility</h4>
            <p className="text-sm text-muted-foreground">
              Customize the website appearance.
            </p>
          </div>
          <Separator />
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="font-size" className="text-base">Font Size</Label>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-9 w-9" onClick={decreaseFontSize} disabled={!canDecrease} aria-label="Decrease font size">
                  <Minus className="h-5 w-5" />
                </Button>
                <span className="w-24 text-center text-base">{FONT_SIZES[fontSizeIndex].name}</span>
                <Button variant="outline" size="icon" className="h-9 w-9" onClick={increaseFontSize} disabled={!canIncrease} aria-label="Increase font size">
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="high-contrast-mode" className="flex flex-col gap-1 text-base">
                <span>High Contrast</span>
                <span className="font-normal text-muted-foreground text-sm">
                  For better readability
                </span>
              </Label>
              <Switch
                id="high-contrast-mode"
                checked={isHighContrast}
                onCheckedChange={setHighContrast}
                aria-label="Toggle high contrast mode"
              />
            </div>
             <div className="flex items-center justify-between">
              <Label htmlFor="reading-guide" className="flex flex-col gap-1 text-base">
                <span>Reading Guide</span>
                 <span className="font-normal text-muted-foreground text-sm">
                  Helps focus on one line
                </span>
              </Label>
              <Switch
                id="reading-guide"
                checked={isReadingGuide}
                onCheckedChange={setReadingGuide}
                aria-label="Toggle reading guide"
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
