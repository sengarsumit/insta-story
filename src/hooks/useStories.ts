import { useEffect, useState } from 'react';
import type { Story } from '../types/story';

type StoriesState = {
  status: 'loading' | 'ready' | 'error';
  stories: Story[];
  message: string | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeStories(payload: unknown): Story[] {
  if (!Array.isArray(payload)) {
    throw new Error('Story data must be an array.');
  }

  return payload.map((entry, index) => {
    if (!isRecord(entry)) {
      throw new Error(`Story at index ${index} is invalid.`);
    }

    const id = entry.id;
    const username = entry.username;
    const imageUrl = entry.imageUrl;
    const avatarUrl = entry.avatarUrl;
    const alt = entry.alt;

    if (
      typeof id !== 'string' ||
      typeof username !== 'string' ||
      typeof imageUrl !== 'string' ||
      typeof avatarUrl !== 'string'
    ) {
      throw new Error(`Story at index ${index} is missing required fields.`);
    }

    return {
      id,
      username,
      imageUrl,
      avatarUrl,
      alt:
        typeof alt === 'string' && alt.trim().length > 0
          ? alt
          : `Story image shared by ${username}.`,
    };
  });
}

export function useStories() {
  const [state, setState] = useState<StoriesState>({
    status: 'loading',
    stories: [],
    message: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadStories() {
      try {
        const response = await fetch('/data/stories.json', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unexpected response: ${response.status}`);
        }

        const payload: unknown = await response.json();
        const stories = normalizeStories(payload);

        setState({
          status: 'ready',
          stories,
          message: null,
        });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setState({
          status: 'error',
          stories: [],
          message:
            error instanceof Error
              ? error.message
              : 'An unknown error occurred while loading stories.',
        });
      }
    }

    void loadStories();

    return () => {
      controller.abort();
    };
  }, []);

  return state;
}
