"use client";

import { useEffect, useState } from 'react';

export function ReadingGuide() {
  const [position, setPosition] = useState({ y: -100 });
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ y: e.clientY });
    };

    if (isEnabled) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isEnabled]);

  useEffect(() => {
    // This function will check the data attribute and update the state.
    const checkReadingGuideState = () => {
      const guideState = document.body.dataset.readingGuide === 'true';
      if (guideState !== isEnabled) {
        setIsEnabled(guideState);
      }
    };
    
    // Initial check in case the attribute is set before this component mounts
    checkReadingGuideState();

    const observer = new MutationObserver(mutations => {
      for (const mutation of mutations) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-reading-guide') {
          checkReadingGuideState();
        }
      }
    });

    observer.observe(document.body, { attributes: true });

    return () => observer.disconnect();
  }, [isEnabled]);

  if (!isEnabled) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 z-[9999] h-px bg-blue-500 opacity-50"
      style={{ top: position.y, transition: 'top 0.05s ease-out' }}
      aria-hidden="true"
    />
  );
}
