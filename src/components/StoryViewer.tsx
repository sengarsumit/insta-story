import { useEffect, useRef, useState } from 'react';
import type { Story } from '../types/story';
import { StoryProgress } from './StoryProgress';

type StoryViewerProps = {
  stories: Story[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => boolean;
  onPrevious: () => boolean;
};

const STORY_DURATION_MS = 5000;

export function StoryViewer({
  stories,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
}: StoryViewerProps) {
  const story = stories[currentIndex];
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  const onNextRef = useRef(onNext);
  const onPreviousRef = useRef(onPrevious);
  const previousIndexRef = useRef(currentIndex);
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [progress, setProgress] = useState(0);
  const [storyMotion, setStoryMotion] = useState<'initial' | 'forward' | 'backward'>(
    'initial',
  );

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    onNextRef.current = onNext;
  }, [onNext]);

  useEffect(() => {
    onPreviousRef.current = onPrevious;
  }, [onPrevious]);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    setImageState('loading');
    setProgress(0);
  }, [story.id]);

  useEffect(() => {
    const previousIndex = previousIndexRef.current;

    if (currentIndex > previousIndex) {
      setStoryMotion('forward');
    } else if (currentIndex < previousIndex) {
      setStoryMotion('backward');
    } else {
      setStoryMotion('initial');
    }

    previousIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    const nextStory = stories[currentIndex + 1];

    if (!nextStory) {
      return;
    }

    const image = new Image();
    image.src = nextStory.imageUrl;
  }, [currentIndex, stories]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNextRef.current();
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPreviousRef.current();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (imageState === 'loading') {
      return;
    }

    const startedAt = performance.now();

    const timeoutId = window.setTimeout(() => {
      onNextRef.current();
    }, STORY_DURATION_MS);

    let frameId = window.requestAnimationFrame(function updateProgress() {
      const elapsed = performance.now() - startedAt;
      const nextProgress = Math.min(elapsed / STORY_DURATION_MS, 1);

      setProgress(nextProgress);

      if (nextProgress < 1) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    });

    return () => {
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(frameId);
    };
  }, [imageState, story.id]);

  return (
    <div className="story-viewer-backdrop">
      <section
        aria-label={`${story.username}'s story`}
        aria-modal="true"
        className={`story-viewer story-viewer--${storyMotion}`}
        role="dialog"
      >
        <div className="story-viewer__overlay story-viewer__overlay--top" />
        <div className="story-viewer__overlay story-viewer__overlay--bottom" />

        <header className="story-viewer__chrome">
          <StoryProgress
            activeIndex={currentIndex}
            progress={progress}
            total={stories.length}
          />

          <div className="story-viewer__meta">
            <div
              className={`story-viewer__identity story-viewer__identity--${storyMotion}`}
              key={`${story.id}-identity-${storyMotion}`}
            >
              <img
                alt=""
                className="story-viewer__avatar"
                height="40"
                src={story.avatarUrl}
                width="40"
              />
              <div>
                <p>{story.username}</p>
                <span>{currentIndex + 1} of {stories.length}</span>
              </div>
            </div>

            <button
              aria-label="Close story viewer"
              className="icon-button"
              onClick={onClose}
              ref={closeButtonRef}
              type="button"
            >
              Close
            </button>
          </div>
        </header>

        <div className="story-viewer__stage">
          {imageState === 'loading' && (
            <div className="story-status" role="status">
              <span className="loader-dot" />
              Loading story…
            </div>
          )}

          {imageState === 'error' && (
            <div className="story-fallback" role="status">
              <h2>Image unavailable</h2>
              <p>This story could not be displayed, but the viewer will continue.</p>
            </div>
          )}

          <img
            alt={story.alt}
            className={`story-viewer__image story-viewer__image--${storyMotion}${
              imageState === 'loaded' ? ' story-viewer__image--visible' : ''
            }`}
            key={`${story.id}-image-${storyMotion}`}
            onError={() => setImageState('error')}
            onLoad={() => setImageState('loaded')}
            src={story.imageUrl}
          />
        </div>

        <button
          aria-label="Previous story"
          className="story-hit-area story-hit-area--left"
          onClick={onPrevious}
          type="button"
        />
        <button
          aria-label="Next story"
          className="story-hit-area story-hit-area--right"
          onClick={onNext}
          type="button"
        />

        <p className="visually-hidden" aria-live="polite">
          Showing story {currentIndex + 1} of {stories.length} from {story.username}.
        </p>
      </section>
    </div>
  );
}
