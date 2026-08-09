import { useEffect, useState } from 'react';
import type { Story } from '../types/story';

function clampIndex(index: number, max: number) {
  return Math.min(Math.max(index, 0), max);
}

export function useStoryPlayer(stories: Story[]) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (stories.length === 0) {
      setActiveIndex(null);
      return;
    }

    if (activeIndex !== null && activeIndex > stories.length - 1) {
      setActiveIndex(stories.length - 1);
    }
  }, [activeIndex, stories.length]);

  function openAt(index: number) {
    if (stories.length === 0) {
      return;
    }

    setActiveIndex(clampIndex(index, stories.length - 1));
  }

  function close() {
    setActiveIndex(null);
  }

  function goNext() {
    if (activeIndex === null) {
      return false;
    }

    if (activeIndex >= stories.length - 1) {
      setActiveIndex(null);
      return false;
    }

    setActiveIndex(activeIndex + 1);
    return true;
  }

  function goPrevious() {
    if (activeIndex === null || activeIndex === 0) {
      return false;
    }

    setActiveIndex(activeIndex - 1);
    return true;
  }

  return {
    activeIndex,
    activeStory: activeIndex === null ? null : stories[activeIndex],
    isOpen: activeIndex !== null,
    openAt,
    close,
    goNext,
    goPrevious,
  };
}
